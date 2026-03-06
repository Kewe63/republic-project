import pg from 'pg';
import { v4 as uuidv4 } from 'uuid';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const projects = [
  { name: 'RepliSwap', description: 'High-speed decentralized exchange', category: 'DeFi' },
  { name: 'AgentalIntel', description: 'Autonomous AI agents for Republic ecosystem', category: 'AI Agents' },
  { name: 'DataVault', description: 'Privacy-preserving data marketplace', category: 'Data Markets' },
];

async function seed() {
  for (const p of projects) {
    const id = uuidv4();
    const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    await pool.query(
      `INSERT INTO projects (id, name, slug, description, category, status)
       VALUES ($1, $2, $3, $4, $5, 'approved') ON CONFLICT (slug) DO NOTHING`,
      [id, p.name, slug, p.description, p.category]
    );
  }
  console.log('Seed completed.');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
