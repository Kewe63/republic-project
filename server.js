// Backend: server.js
// Republic Explorer - Express.js Backend API

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { Pool } = require('pg');
const { v4: uuidv4 } = require('uuid');
const redis = require('redis');
const Queue = require('bull');
const axios = require('axios');
const jwt = require('jsonwebtoken');
const { z } = require('zod');

dotenv.config();

// Initialize Express
const app = express();
app.use(express.json());
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}));

// Database Pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Redis Client
const redisClient = redis.createClient({
  url: process.env.REDIS_URL,
});

redisClient.connect().catch(err => console.error('Redis connection error:', err));

// Bull Queues for Background Jobs
const metricsQueue = new Queue('metrics', process.env.REDIS_URL);
const githubQueue = new Queue('github', process.env.REDIS_URL);
const projectApprovalQueue = new Queue('approval', process.env.REDIS_URL);

// ============================================================================
// VALIDATION SCHEMAS
// ============================================================================

const projectSubmissionSchema = z.object({
  name: z.string().min(3).max(255),
  description: z.string().min(10).max(500),
  category: z.enum(['DeFi', 'AI Agents', 'Model Hosting', 'Data Markets', 'Research Labs', 'Dev Tools']),
  website_url: z.string().url().optional(),
  github_url: z.string().url().optional(),
  twitter_url: z.string().url().optional(),
  discord_url: z.string().url().optional(),
  contract_address: z.string().optional(),
});

const voteSchema = z.object({
  project_id: z.string().uuid(),
  vote: z.enum(['approve', 'reject']),
  reason: z.string().optional(),
});

// ============================================================================
// MIDDLEWARE
// ============================================================================

// JWT Verification Middleware
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Cache Middleware
const cacheMiddleware = (duration = 300) => {
  return async (req, res, next) => {
    if (req.method !== 'GET') return next();

    const key = `cache:${req.originalUrl}`;
    const cached = await redisClient.get(key);
    
    if (cached) {
      return res.json(JSON.parse(cached));
    }

    res.sendResponse = res.json;
    res.json = (data) => {
      redisClient.setEx(key, duration, JSON.stringify(data));
      return res.sendResponse(data);
    };

    next();
  };
};

// ============================================================================
// DATABASE QUERIES
// ============================================================================

