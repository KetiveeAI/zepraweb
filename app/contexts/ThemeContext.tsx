'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';

// --- Types ---
export type ThemePreset = 'light' | 'dark' | 'glass' | 'glass-dark';

export interface CustomThemeConfig {
    primaryColor: string;
    backgroundColor: string; // Hex or 'url(...)'
    fontFamily: string;
    borderRadius: string; // '0px', '4px', '8px', '16px', '24px'
    cursorStyle: 'default' | 'custom-1' | 'custom-2';
    enableAnimatedBg: boolean;
}

interface ThemeContextType {
    preset: ThemePreset;
    customConfig: CustomThemeConfig;
    setPreset: (preset: ThemePreset) => void;
    updateConfig: (key: keyof CustomThemeConfig, value: any) => void;
    isGlass: boolean;
    isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// --- Defaults ---
const defaultConfig: CustomThemeConfig = {
    primaryColor: '#3b82f6', // blue-500
    backgroundColor: '#ffffff',
    fontFamily: 'Inter, sans-serif',
    borderRadius: '12px',
    cursorStyle: 'default',
    enableAnimatedBg: true,
};

const presets: Record<string, Partial<CustomThemeConfig> & { isDark: boolean }> = {
    light: {
        backgroundColor: '#ffffff',
        primaryColor: '#3b82f6',
        isDark: false,
    },
    dark: {
        backgroundColor: '#050505', // True black
        primaryColor: '#60a5fa',
        isDark: true,
    },
    glass: {
        backgroundColor: 'url(https://images.unsplash.com/photo-1579546929518-9e396f3cc809?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)',
        primaryColor: '#3b82f6',
        isDark: false,
    },
    'glass-dark': {
        backgroundColor: 'url(https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)',
        primaryColor: '#d946ef', // Neon Purple (Fuchsia-500)
        isDark: true,
    },
};

// --- Provider ---
export function ThemeProvider({ children }: { children: ReactNode }) {
    const [preset, setPresetState] = useState<ThemePreset>('light');
    const [customConfig, setCustomConfig] = useState<CustomThemeConfig>(defaultConfig);
    const [mounted, setMounted] = useState(false);
    const pathname = usePathname();

    // Load from localStorage
    useEffect(() => {
        const savedPreset = localStorage.getItem('theme-preset') as ThemePreset;
        const savedConfig = localStorage.getItem('theme-config');

        if (savedPreset && presets[savedPreset]) {
            setPresetState(savedPreset);
        } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            setPresetState('dark');
        }

        if (savedConfig) {
            setCustomConfig((prev) => ({ ...prev, ...JSON.parse(savedConfig) }));
        }
        setMounted(true);
    }, []);

    // Update logic
    const setPreset = (newPreset: ThemePreset) => {
        setPresetState(newPreset);
        localStorage.setItem('theme-preset', newPreset);

        const presetData = presets[newPreset];

        setCustomConfig((prev) => {
            const newConfig = { ...prev };
            if (presetData.backgroundColor) newConfig.backgroundColor = presetData.backgroundColor;
            if (presetData.primaryColor) newConfig.primaryColor = presetData.primaryColor;
            localStorage.setItem('theme-config', JSON.stringify(newConfig));
            return newConfig;
        })
    };

    const updateConfig = (key: keyof CustomThemeConfig, value: any) => {
        setCustomConfig((prev) => {
            const newConfig = { ...prev, [key]: value };
            localStorage.setItem('theme-config', JSON.stringify(newConfig));
            return newConfig;
        });
    };

    // Apply to DOM
    useEffect(() => {
        if (!mounted || !pathname) return;

        const isAppPage = pathname.startsWith('/community') || pathname.startsWith('/settings') || pathname.startsWith('/profile');
        const root = document.documentElement;

        if (!isAppPage) {
            // Restore defaults for marketing/docs pages
            root.classList.remove('glass-theme', 'light');
            root.classList.add('dark'); // Assuming dark mode is default for core
            root.setAttribute('data-theme', 'dark');
            root.style.removeProperty('--primary-color');
            root.style.removeProperty('--radius');
            root.style.removeProperty('--bg-image');
            root.style.removeProperty('--bg-color');
            root.style.removeProperty('--foreground');
            root.style.removeProperty('--font-family-sans');
            root.removeAttribute('data-cursor');
            return;
        }

        const isDark = presets[preset].isDark;
        const isGlass = preset.includes('glass');

        root.classList.remove('light', 'dark', 'glass-theme');
        root.classList.add(isDark ? 'dark' : 'light');
        if (isGlass) root.classList.add('glass-theme');
        root.setAttribute('data-theme', isDark ? 'dark' : 'light');

        const currentPrimary = getComputedStyle(root).getPropertyValue('--primary-color').trim();
        if (currentPrimary !== customConfig.primaryColor) {
            gsap.to(root, {
                '--primary-color': customConfig.primaryColor,
                duration: 0.5,
                ease: 'power2.out',
            });
        }

        root.style.setProperty('--radius', customConfig.borderRadius);

        const bgVal = customConfig.backgroundColor.trim();
        const isImageOrGradient = bgVal.startsWith('url') || bgVal.startsWith('http') || bgVal.includes('gradient(');

        if (isImageOrGradient) {
            const finalBg = (bgVal.startsWith('http') && !bgVal.startsWith('url(')) ? `url('${bgVal}')` : bgVal;
            root.style.setProperty('--bg-image', finalBg);
            root.style.setProperty('--bg-color', 'transparent');
            // If glass/image, default back to original presets
            root.style.removeProperty('--foreground');
        } else {
            gsap.to(root, {
                '--bg-color': bgVal,
                duration: 0.5
            });
            root.style.removeProperty('--bg-image');

            try {
                // Calculate dynamic text color contrast based on background color luminance
                let hex = bgVal.replace('#', '');
                if (hex.length === 3) {
                    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
                }
                if (hex.length === 6) {
                    const r = parseInt(hex.substring(0, 2), 16);
                    const g = parseInt(hex.substring(2, 4), 16);
                    const b = parseInt(hex.substring(4, 6), 16);
                    // YIQ equation
                    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
                    root.style.setProperty('--foreground', (yiq >= 128) ? '#1f2937' : '#f9fafb');
                }
            } catch (e) {
                // Fallback silently if hex parsing fails
            }
        }

        root.style.setProperty('--font-family-sans', customConfig.fontFamily);
        root.setAttribute('data-cursor', customConfig.cursorStyle);

    }, [preset, customConfig, mounted]);

    const value = {
        preset,
        customConfig,
        setPreset,
        updateConfig,
        isGlass: preset.includes('glass'),
        isDark: presets[preset].isDark || false,
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
