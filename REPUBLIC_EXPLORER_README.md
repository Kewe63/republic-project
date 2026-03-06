# 🚀 Republic Ekosistem Takipçisi (Republic Explorer)

**Merkezi Proje Dizini | Gerçek Zamanlı Metrikler | Developer Tools**

---

## 📋 İçindekiler
1. [Proje Özeti](#proje-özeti)
2. [Teknoloji Stack'i](#teknoloji-stacki)
3. [Kurulum](#kurulum)
4. [API Dokümantasyonu](#api-dokümantasyonu)
5. [Veritabanı Şeması](#veritabanı-şeması)
6. [Yol Haritası](#yol-haritası)
7. [Deployment](#deployment)

---

## 🎯 Proje Özeti

**Republic Explorer**, Republic blok zinciri üzerindeki tüm projeleri, AI ajanlarını ve veri pazarlarını izleyen merkezi bir ekosistem dizinidir.

### Temel Özellikler:
- ✅ **Proje Dizini** - 7 kategoride organize edilmiş
- ✅ **Canlı Metrikler** - On-chain, GitHub ve web trafiği metrikleri
- ✅ **Submission Portal** - Geliştiriciler projelerini ekleyebilir
- ✅ **Community Voting** - Topluluk tarafından proje onayı
- ✅ **Developer Tools** - API access ve analytics dashboard
- ✅ **Güven Rozetleri** - Audit ve doğrulama işaretleri
- ✅ **Leaderboards** - Kategori başına sıralamalar

---

## 🛠 Teknoloji Stack'i

### Frontend
```
- Next.js 14 (App Router, SSR/SSG)
- React 18
- TypeScript
- Tailwind CSS
- Chart.js / Recharts (Analytics)
- Zustand (State Management)
- TanStack Query (Data Fetching)
```

### Backend
```
- Node.js 18+
- Express.js
- TypeScript
- PostgreSQL 14+
- Redis (Caching)
- Bull (Job Queue)
- Zod (Validation)
```

### Infrastructure
```
- Docker & Docker Compose
- PostgreSQL
- Redis
- Nginx (Reverse Proxy)
- PM2 (Process Manager)
```

---

## 📦 Kurulum

### Ön Koşullar
- Node.js 18+
- PostgreSQL 14+
- Redis
- Docker & Docker Compose (opsiyonel)

### Step 1: Repository'yi Clone Et
```bash
git clone https://github.com/republic/republic-explorer.git
cd republic-explorer
```

### Step 2: Environment Setup
```bash
# Frontend
cd frontend
cp .env.example .env.local

# Backend
cd ../backend
cp .env.example .env
```

### Step 3: Environment Variables
**frontend/.env.local**
```
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_REPUBLIC_RPC=https://rpc.republic.com
NEXT_PUBLIC_GA_ID=G_XXXXX
```

**backend/.env**
```
NODE_ENV=development
PORT=3001
DATABASE_URL=postgresql://user:password@localhost:5432/republic_explorer
REDIS_URL=redis://localhost:6379
GITHUB_TOKEN=ghp_xxxxxxxxxxxx
REPUBLIC_RPC=https://rpc.republic.com
JWT_SECRET=your_secret_key_here
CORS_ORIGIN=http://localhost:3000
```

### Step 4: Database Setup
```bash
# PostgreSQL connection
psql -U postgres

# Database oluştur
CREATE DATABASE republic_explorer;

# Backend'e git ve migrations çalıştır
cd backend
npm run db:migrate
npm run db:seed
```

### Step 5: Dependencies Yükle ve Çalıştır
```bash
# Backend
cd backend
npm install
npm run dev

# Yeni terminal: Frontend
cd frontend
npm install
npm run dev
```

Erişim: http://localhost:3000

---

## 🔌 API Dokümantasyonu

### Base URL
```
http://localhost:3001/api/v1
```

### Authentication
JWT token kullan:
```
Authorization: Bearer <your_token>
```

### Endpoints

#### 1. Projeler
```bash
# Tüm projeleri listele
GET /projects
Query Params: category, status, search, page, limit, sort

# Örnek:
curl http://localhost:3001/api/v1/projects?category=DeFi&sort=-active_users&limit=10

# Tek proje detayı
GET /projects/:id

# Yeni proje ekle
POST /projects
Body: {
  "name": "Project Name",
  "description": "...",
  "category": "DeFi",
  "website_url": "https://...",
  "github_url": "https://github.com/...",
  "twitter_url": "https://twitter.com/...",
  "contract_address": "0x..."
}

# Projeyi güncelle
PATCH /projects/:id

# Projeyi sil
DELETE /projects/:id
```

#### 2. Metrikler
```bash
# Proje metrikleri
GET /metrics/:project_id

# Metrikleri filtrele
GET /metrics?project_id=:id&period=7d

# Kategori metrikleri
GET /metrics/category/:category
```

#### 3. Leaderboard
```bash
# Kategori leaderboard
GET /leaderboard?category=DeFi&period=7d&metric=active_users

# Trending projeler
GET /trending?period=7d&limit=10
```

#### 4. Community Voting
```bash
# Proje için oylama
POST /votes
Body: {
  "project_id": "uuid",
  "vote": "approve" | "reject"
}

# Oylama sonuçları
GET /votes/:project_id
```

#### 5. Developer
```bash
# API anahtarı oluştur
POST /developer/keys

# Kişisel dashboard'u
GET /developer/dashboard

# Submission geçmişi
GET /developer/submissions
```

---

## 📊 Veritabanı Şeması

### Tables

#### projects
```sql
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    long_description TEXT,
    category VARCHAR(50) NOT NULL,
    website_url TEXT,
    github_url TEXT,
    twitter_url TEXT,
    discord_url TEXT,
    documentation_url TEXT,
    contract_address VARCHAR(255),
    logo_url TEXT,
    banner_url TEXT,
    status ENUM('pending', 'approved', 'featured', 'archived') DEFAULT 'pending',
    verified_badge BOOLEAN DEFAULT FALSE,
    audit_url TEXT,
    auditor VARCHAR(255),
    founder_address VARCHAR(255),
    team_size INT,
    founded_year INT,
    tvl DECIMAL(20, 2),
    active_users INT,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_category(category),
    INDEX idx_status(status),
    INDEX idx_created_at(created_at),
    FULLTEXT INDEX ft_search(name, description)
);

CREATE TABLE project_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    github_stars INT DEFAULT 0,
    github_forks INT DEFAULT 0,
    github_commits_30d INT DEFAULT 0,
    github_last_commit TIMESTAMP,
    web_visitors_30d INT DEFAULT 0,
    web_bounce_rate DECIMAL(5, 2),
    on_chain_volume DECIMAL(20, 2) DEFAULT 0,
    on_chain_tvl DECIMAL(20, 2) DEFAULT 0,
    transaction_count_7d INT DEFAULT 0,
    unique_holders INT DEFAULT 0,
    social_twitter_followers INT DEFAULT 0,
    social_discord_members INT DEFAULT 0,
    score DECIMAL(5, 2) DEFAULT 0,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_project_id(project_id),
    INDEX idx_recorded_at(recorded_at)
);

CREATE TABLE submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id),
    submitter_address VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    rejection_reason TEXT,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_at TIMESTAMP,
    reviewed_by VARCHAR(255),
    INDEX idx_submitter_address(submitter_address),
    INDEX idx_status(status)
);

CREATE TABLE votes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    voter_address VARCHAR(255) NOT NULL,
    vote ENUM('approve', 'reject') NOT NULL,
    reason TEXT,
    voted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_vote(project_id, voter_address),
    INDEX idx_project_id(project_id),
    INDEX idx_voter_address(voter_address)
);

CREATE TABLE api_keys (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_address VARCHAR(255) NOT NULL,
    key_hash VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255),
    last_used TIMESTAMP,
    requests_count INT DEFAULT 0,
    rate_limit INT DEFAULT 1000,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    INDEX idx_user_address(user_address),
    INDEX idx_key_hash(key_hash)
);

CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    action VARCHAR(255) NOT NULL,
    entity_type VARCHAR(100),
    entity_id UUID,
    user_address VARCHAR(255),
    changes JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_entity_id(entity_id),
    INDEX idx_created_at(created_at)
);
```

---

## 🗺 Yol Haritası

### Hafta 1: Foundation ✅
- [x] UI/UX Design (Figma)
- [x] Database Schema
- [x] API Specification
- [x] Project Repository Setup
- **Çıktı:** Design mockups + Database diagram

### Hafta 2: Core Features
- [ ] Frontend: Proje Listesi
- [ ] Frontend: Submission Form
- [ ] Backend: CRUD Operations
- [ ] Admin Onay Sistemi
- **Çıktı:** Working submission portal

### Hafta 3: Real-time Data
- [ ] Republic RPC Integration
- [ ] GitHub API Integration
- [ ] Background Jobs (Bull)
- [ ] Caching Strategy (Redis)
- [ ] Live Metrics Dashboard
- **Çıktı:** Live data & metrics

### Hafta 4: Launch & Polish
- [ ] Community Voting System
- [ ] Leaderboards
- [ ] Analytics Dashboard
- [ ] Documentation
- [ ] Security Audit
- **Çıktı:** Public Launch

### Hafta 5-6: Bonus Features
- [ ] Public API v1.0
- [ ] Developer Portal
- [ ] Advanced Analytics
- [ ] Multi-chain Support
- **Çıktı:** Developer Ecosystem

---

## 🚀 Deployment

### Docker Deployment
```bash
# Build images
docker-compose build

# Run services
docker-compose up -d

# Database migrations
docker-compose exec backend npm run db:migrate

# Logs
docker-compose logs -f
```

### Vercel + Railway

**Frontend (Vercel)**
```bash
npm install -g vercel
vercel link
vercel deploy --prod
```

**Backend (Railway)**
```bash
1. https://railway.app'a git
2. Create new project
3. Connect GitHub repo
4. Set environment variables
5. Deploy
```

### Production Checklist
- [ ] SSL Certificates (Let's Encrypt)
- [ ] Environment Variables (Secrets)
- [ ] Database Backups
- [ ] CDN Setup (Cloudflare)
- [ ] Monitoring (Sentry, DataDog)
- [ ] Rate Limiting
- [ ] CORS Configuration
- [ ] Security Headers

---

## 📚 Kaynaklar

- **Next.js Docs:** https://nextjs.org/docs
- **Express Docs:** https://expressjs.com
- **PostgreSQL Docs:** https://www.postgresql.org/docs
- **Web3 Integration:** https://viem.sh
- **Tailwind CSS:** https://tailwindcss.com/docs

---

## 🤝 Katkı

Katkılar kabul edilmektedir! Lütfen:
1. Issue açın
2. Feature branch'ini oluşturun
3. Pull request gönderin

---

## 📄 Lisans

MIT License - Detaylar için LICENSE dosyasını görün.

---

**Made with ❤️ for the Republic Ecosystem**