class Database {
  // Projects
  static async getAllProjects(category, status, search, page = 1, limit = 20) {
    const offset = (page - 1) * limit;
    let query = 'SELECT * FROM projects WHERE 1=1';
    const params = [];

    if (category && category !== 'all') {
      query += ' AND category = $' + (params.length + 1);
      params.push(category);
    }

    if (status) {
      query += ' AND status = $' + (params.length + 1);
      params.push(status);
    }

    if (search) {
      query += ' AND (name ILIKE $' + (params.length + 1) + ' OR description ILIKE $' + (params.length + 2) + ')';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY created_at DESC LIMIT $' + (params.length + 1) + ' OFFSET $' + (params.length + 2);
    params.push(limit, offset);

    const result = await pool.query(query, params);
    return result.rows;
  }

  static async getProjectById(id) {
    const result = await pool.query('SELECT * FROM projects WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async createProject(data) {
    const id = uuidv4();
    const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    
    const query = `
      INSERT INTO projects (
        id, name, slug, description, category, website_url, github_url,
        twitter_url, discord_url, contract_address, founder_address, status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING *
    `;

    const result = await pool.query(query, [
      id, data.name, slug, data.description, data.category,
      data.website_url, data.github_url, data.twitter_url,
      data.discord_url, data.contract_address, data.founder_address, 'pending'
    ]);

    return result.rows[0];
  }

  static async updateProject(id, data) {
    const updates = [];
    const values = [];
    let paramIndex = 1;

    Object.entries(data).forEach(([key, value]) => {
      updates.push(`${key} = $${paramIndex}`);
      values.push(value);
      paramIndex++;
    });

    values.push(id);

    const query = `
      UPDATE projects 
      SET ${updates.join(', ')}, updated_at = NOW()
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async deleteProject(id) {
    await pool.query('DELETE FROM projects WHERE id = $1', [id]);
  }

  // Metrics
  static async getProjectMetrics(projectId, period = '7d') {
    const allowedPeriods = { '7d': '7 days', '30d': '30 days', '1d': '1 day' };
    const timeframe = allowedPeriods[period] ?? '7 days';

    const query = `
      SELECT * FROM project_metrics
      WHERE project_id = $1
      AND recorded_at > NOW() - $2::interval
      ORDER BY recorded_at DESC
    `;

    const result = await pool.query(query, [projectId, timeframe]);
    return result.rows;
  }

  static async recordMetrics(projectId, metrics) {
    const query = `
      INSERT INTO project_metrics (
        id, project_id, github_stars, github_forks, github_commits_30d,
        web_visitors_30d, on_chain_volume, on_chain_tvl, transaction_count_7d,
        score, recorded_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW())
      RETURNING *
    `;

    const result = await pool.query(query, [
      uuidv4(), projectId, metrics.github_stars, metrics.github_forks,
      metrics.github_commits_30d, metrics.web_visitors_30d, metrics.on_chain_volume,
      metrics.on_chain_tvl, metrics.transaction_count_7d, metrics.score
    ]);

    return result.rows[0];
  }

  // Votes
  static async createVote(projectId, voterAddress, vote, reason) {
    const query = `
      INSERT INTO votes (id, project_id, voter_address, vote, reason, voted_at)
      VALUES ($1, $2, $3, $4, $5, NOW())
      ON CONFLICT (project_id, voter_address) DO UPDATE
      SET vote = $4, reason = $5, voted_at = NOW()
      RETURNING *
    `;

    const result = await pool.query(query, [
      uuidv4(), projectId, voterAddress, vote, reason
    ]);

    return result.rows[0];
  }

  static async getVotesForProject(projectId) {
    const result = await pool.query(
      'SELECT vote, COUNT(*) as count FROM votes WHERE project_id = $1 GROUP BY vote',
      [projectId]
    );
    return result.rows;
  }

  // Submissions
  static async createSubmission(projectId, submitterAddress, email) {
    const query = `
      INSERT INTO submissions (id, project_id, submitter_address, email, status)
      VALUES ($1, $2, $3, $4, 'pending')
      RETURNING *
    `;

    const result = await pool.query(query, [uuidv4(), projectId, submitterAddress, email]);
    return result.rows[0];
  }

  static async getSubmissionsByAddress(address) {
    const result = await pool.query(
      'SELECT * FROM submissions WHERE submitter_address = $1 ORDER BY submitted_at DESC',
      [address]
    );
    return result.rows;
  }

  // API Keys
  static async createApiKey(userAddress, name, expiresAt) {
    const key = `rep_${uuidv4()}`;
    const keyHash = require('crypto').createHash('sha256').update(key).digest('hex');

    const query = `
      INSERT INTO api_keys (id, user_address, key_hash, name, expires_at, created_at)
      VALUES ($1, $2, $3, $4, $5, NOW())
      RETURNING id, key_hash, name, created_at
    `;

    const result = await pool.query(query, [
      uuidv4(), userAddress, keyHash, name, expiresAt
    ]);

    return { ...result.rows[0], key };
  }

  static async validateApiKey(keyHash) {
    const result = await pool.query(
      'SELECT * FROM api_keys WHERE key_hash = $1 AND is_active = true AND (expires_at IS NULL OR expires_at > NOW())',
      [keyHash]
    );
    return result.rows[0];
  }

  static async recordApiUsage(keyHash) {
    await pool.query(
      'UPDATE api_keys SET requests_count = requests_count + 1, last_used = NOW() WHERE key_hash = $1',
      [keyHash]
    );
  }
}

// ============================================================================
// BACKGROUND JOBS
// ============================================================================

// GitHub Metrics Job
githubQueue.process(async (job) => {
  const { projectId, githubUrl } = job.data;
  
  try {
    const repoPath = githubUrl.replace('https://github.com/', '');
    const response = await axios.get(
      `https://api.github.com/repos/${repoPath}`,
      {
        headers: {
          Authorization: `token ${process.env.GITHUB_TOKEN}`,
          Accept: 'application/vnd.github.v3+json'
        }
      }
    );

    const metrics = {
      github_stars: response.data.stargazers_count,
      github_forks: response.data.forks_count,
      github_commits_30d: response.data.pushed_at ? 1 : 0,
    };

    await Database.recordMetrics(projectId, metrics);
  } catch (error) {
    console.error(`GitHub job failed for ${projectId}:`, error.message);
  }
});

