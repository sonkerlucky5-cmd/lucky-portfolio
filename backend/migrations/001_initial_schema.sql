-- 001_initial_schema.sql
-- Version-controlled, idempotent PostgreSQL schema for Lucky Sonker's Portfolio
-- Derived from the verified live PostgreSQL schema (plus projects.image column).

CREATE TABLE IF NOT EXISTS profile (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  title VARCHAR(150),
  company VARCHAR(150),
  location VARCHAR(150),
  email VARCHAR(150),
  phone VARCHAR(50),
  whatsapp_url TEXT,
  github_url TEXT,
  linkedin_url TEXT,
  twitter_url TEXT,
  resume_url TEXT,
  typing_lines TEXT[] DEFAULT '{}',
  about_heading TEXT,
  about_lead TEXT,
  about_story TEXT,
  about_points TEXT[] DEFAULT '{}',
  education JSONB,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS expertise (
  id SERIAL PRIMARY KEY,
  icon VARCHAR(100),
  title VARCHAR(150) NOT NULL,
  text TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS experience (
  id SERIAL PRIMARY KEY,
  role VARCHAR(150) NOT NULL,
  company VARCHAR(150),
  period VARCHAR(100),
  status VARCHAR(50) DEFAULT 'past',
  summary TEXT,
  points TEXT[] DEFAULT '{}',
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS skill_groups (
  id SERIAL PRIMARY KEY,
  icon VARCHAR(100),
  label VARCHAR(150) NOT NULL,
  note TEXT,
  items JSONB DEFAULT '[]'::jsonb,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(100),
  level INTEGER,
  icon VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS certifications (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  issuer VARCHAR(200),
  year VARCHAR(50),
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  type VARCHAR(100) DEFAULT 'Full-stack build',
  preview VARCHAR(100) DEFAULT 'project-preview',
  image TEXT DEFAULT '',
  accent VARCHAR(30) DEFAULT '#da5f36',
  description TEXT NOT NULL,
  points TEXT[] DEFAULT '{}',
  stack TEXT[] DEFAULT '{}',
  code TEXT DEFAULT '',
  live TEXT DEFAULT '',
  featured BOOLEAN DEFAULT true,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Ensure image column exists on pre-existing tables
ALTER TABLE projects ADD COLUMN IF NOT EXISTS image TEXT DEFAULT '';

CREATE TABLE IF NOT EXISTS stats (
  key VARCHAR(100) PRIMARY KEY,
  value BIGINT DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL,
  subject VARCHAR(200) DEFAULT 'Portfolio Inquiry',
  message TEXT NOT NULL,
  status VARCHAR(30) DEFAULT 'unread',
  ip_address VARCHAR(80),
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
