/**
 * Coloured ink in water, on white paper: a small fluid simulation in WebGL 2.
 *
 * Two grids: a coarse one for how the water moves (speed and pressure) and a finer one for
 * the ink. The ink is stored as how much red, green and blue it takes out of the white, so
 * an empty grid is plain paper.
 */

export type Colour = readonly [number, number, number];

/** What each ink absorbs of red, green and blue. */
export const INKS: readonly Colour[] = [
  [0.05, 1.5, 0.25],  // pink
  [0.0, 0.75, 2.0],   // orange
  [2.1, 1.2, 0.0],    // blue
  [0.0, 0.25, 2.2],   // yellow
  [1.5, 0.05, 1.3],   // green
  [0.05, 1.9, 1.5],   // red
  [1.6, 0.15, 0.05],  // cyan
  [0.7, 1.3, 0.0],    // violet
];

const VERTEX = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const HEAD = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 uv;
out vec4 o;
`;

// Speeds are in screen heights a second; "aspect" turns them into texture units.
const SHADERS = {
  advect: `
uniform sampler2D speed, what; uniform float dt, fade, aspect;
void main() {
  vec2 v = texture(speed, uv).xy;
  o = texture(what, uv - dt * vec2(v.x / aspect, v.y)) / (1.0 + fade * dt);
}`,
  // A soft round drop; or, with "from" elsewhere, a stroke from there to here
  splat: `
uniform sampler2D what; uniform vec2 at, from; uniform vec3 value; uniform float radius, aspect;
void main() {
  vec2 s = vec2(aspect, 1.0), p = (uv - from) * s, d = (at - from) * s;
  float t = clamp(dot(p, d) / max(dot(d, d), 1e-8), 0.0, 1.0);
  p -= d * t;
  o = vec4(texture(what, uv).xyz + value * exp(-dot(p, p) / (radius * radius)), 1.0);
}`,
  curl: `
uniform sampler2D speed; uniform vec2 px;
void main() {
  float l = texture(speed, uv - vec2(px.x, 0)).y, r = texture(speed, uv + vec2(px.x, 0)).y;
  float b = texture(speed, uv - vec2(0, px.y)).x, t = texture(speed, uv + vec2(0, px.y)).x;
  o = vec4(0.5 * (r - l - t + b), 0, 0, 1);
}`,
  // Gives back the small swirls that a coarse grid smooths away
  swirl: `
uniform sampler2D speed, curl; uniform vec2 px; uniform float dt, strength;
void main() {
  float l = abs(texture(curl, uv - vec2(px.x, 0)).x), r = abs(texture(curl, uv + vec2(px.x, 0)).x);
  float b = abs(texture(curl, uv - vec2(0, px.y)).x), t = abs(texture(curl, uv + vec2(0, px.y)).x);
  vec2 f = vec2(t - b, l - r);
  f = f / (length(f) + 1e-4) * strength * texture(curl, uv).x;
  o = vec4(clamp(texture(speed, uv).xy + dt * f, -3.0, 3.0), 0, 1);
}`,
  divergence: `
uniform sampler2D speed; uniform vec2 px;
void main() {
  vec2 c = texture(speed, uv).xy;
  float l = uv.x < px.x ? -c.x : texture(speed, uv - vec2(px.x, 0)).x;
  float r = uv.x > 1.0 - px.x ? -c.x : texture(speed, uv + vec2(px.x, 0)).x;
  float b = uv.y < px.y ? -c.y : texture(speed, uv - vec2(0, px.y)).y;
  float t = uv.y > 1.0 - px.y ? -c.y : texture(speed, uv + vec2(0, px.y)).y;
  o = vec4(0.5 * (r - l + t - b), 0, 0, 1);
}`,
  pressure: `
uniform sampler2D pressure, divergence; uniform vec2 px;
void main() {
  float l = texture(pressure, uv - vec2(px.x, 0)).x, r = texture(pressure, uv + vec2(px.x, 0)).x;
  float b = texture(pressure, uv - vec2(0, px.y)).x, t = texture(pressure, uv + vec2(0, px.y)).x;
  o = vec4((l + r + b + t - texture(divergence, uv).x) * 0.25, 0, 0, 1);
}`,
  project: `
uniform sampler2D pressure, speed; uniform vec2 px;
void main() {
  float l = texture(pressure, uv - vec2(px.x, 0)).x, r = texture(pressure, uv + vec2(px.x, 0)).x;
  float b = texture(pressure, uv - vec2(0, px.y)).x, t = texture(pressure, uv + vec2(0, px.y)).x;
  o = vec4(texture(speed, uv).xy - 0.5 * vec2(r - l, t - b), 0, 1);
}`,
  // The still picture as ink, laid out like CSS "background-size: cover"
  picture: `