// Metrics Aggregation Job
metricsQueue.process(async (job) => {
  const { projectId } = job.data;
  const project = await Database.getProjectById(projectId);

  try {
    // Fetch and aggregate metrics
    const metrics = await Database.getProjectMetrics(projectId, '7d');
    
    if (metrics.length > 0) {
      const avgMetrics = {
        github_stars: Math.round(metrics.reduce((s, m) => s + m.github_stars, 0) / metrics.length),
        on_chain_volume: Math.round(metrics.reduce((s, m) => s + m.on_chain_volume, 0) / metrics.length),
        score: Math.round(metrics.reduce((s, m) => s + m.score, 0) / metrics.length),
      };

      await Database.updateProject(projectId, avgMetrics);
    }
  } catch (error) {
    console.error(`Metrics job failed for ${projectId}:`, error.message);
  }
});

// Trigger metrics calculation every hour
setInterval(() => {
  pool.query('SELECT id FROM projects WHERE status = $1', ['approved']).then(result => {
    result.rows.forEach(row => {
      metricsQueue.add({ projectId: row.id });
    });
  });
}, 3600000);

// ============================================================================
// ROUTES
// ============================================================================

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ============================================================================
// PROJECT ENDPOINTS
// ============================================================================

// List Projects
app.get('/api/v1/projects', cacheMiddleware(300), async (req, res) => {
  try {
    const { category, status = 'approved', search, page = 1, limit = 20 } = req.query;
    
    const projects = await Database.getAllProjects(
      category,
      status,
      search,
      parseInt(page),
      parseInt(limit)
    );

    res.json({
      data: projects,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        count: projects.length,
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Project Details
app.get('/api/v1/projects/:id', cacheMiddleware(600), async (req, res) => {
  try {
    const project = await Database.getProjectById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const metrics = await Database.getProjectMetrics(req.params.id);
    const votes = await Database.getVotesForProject(req.params.id);

    res.json({
      project,
      metrics,
      votes: {
        approve: votes.find(v => v.vote === 'approve')?.count || 0,
        reject: votes.find(v => v.vote === 'reject')?.count || 0,
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit New Project
app.post('/api/v1/projects', async (req, res) => {
  try {
    const validated = projectSubmissionSchema.parse(req.body);
    
    const walletAddress = req.headers['x-wallet-address'];
    if (!walletAddress) {
      return res.status(401).json({ error: 'Wallet address required' });
    }

    const project = await Database.createProject({
      ...validated,
      founder_address: walletAddress
    });

    // Create submission record
    await Database.createSubmission(project.id, walletAddress, req.body.email);

    // Queue GitHub metrics job
    if (validated.github_url) {
      await githubQueue.add({
        projectId: project.id,
        githubUrl: validated.github_url
      });
    }

    // Emit webhook for admin notification
    if (process.env.WEBHOOK_URL) {
      axios.post(process.env.WEBHOOK_URL, {
        event: 'project.submitted',
        project: project
      }).catch(() => {}); // Non-blocking
    }

    res.status(201).json({
      success: true,
      project,
      message: 'Project submitted successfully. Awaiting approval.'
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ errors: error.errors });
    }
    res.status(500).json({ error: error.message });
  }
});

// Update Project
app.patch('/api/v1/projects/:id', verifyToken, async (req, res) => {
  try {
    const project = await Database.getProjectById(req.params.id);
    
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Only founder or admin can update
    if (project.founder_address !== req.user.address && !req.user.isAdmin) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const updated = await Database.updateProject(req.params.id, req.body);
    
    // Clear cache
    await redisClient.del(`cache:/api/v1/projects/${req.params.id}`);

    res.json({ success: true, project: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete Project
app.delete('/api/v1/projects/:id', verifyToken, async (req, res) => {
  try {
    const project = await Database.getProjectById(req.params.id);
    
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    if (project.founder_address !== req.user.address && !req.user.isAdmin) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await Database.deleteProject(req.params.id);
    await redisClient.del(`cache:/api/v1/projects/${req.params.id}`);

    res.json({ success: true, message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================================================
// METRICS ENDPOINTS
// ============================================================================

// Get Project Metrics
app.get('/api/v1/metrics/:projectId', cacheMiddleware(600), async (req, res) => {
  try {
    const { period = '7d' } = req.query;
    const metrics = await Database.getProjectMetrics(req.params.projectId, period);

    res.json({
      projectId: req.params.projectId,
      period,
      metrics
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Category Metrics
app.get('/api/v1/metrics/category/:category', cacheMiddleware(600), async (req, res) => {
  try {
    const query = `
      SELECT pm.*, p.name, p.category
      FROM project_metrics pm
      JOIN projects p ON pm.project_id = p.id
      WHERE p.category = $1
      AND pm.recorded_at > NOW() - INTERVAL '7 days'
      ORDER BY pm.recorded_at DESC
    `;

    const result = await pool.query(query, [req.params.category]);

    res.json({
      category: req.params.category,
      metrics: result.rows
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================================================
// LEADERBOARD ENDPOINTS
// ============================================================================

// Category Leaderboard
app.get('/api/v1/leaderboard', cacheMiddleware(600), async (req, res) => {
  try {
    const { category, metric = 'tvl', period = '7d', limit = 20 } = req.query;
    
    let query = `
      SELECT p.*, pm.score, pm.on_chain_tvl as tvl, pm.transaction_count_7d as volume
      FROM projects p
      LEFT JOIN project_metrics pm ON p.id = pm.project_id
      WHERE p.status = 'approved'
    `;

    const params = [];

    if (category) {
      params.push(category);
      query += ` AND p.category = $${params.length}`;
    }

    query += ` ORDER BY pm.${metric === 'tvl' ? 'on_chain_tvl' : metric === 'score' ? 'score' : 'transaction_count_7d'} DESC`;
    query += ` LIMIT $${params.length + 1}`;
    params.push(parseInt(limit));

    const result = await pool.query(query, params);

    res.json({
      leaderboard: result.rows,
      count: result.rows.length,
      metric,
      category: category || 'all'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Trending Projects
app.get('/api/v1/trending', cacheMiddleware(600), async (req, res) => {
  try {
    const { period = '7d', limit = 10 } = req.query;

    const allowedPeriods = { '7d': '7 days', '30d': '30 days', '1d': '1 day' };
    const timeframe = allowedPeriods[period] ?? '7 days';

    const query = `
      SELECT p.*, COUNT(v.id) as votes
      FROM projects p
      LEFT JOIN votes v ON p.id = v.project_id AND v.vote = 'approve'
      AND v.voted_at > NOW() - $2::interval
      WHERE p.status = 'approved'
      GROUP BY p.id
      ORDER BY votes DESC
      LIMIT $1
    `;

    const result = await pool.query(query, [parseInt(limit), timeframe]);

    res.json({
      trending: result.rows,
      period
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================================================
// VOTING ENDPOINTS
// ============================================================================

// Cast Vote
app.post('/api/v1/votes', async (req, res) => {
  try {
    const validated = voteSchema.parse(req.body);
    const walletAddress = req.headers['x-wallet-address'];

    if (!walletAddress) {
      return res.status(401).json({ error: 'Wallet address required' });
    }

    const vote = await Database.createVote(
      validated.project_id,
      walletAddress,
      validated.vote,
      validated.reason
    );

    // Clear cache for project
    await redisClient.del(`cache:/api/v1/projects/${validated.project_id}`);

    res.json({
      success: true,
      vote
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ errors: error.errors });
    }
    res.status(500).json({ error: error.message });
  }
});

// Get Project Votes
app.get('/api/v1/votes/:projectId', cacheMiddleware(300), async (req, res) => {
  try {
    const votes = await Database.getVotesForProject(req.params.projectId);

    res.json({
      projectId: req.params.projectId,
      votes: {
        approve: votes.find(v => v.vote === 'approve')?.count || 0,
        reject: votes.find(v => v.vote === 'reject')?.count || 0,
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================================================
// DEVELOPER ENDPOINTS
// ============================================================================

// Create API Key
app.post('/api/v1/developer/keys', verifyToken, async (req, res) => {
  try {
    const { name, expiresAt } = req.body;

    const apiKey = await Database.createApiKey(
      req.user.address,
      name,
      expiresAt
    );

    res.json({
      success: true,
      apiKey,
      warning: 'Store this key safely. You won\'t be able to see it again.'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Developer Dashboard
app.get('/api/v1/developer/dashboard', verifyToken, async (req, res) => {
  try {
    const submissions = await Database.getSubmissionsByAddress(req.user.address);

    res.json({
      address: req.user.address,
      submissions,
      stats: {
        total: submissions.length,
        approved: submissions.filter(s => s.status === 'approved').length,
        pending: submissions.filter(s => s.status === 'pending').length,
        rejected: submissions.filter(s => s.status === 'rejected').length,
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================================================
// ERROR HANDLING
// ============================================================================

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
});

// ============================================================================
// SERVER START
// ============================================================================

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Republic Explorer API running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV}`);
  console.log(`🔗 Database: ${process.env.DATABASE_URL}`);
  console.log(`💾 Cache: ${process.env.REDIS_URL}`);
});

module.exports = app;
