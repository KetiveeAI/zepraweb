import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL?.replace('?sslmode=require', ''),
  ssl: {
    rejectUnauthorized: false
  },
  max: 20,
  idleTimeoutMillis: 5000, 
  connectionTimeoutMillis: 10000,
  allowExitOnIdle: true,
});

pool.on('error', (err, client) => {
  console.error('Unexpected error on idle client', err);
});

export async function query(text: string, params?: unknown[]) {
  let retries = 3;
  while (retries > 0) {
    try {
      return await pool.query(text, params);
    } catch (error: any) {
      if (error.message && error.message.includes('Connection terminated unexpectedly') && retries > 1) {
        console.warn('DB Connection terminated. Retrying query...');
        retries--;
        await new Promise(resolve => setTimeout(resolve, 500));
      } else {
        throw error;
      }
    }
  }
  throw new Error("Query execution failed after maximum retries");
}

let isInitialized = false;

export async function initializeDB() {
  if (isInitialized) return;
  try {
    await query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        avatar VARCHAR(10) DEFAULT '',
        role VARCHAR(50) DEFAULT 'user',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS project_discussions (
        id SERIAL PRIMARY KEY,
        author VARCHAR(255) NOT NULL,
        title VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        category VARCHAR(50) NOT NULL,
        likes INTEGER DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP WITH TIME ZONE
      );
    `);
    
    await query(`
      CREATE TABLE IF NOT EXISTS project_replies (
        id SERIAL PRIMARY KEY,
        discussion_id INTEGER REFERENCES project_discussions(id) ON DELETE CASCADE,
        author VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        likes INTEGER DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP WITH TIME ZONE
      );
    `);
    
    await query(`
      CREATE TABLE IF NOT EXISTS project_donations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255),
        email VARCHAR(255),
        amount FLOAT NOT NULL,
        currency VARCHAR(10) NOT NULL,
        type VARCHAR(50) NOT NULL,
        status VARCHAR(50) NOT NULL,
        order_id VARCHAR(255),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS zepra_profiles (
        email VARCHAR(255) PRIMARY KEY,
        pseudonym VARCHAR(255),
        newsletter_enabled BOOLEAN DEFAULT TRUE,
        custom_avatar TEXT,
        use_custom_avatar BOOLEAN DEFAULT FALSE,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Add new columns to existing table
    await query(`
      ALTER TABLE zepra_profiles 
      ADD COLUMN IF NOT EXISTS custom_avatar TEXT,
      ADD COLUMN IF NOT EXISTS use_custom_avatar BOOLEAN DEFAULT FALSE;
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS project_images (
        id SERIAL PRIMARY KEY,
        filename VARCHAR(255) NOT NULL,
        uploader_email VARCHAR(255) NOT NULL,
        original_name VARCHAR(255) NOT NULL,
        mime_type VARCHAR(255) NOT NULL,
        size INTEGER NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Add updated_at columns to existing community tables
    await query(`
      ALTER TABLE project_discussions ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE;
      ALTER TABLE project_replies ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE;
      ALTER TABLE project_discussions ALTER COLUMN updated_at DROP DEFAULT;
      ALTER TABLE project_replies ALTER COLUMN updated_at DROP DEFAULT;
    `);
    
    isInitialized = true;
  } catch (dbError) {
    console.error("FATAL DB ERROR INIT:", dbError);
    // Don't throw, let the downstream query attempt fail if DB is truly offline
  }
}

export default pool;