uniform sampler2D what; uniform vec2 cover;
void main() {
  vec3 c = texture(what, (uv - 0.5) * cover + 0.5).rgb;
  o = vec4(-log(max(c, 0.02)), 1.0);
}`,
  // Where inks overlap they would turn brown: take most of the grey out, which leaves pale
  // seams instead, and keep the darkest ink light enough for black text
  show: `
uniform sampler2D what;
void main() {
  vec3 a = max(texture(what, uv).rgb, 0.0);
  a -= 0.85 * min(a.r, min(a.g, a.b));
  vec3 c = exp(-a);
  float light = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(c, vec3(1.0), clamp((0.42 - light) / max(1.0 - light, 1e-3), 0.0, 1.0));
  o = vec4(c, 1.0);
}`,
} as const;

type Shader = keyof typeof SHADERS;
type Grid = { texture: WebGLTexture; target: WebGLFramebuffer; width: number; height: number };
type Pair = { now: Grid; next: Grid };
type Value = number | readonly number[] | Grid;

const SPEED_ROWS = 144;
const PRESSURE_ROUNDS = 18;

export class Ink {
  private gl: WebGL2RenderingContext;
  private programs = {} as Record<Shader, { program: WebGLProgram; at: Map<string, WebGLUniformLocation | null> }>;
  private speed!: Pair;
  private ink!: Pair;
  private pressure!: Pair;
  private curl!: Grid;
  private divergence!: Grid;
  private aspect = 1;
  private time = 0;
  private rows: number;

  /** Throws where the browser cannot draw it (no WebGL 2 or no float grids). */
  constructor(private canvas: HTMLCanvasElement, rows = 512) {
    const gl = canvas.getContext('webgl2', {
      alpha: false, antialias: false, depth: false, stencil: false,
      powerPreference: 'low-power', failIfMajorPerformanceCaveat: true,
    });
    if (!gl) throw new Error('no WebGL 2');
    if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) throw new Error('no float grids');
    this.gl = gl;
    this.rows = rows;
    gl.bindVertexArray(gl.createVertexArray());
    const vertex = this.compile(gl.VERTEX_SHADER, VERTEX);
    for (const name of Object.keys(SHADERS) as Shader[]) {
      const program = gl.createProgram();
      const fragment = this.compile(gl.FRAGMENT_SHADER, HEAD + SHADERS[name]);
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? name);
      gl.deleteShader(fragment);
      this.programs[name] = { program, at: new Map() };
    }
    gl.deleteShader(vertex);
    this.resize();
  }

  private compile(type: number, source: string) {
    const { gl } = this;
    const shader = gl.createShader(type);
    if (!shader) throw new Error('context lost');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader');
    return shader;
  }

  private grid(width: number, height: number): Grid {
    const { gl } = this;
    const texture = gl.createTexture();
    const target = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    for (const [key, value] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ]) gl.texParameteri(gl.TEXTURE_2D, key, value);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.HALF_FLOAT, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('no float grids');
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { texture, target, width, height };
  }

  private free(...grids: (Grid | undefined)[]) {
    for (const grid of grids) {
      if (!grid) continue;
      this.gl.deleteTexture(grid.texture);
      this.gl.deleteFramebuffer(grid.target);
    }
  }

  private run(name: Shader, to: Grid | null, values: Record<string, Value>) {
    const { gl } = this;
    const { program, at } = this.programs[name];
    gl.useProgram(program);
    let unit = 0;
    for (const [key, value] of Object.entries(values)) {
      if (!at.has(key)) at.set(key, gl.getUniformLocation(program, key));
      const place = at.get(key) ?? null;
      if (typeof value === 'number') gl.uniform1f(place, value);
      else if ('texture' in value) {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, value.texture);
        gl.uniform1i(place, unit++);
      } else if (value.length === 2) gl.uniform2f(place, value[0], value[1]);
      else gl.uniform3f(place, value[0], value[1], value[2]);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.target : null);
    gl.viewport(0, 0, to ? to.width : this.canvas.width, to ? to.height : this.canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  private into(pair: Pair, name: Shader, values: Record<string, Value>) {
    this.run(name, pair.next, values);
    [pair.now, pair.next] = [pair.next, pair.now];
  }

  /** Fit the grids to the canvas's size on the page, keeping the ink that is there. */
  resize(rows = this.rows) {
    const { clientWidth, clientHeight } = this.canvas;
    if (!clientWidth || !clientHeight) return;
    this.rows = rows;
    this.aspect = clientWidth / clientHeight;
    const size = (r: number) => (this.aspect > 1 ? [Math.round(r * this.aspect), r] : [r, Math.round(r / this.aspect)]) as [number, number];
    const [width, height] = size(rows);
    if (this.ink?.now.width === width && this.ink.now.height === height) return;

    this.canvas.width = width;
    this.canvas.height = height;
    const pair = (w: number, h: number, old?: Pair): Pair => {
      const made = { now: this.grid(w, h), next: this.grid(w, h) };
      if (old) this.run('advect', made.now, { speed: made.next, what: old.now, dt: 0, fade: 0, aspect: 1 });
      this.free(old?.now, old?.next);
      return made;
    };
    this.ink = pair(width, height, this.ink);
    const [w, h] = size(SPEED_ROWS);
    this.speed = pair(w, h, this.speed);
    this.free(this.pressure?.now, this.pressure?.next, this.curl, this.divergence);
    this.pressure = pair(w, h);
    this.curl = this.grid(w, h);
    this.divergence = this.grid(w, h);
  }

  /** Begin from a picture, placed as CSS "cover" would place it. */
  pour(image: HTMLImageElement) {
    const { gl } = this;
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const wide = image.naturalWidth / image.naturalHeight / this.aspect;
    this.into(this.ink, 'picture', {
      what: { texture } as Grid,
      cover: wide > 1 ? [1 / wide, 1] : [1, wide],
    });
    gl.deleteTexture(texture);
  }

  /**
   * Put ink at a point and push the water there. Points run from 0,0 (top left) to 1,1;
   * the push is in screen heights a second; the radius is a part of the height.
   */
  drop(x: number, y: number, push: readonly [number, number], colour: Colour | null, radius: number, from?: readonly [number, number]) {
    const at = [x, 1 - y];
    const start = from ? [from[0], 1 - from[1]] : at;
    const { aspect } = this;
    if (push[0] || push[1]) {
      this.into(this.speed, 'splat', { what: this.speed.now, at, from: start, value: [push[0], -push[1], 0], radius: radius * 1.4, aspect });
    }
    if (colour) this.into(this.ink, 'splat', { what: this.ink.now, at, from: start, value: colour, radius, aspect });
  }

  /** Move the water on by some seconds. */
  step(dt: number) {
    const { aspect } = this;
    this.time += dt;
    this.stir(dt);
    const px = [1 / this.speed.now.width, 1 / this.speed.now.height];
    this.run('curl', this.curl, { speed: this.speed.now, px });
    this.into(this.speed, 'swirl', { speed: this.speed.now, curl: this.curl, px, dt, strength: 3 });
    this.run('divergence', this.divergence, { speed: this.speed.now, px });
    for (let i = 0; i < PRESSURE_ROUNDS; i++) {
      this.into(this.pressure, 'pressure', { pressure: this.pressure.now, divergence: this.divergence, px });
    }
    this.into(this.speed, 'project', { pressure: this.pressure.now, speed: this.speed.now, px });
    this.into(this.speed, 'advect', { speed: this.speed.now, what: this.speed.now, dt, fade: 0.35, aspect });
    this.into(this.ink, 'advect', { speed: this.speed.now, what: this.ink.now, dt, fade: 0.06, aspect });
  }

  /** Three slow stirrers that wander over the page, each trailing one ink after another. */
  private stir(dt: number) {
    for (let i = 0; i < 3; i++) {
      const place = (t: number): [number, number] => [
        0.5 + 0.36 * Math.sin(t * (0.11 + i * 0.023) + i * 2.1),
        0.5 + 0.35 * Math.sin(t * (0.17 - i * 0.019) + i * 1.3 + 0.6),
      ];
      const was = place(this.time - dt), is = place(this.time);
      const push: [number, number] = [((is[0] - was[0]) / dt) * this.aspect * 6 * dt, ((is[1] - was[1]) / dt) * 6 * dt];
      const colour = INKS[(i * 3 + Math.floor(this.time / 7)) % INKS.length];
      const amount = 0.62 * dt * (0.55 + 0.45 * Math.sin(this.time * 0.9 + i * 2));
      this.drop(is[0], is[1], push, colour.map((c) => c * amount) as unknown as Colour, 0.075);
    }
  }

  draw() {
    this.run('show', null, { what: this.ink.now });
  }

  destroy() {
    this.free(this.ink?.now, this.ink?.next, this.speed?.now, this.speed?.next, this.pressure?.now, this.pressure?.next, this.curl, this.divergence);
    for (const { program } of Object.values(this.programs)) this.gl.deleteProgram(program);
  }
}
