# 🚀 Republic Explorer - Quick Start Guide

## 5 Dakika içinde Başlayın

Bu rehber, Republic Explorer'ı yerel ortamınızda hızlıca ayarlamanıza yardımcı olacak.

---

## 📋 Ön Koşullar

Aşağıdaki yazılımları yüklü olduğundan emin olun:

- **Node.js 18+** - https://nodejs.org/
- **PostgreSQL 14+** - https://www.postgresql.org/download/
- **Redis** - https://redis.io/download
- **Git** - https://git-scm.com/

Alternatif: **Docker & Docker Compose** kullanıyorsanız, yukarıdakilere gerek yoktur.

---

## 🐳 Seçenek 1: Docker ile Kurulum (Önerilir)

### Step 1: Dosyaları Hazırla
```bash
# Repository klonla
git clone https://github.com/republic/republic-explorer.git
cd republic-explorer

# Environment dosyasını oluştur
cp .env.example .env

# .env dosyasını düzenle (isterseniz)
# GITHUB_TOKEN= kısmını kendi GitHub token'ı ile doldur
nano .env
```

### Step 2: Docker Compose ile Başlat
```bash
# Tüm servisleri başlat
docker-compose up -d

# Veritabanını başlat
docker-compose exec backend npm run db:migrate
docker-compose exec backend npm run db:seed

# Log'ları kontrol et
docker-compose logs -f
```

### Step 3: Uygulamaya Erişim
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001
- **API Docs:** http://localhost:3001/api/v1/docs

---

## 💻 Seçenek 2: Manuel Kurulum

### Backend Setup

```bash
# Backend dizinine git
cd backend

# .env dosyasını oluştur
cp ../.env.example .env

# Dependencies yükle
npm install

# Veritabanı setup (PostgreSQL çalışıyor olmalı)
createdb republic_explorer

# Migrations çalıştır
npm run db:migrate

# Seed data ekle (optional)
npm run db:seed

# Development sunucusu başlat
npm run dev
```

Backend şu adrese erişilebilir: **http://localhost:3001**

### Frontend Setup

Yeni bir terminal açın:

```bash
# Frontend dizinine git
cd frontend

# .env dosyasını oluştur
cp ../.env.example .env.local

# Dependencies yükle
npm install

# Development sunucusu başlat
npm run dev
```

Frontend şu adrese erişilebilir: **http://localhost:3000**

---

## 🗄️ Veritabanı Kurulumu

### PostgreSQL CLI ile

```bash
# PostgreSQL'e bağlan
psql -U postgres

# Database oluştur
CREATE DATABASE republic_explorer;
CREATE USER republic WITH PASSWORD 'republic123';
ALTER ROLE republic SUPERUSER;

# Çıkış
\q
```

### Migrations

```bash
# Backend dizininde
npm run db:migrate      # Migration'ları çalıştır
npm run db:reset        # Database'i sıfırla
npm run db:seed         # Örnek veriler ekle
```

---

## 📝 Environment Variables

Tüm seçenekler:

| Variable | Açıklama | Örnek |
|----------|----------|--------|
| `NODE_ENV` | Development/Production | `development` |
| `DATABASE_URL` | PostgreSQL bağlantı | `postgresql://user:pass@localhost/db` |
| `REDIS_URL` | Redis bağlantı | `redis://localhost:6379` |
| `JWT_SECRET` | JWT imza anahtarı | `your_secret_key` |
| `GITHUB_TOKEN` | GitHub API token | `ghp_xxxxx` |
| `REPUBLIC_RPC` | Republic RPC endpoint | `https://rpc.republic.com` |

---

## 🧪 API Testing

### cURL ile Test Et

```bash
# Tüm projeleri listele
curl http://localhost:3001/api/v1/projects

# DeFi kategorisini filtrele
curl "http://localhost:3001/api/v1/projects?category=DeFi"

# Trending projeler
curl http://localhost:3001/api/v1/trending

# Leaderboard
curl "http://localhost:3001/api/v1/leaderboard?category=DeFi&metric=tvl"

# Health check
curl http://localhost:3001/health
```

### Postman ile

1. Postman'ı aç
2. `File > Import`
3. GitHub raw URL'sini yapıştır: `https://raw.githubusercontent.com/republic/republic-explorer/main/postman-collection.json`
4. Collection'ı import et ve test et

---

## 🐛 Troubleshooting

### Port Zaten Kullanılıyor
```bash
# Port 3000 için (frontend)
lsof -i :3000
kill -9 <PID>

# Port 3001 için (backend)
lsof -i :3001
kill -9 <PID>
```

### Database Bağlantı Hatası
```bash
# PostgreSQL durumunu kontrol et
sudo systemctl status postgresql

# PostgreSQL başlat (Linux)
sudo systemctl start postgresql

# Password hatası varsa
psql -U postgres -W
```

### Redis Bağlantı Hatası
```bash
# Redis servisi başlat (Linux)
sudo systemctl start redis-server

# Redis durumunu kontrol et
redis-cli ping
# Output: PONG (başarılı)
```

### Dependencies Hatası
```bash
# Node modules'ı sil ve yeniden yükle
rm -rf node_modules package-lock.json
npm install
```

---

## 📊 Admin Dashboard

### Admin Projesi Onaylama

```bash
# Backend'e git
cd backend

# Admin scripti çalıştır
node scripts/approve-project.js <project_id>
```

### Veri Sıfırlama

```bash
npm run db:reset
```

---

## 📦 Production Deploy

### Vercel (Frontend)

```bash
# Vercel CLI yükle
npm i -g vercel

# Deploy et
cd frontend
vercel --prod
```

### Railway (Backend)

```bash
# Railway CLI yükle
npm i -g railway

# Connect et
railway link

# Deploy et
railway up
```

### Kendi Server'ında

```bash
# Docker ile build et
docker build -t republic-explorer-api ./backend
docker build -t republic-explorer-web ./frontend

# Çalıştır
docker-compose -f docker-compose.prod.yml up -d
```

---

## 🔗 Önemli Linkler

- **Documentation:** [REPUBLIC_EXPLORER_README.md](./REPUBLIC_EXPLORER_README.md)
- **API Docs:** http://localhost:3001/api/v1/docs
- **GitHub:** https://github.com/republic/republic-explorer
- **Issues:** https://github.com/republic/republic-explorer/issues
- **Discussions:** https://github.com/republic/republic-explorer/discussions

---

## 💬 Destek

Sorunla karşılaştıysanız:

1. **GitHub Issues** - Sorunu bildirin
2. **Discord** - Republic Discord sunucusundan yardım isteyin
3. **Email** - dev@republic.io adresine yazın

---

## 📈 Sonraki Adımlar

Başarıyla kurulum yaptığınız için tebrikler! 🎉

Şimdi yapabilecekleriniz:

- ✅ Projeleri keşfedin (http://localhost:3000)
- ✅ API test edin (http://localhost:3001/api/v1/projects)
- ✅ Yeni proje ekleyin (Submission Form)
- ✅ Analytics panelini inceleyin
- ✅ Developer tools'ı kullanın

---

**Happy coding! 🚀**
