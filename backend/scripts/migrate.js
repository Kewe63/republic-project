import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const migration = `
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  category VARCHAR(100),
  website_url VARCHAR(500),
  github_url VARCHAR(500),
  twitter_url VARCHAR(500),
  discord_url VARCHAR(500),
  contract_address VARCHAR(255),
  founder_address VARCHAR(255),
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS project_metrics (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  github_stars INTEGER DEFAULT 0,
  github_forks INTEGER DEFAULT 0,
  github_commits_30d INTEGER DEFAULT 0,
  web_visitors_30d INTEGER DEFAULT 0,
  on_chain_volume BIGINT DEFAULT 0,
  on_chain_tvl BIGINT DEFAULT 0,
  transaction_count_7d INTEGER DEFAULT 0,
  score INTEGER DEFAULT 0,
  recorded_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS votes (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  voter_address VARCHAR(255) NOT NULL,
  vote VARCHAR(20) NOT NULL,
  reason TEXT,
  voted_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(project_id, voter_address)
);

CREATE TABLE IF NOT EXISTS submissions (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  submitter_address VARCHAR(255),
  email VARCHAR(255),
  status VARCHAR(50) DEFAULT 'pending',
  submitted_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS api_keys (
  id UUID PRIMARY KEY,
  user_address VARCHAR(255) NOT NULL,
  key_hash VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  is_active BOOLEAN DEFAULT true,
  requests_count INTEGER DEFAULT 0,
  last_used TIMESTAMP,
  expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);
`;

pool.query(migration)
  .then(() => { console.log('Migration completed.'); process.exit(0); })
  .catch(err => { console.error('Migration failed:', err); process.exit(1); });
