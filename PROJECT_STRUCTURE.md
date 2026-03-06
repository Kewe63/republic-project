# 📁 Republic Explorer - Proje Yapısı

## Dosya Dizini

```
republic-explorer/
├── 📄 REPUBLIC_EXPLORER_README.md      # Ana dokumentasyon
├── 📄 QUICK_START.md                   # Hızlı başlangıç rehberi
├── 📄 API_DOCUMENTATION.md             # API endpoint referansı
├── 📄 .env.example                     # Environment variables şablonu
│
├── 🔧 KONFIGÜRASYON DOSYALARI
│   ├── docker-compose.yml              # Docker orchestration
│   ├── nginx.conf                      # Nginx reverse proxy config
│   └── .dockerignore                   # Docker ignore rules
│
├── 📦 BACKEND (Node.js + Express)
│   ├── server.js                       # Express API sunucusu
│   ├── package.json                    # Dependency tanımları
│   ├── .env                            # Environment variables
│   │
│   ├── src/
│   │   ├── routes/                     # API endpoint'leri
│   │   │   ├── projects.js
│   │   │   ├── metrics.js
│   │   │   ├── votes.js
│   │   │   ├── leaderboard.js
│   │   │   └── developer.js
│   │   │
│   │   ├── models/                     # Veritabanı modelleri
│   │   │   ├── Project.js
│   │   │   ├── Metric.js
│   │   │   └── Vote.js
│   │   │
│   │   ├── middleware/                 # Express middleware'ler
│   │   │   ├── auth.js
│   │   │   ├── validation.js
│   │   │   └── cache.js
│   │   │
│   │   ├── services/                   # İş mantığı
│   │   │   ├── projectService.js
│   │   │   ├── metricsService.js
│   │   │   ├── githubService.js
│   │   │   └── votingService.js
│   │   │
│   │   ├── jobs/                       # Background jobs (Bull)
│   │   │   ├── metricsJob.js
│   │   │   ├── githubSyncJob.js
│   │   │   └── approvalQueue.js
│   │   │
│   │   └── utils/                      # Yardımcı fonksiyonlar
│   │       ├── logger.js
│   │       ├── validators.js
│   │       └── helpers.js
│   │
│   ├── scripts/
│   │   ├── init.sql                    # Database initialization
│   │   ├── migrate.js                  # Migration runner
│   │   ├── seed.js                     # Dummy data
│   │   ├── approve-project.js          # Admin tools
│   │   └── check-metrics.js            # Metrics update
│   │
│   └── tests/                          # Jest tests
│       ├── projects.test.js
│       ├── api.test.js
│       └── integration.test.js
│
├── 🎨 FRONTEND (Next.js + React)
│   ├── RepublicExplorer.jsx            # Ana React komponenti
│   ├── package.json                    # Dependency tanımları
│   ├── .env.local                      # Frontend environment variables
│   │
│   ├── pages/
│   │   ├── index.jsx                   # Homepage
│   │   ├── projects/
│   │   │   ├── index.jsx               # Proje listesi
│   │   │   └── [id].jsx                # Proje detayı
│   │   ├── analytics/
│   │   │   └── index.jsx               # Analytics dashboard
│   │   ├── submit/
│   │   │   └── index.jsx               # Proje gönderme
│   │   ├── developer/
│   │   │   └── dashboard.jsx           # Developer portal
│   │   └── api/
│   │       └── [...slug].js            # API proxy routes
│   │
│   ├── components/
│   │   ├── ProjectCard.jsx             # Proje kartı komponenti
│   │   ├── ProjectGrid.jsx             # Proje grid layout
│   │   ├── Leaderboard.jsx             # Sıralama tablosu
│   │   ├── SubmissionForm.jsx          # Form komponenti
│   │   ├── MetricsChart.jsx            # Grafik komponenti
│   │   ├── Navigation.jsx              # Navbar
│   │   ├── Footer.jsx                  # Footer
│   │   └── Loading.jsx                 # Loading spinner
│   │
│   ├── hooks/
│   │   ├── useProjects.js              # Projects data fetching
│   │   ├── useMetrics.js               # Metrics hook
│   │   ├── useAuth.js                  # Authentication hook
│   │   └── useVote.js                  # Voting hook
│   │
│   ├── styles/
│   │   ├── globals.css                 # Global styles
│   │   ├── variables.css               # CSS variables
│   │   └── tailwind.config.js          # Tailwind config
│   │
│   ├── utils/
│   │   ├── api.js                      # API client
│   │   ├── formatting.js               # Data formatting
│   │   └── validators.js               # Frontend validators
│   │
│   └── public/
│       ├── logo.png
│       ├── favicon.ico
│       └── images/
│
├── 📚 DOCUMENTATION
│   ├── ARCHITECTURE.md                 # Technical architecture
│   ├── CONTRIBUTING.md                 # Contribution guidelines
│   ├── DEPLOYMENT.md                   # Deployment guides
│   ├── SECURITY.md                     # Security best practices
│   ├── DATABASE_SCHEMA.md              # Database design
│   └── API_WEBHOOKS.md                 # Webhook documentation
│
├── 🧪 TESTING & CI/CD
│   ├── .github/
│   │   └── workflows/
│   │       ├── test.yml                # Test workflow
│   │       ├── deploy.yml              # Deploy workflow
│   │       └── lint.yml                # Linting workflow
│   │
│   ├── jest.config.js                  # Jest configuration
│   └── .eslintrc.json                  # ESLint configuration
│
├── 🚀 DEPLOYMENT
│   ├── vercel.json                     # Vercel config (Frontend)
│   ├── railway.json                    # Railway config (Backend)
│   ├── Dockerfile.backend              # Backend Docker image
│   ├── Dockerfile.frontend             # Frontend Docker image
│   └── kubernetes/
│       ├── deployment.yaml             # K8s deployment
│       ├── service.yaml                # K8s service
│       └── ingress.yaml                # K8s ingress
│
└── 📋 AYARLAMALAR
    ├── .gitignore
    ├── .gitattributes
    ├── .prettierrc
    ├── .eslintignore
    └── LICENSE
```

---

## 📝 Dosya Açıklamaları

### Temel Dosyalar

| Dosya | Amaç | Teknik |
|-------|------|---------|
| `REPUBLIC_EXPLORER_README.md` | Ana dokümantasyon | Markdown |
| `QUICK_START.md` | Hızlı başlangıç rehberi | Markdown |
| `API_DOCUMENTATION.md` | API referansı | Markdown |
| `server.js` | Backend API sunucusu | Node.js/Express |
| `RepublicExplorer.jsx` | Frontend uygulaması | React |
| `docker-compose.yml` | Docker orchestration | YAML |
| `nginx.conf` | Web sunucusu config | Nginx |

### Backend Modülleri

**routes/** - API endpoint'lerinin tanımlanması
- RESTful endpoint'ler
- Request validation
- Response formatting

**models/** - Veritabanı abstraksionu
- PostgreSQL queries
- Data models
- Schema validation

**services/** - İş mantığı katmanı
- Data processing
- External API integration
- Business rules

**jobs/** - Arka plan işleri (Bull queues)
- Metrics collection
- GitHub sync
- Approval notifications

**middleware/** - Express middleware
- Authentication (JWT)
- Caching (Redis)
- Rate limiting
- CORS

### Frontend Modülleri

**pages/** - Next.js sayfaları (SSR/SSG)
- Homepage
- Project listing
- Project details
- Analytics
- Submit form
- Developer dashboard

**components/** - Reusable React components
- UI components
- Forms
- Charts
- Cards

**hooks/** - Custom React hooks
- Data fetching
- State management
- Form handling

**utils/** - Yardımcı fonksiyonlar
- API client
- Data formatting
- Validation

---

## 🔄 Veri Akışı

### Proje Ekleme Flow
```
1. User fills form (Frontend)
   ↓
2. POST /api/v1/projects (Backend)
   ↓
3. Validate data (Zod)
   ↓
4. Save to PostgreSQL
   ↓
5. Queue GitHub metrics job
   ↓
6. Send webhook notification
   ↓
7. Return success response (Frontend)
```

### Metrikler Güncelleme Flow
```
1. Bull job triggered (hourly)
   ↓
2. Fetch GitHub data (API)
   ↓
3. Fetch on-chain data (RPC)
   ↓
4. Calculate metrics
   ↓
5. Save to PostgreSQL
   ↓
6. Cache with Redis
   ↓
7. Update dashboard in real-time
```

---

## 🔐 Güvenlik Katmanları

1. **API Level**
   - JWT authentication
   - Rate limiting (Express middleware)
   - Input validation (Zod)
   - CORS

2. **Database Level**
   - SQL injection prevention (Prepared statements)
   - Row-level security
   - Encrypted sensitive data

3. **Infrastructure**
   - HTTPS/TLS
   - Nginx security headers
   - Environment variables (secrets)
   - Firewall rules

---

## 📊 Veritabanı Tabloları

```sql
projects              -- Ana proje tablosu
project_metrics      -- Zaman serisi metrikler
submissions          -- Proje gönderim kaydı
votes                -- Community voting
api_keys             -- Developer API anahtarları
audit_logs           -- İşlem audit trail
```

---

## 🚀 Dağıtım Seçenekleri

### Docker (Production)
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Vercel (Frontend)
```bash
vercel deploy --prod
```

### Railway (Backend)
```bash
railway up
```

### AWS/Google Cloud/Azure
- Container registry push
- Kubernetes deployment
- Load balancing

---

## 📈 Kaynaklar

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001/api/v1
- **Database:** localhost:5432 (PostgreSQL)
- **Cache:** localhost:6379 (Redis)

---

## 🛠️ Geliştirme Araçları

- **IDE:** VS Code recommended
- **API Testing:** Postman / Insomnia
- **Database:** pgAdmin / DBeaver
- **Monitoring:** PM2 / Datadog
- **Logging:** Winston / Sentry

---

**Created with ❤️ for the Republic Ecosystem**
