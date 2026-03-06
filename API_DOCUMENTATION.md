# 📚 Republic Explorer - API Dokumentasyonu

## Base URL
```
http://localhost:3001/api/v1
```

## Authentication
JWT token kullanarak authenticate olun:
```
Authorization: Bearer <your_jwt_token>
```

Wallet address header'ı ile:
```
X-Wallet-Address: 0x...
```

---

## 📋 Endpoints

### 1️⃣ PROJECTS (Projeler)

#### Tüm Projeleri Listele
```http
GET /projects
```

**Query Parameters:**
| Param | Tip | Açıklama | Örnek |
|-------|-----|----------|--------|
| `category` | string | Kategori filtresi | `DeFi`, `AI Agents` |
| `status` | string | Durum filtresi | `approved`, `pending` |
| `search` | string | Arama metni | `RepliSwap` |
| `page` | integer | Sayfa numarası | `1` |
| `limit` | integer | Sayfa başına sonuç | `20` |
| `sort` | string | Sıralama | `trending`, `tvl`, `users` |

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "RepliSwap",
      "category": "DeFi",
      "description": "High-speed DEX",
      "website_url": "https://repliswap.io",
      "status": "approved",
      "verified_badge": true,
      "tvl": 512000000,
      "active_users": 35600,
      "score": 95
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "count": 20
  }
}
```

---

#### Proje Detayları
```http
GET /projects/:id
```

**Response:**
```json
{
  "project": {
    "id": "uuid",
    "name": "RepliSwap",
    "category": "DeFi",
    "description": "High-speed decentralized exchange",
    "website_url": "https://repliswap.io",
    "github_url": "https://github.com/republic/repliswap",
    "twitter_url": "https://twitter.com/repliswap",
    "contract_address": "0x...",
    "status": "approved",
    "verified_badge": true,
    "audit_url": "https://...",
    "tvl": 512000000,
    "active_users": 35600,
    "created_at": "2024-01-15T10:00:00Z",
    "updated_at": "2024-03-04T12:30:00Z"
  },
  "metrics": [
    {
      "github_stars": 3500,
      "on_chain_tvl": 512000000,
      "transaction_count_7d": 45000,
      "score": 95,
      "recorded_at": "2024-03-04T12:00:00Z"
    }
  ],
  "votes": {
    "approve": 245,
    "reject": 12
  }
}
```

---

#### Yeni Proje Ekle (Submit)
```http
POST /projects
```

**Headers:**
```
Content-Type: application/json
X-Wallet-Address: 0xYourWalletAddress
```

**Body:**
```json
{
  "name": "MyProject",
  "description": "Project description here",
  "category": "DeFi",
  "website_url": "https://myproject.io",
  "github_url": "https://github.com/user/myproject",
  "twitter_url": "https://twitter.com/myproject",
  "discord_url": "https://discord.gg/myproject",
  "contract_address": "0x...",
  "email": "founder@example.com"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "project": {
    "id": "new-uuid",
    "name": "MyProject",
    "status": "pending",
    "created_at": "2024-03-04T13:00:00Z"
  },
  "message": "Project submitted successfully. Awaiting approval."
}
```

---

#### Projeyi Güncelle
```http
PATCH /projects/:id
```

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Body:**
```json
{
  "description": "Updated description",
  "tvl": 600000000,
  "website_url": "https://newurl.io"
}
```

---

#### Projeyi Sil
```http
DELETE /projects/:id
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "message": "Project deleted"
}
```

---

### 2️⃣ METRICS (Metrikler)

#### Proje Metrikleri
```http
GET /metrics/:projectId
```

**Query Parameters:**
| Param | Açıklama |
|-------|----------|
| `period` | `7d`, `30d`, `1d` |

**Response:**
```json
{
  "projectId": "uuid",
  "period": "7d",
  "metrics": [
    {
      "github_stars": 3500,
      "github_forks": 450,
      "github_commits_30d": 128,
      "web_visitors_30d": 45000,
      "on_chain_volume": 12500000,
      "on_chain_tvl": 512000000,
      "transaction_count_7d": 45000,
      "score": 95,
      "recorded_at": "2024-03-04T12:00:00Z"
    }
  ]
}
```

---

#### Kategori Metrikleri
```http
GET /metrics/category/:category
```

**Response:**
```json
{
  "category": "DeFi",
  "metrics": [
    {
      "project_id": "uuid",
      "name": "RepliSwap",
      "on_chain_tvl": 512000000,
      "transaction_count_7d": 45000,
      "recorded_at": "2024-03-04T12:00:00Z"
    }
  ]
}
```

---

### 3️⃣ LEADERBOARD (Sıralamalar)

#### Kategori Leaderboard
```http
GET /leaderboard
```

**Query Parameters:**
| Param | Açıklama | Örnek |
|-------|----------|--------|
| `category` | Kategori filtresi | `DeFi` |
| `metric` | Metrik tipi | `tvl`, `score`, `volume` |
| `period` | Zaman periyodu | `7d`, `30d` |
| `limit` | Kaç proje | `20` |

**Response:**
```json
{
  "leaderboard": [
    {
      "rank": 1,
      "name": "RepliSwap",
      "category": "DeFi",
      "tvl": 512000000,
      "score": 95,
      "volume": 45600000
    }
  ],
  "count": 20,
  "metric": "tvl",
  "category": "DeFi"
}
```

---

#### Trending Projeler
```http
GET /trending
```

**Query Parameters:**
| Param | Açıklama |
|-------|----------|
| `period` | `7d`, `30d` |
| `limit` | Sonuç sayısı |

**Response:**
```json
{
  "trending": [
    {
      "name": "RepliSwap",
      "category": "DeFi",
      "votes": 245,
      "score": 95
    }
  ],
  "period": "7d"
}
```

---

### 4️⃣ VOTING (Oylama)

#### Oy Ver
```http
POST /votes
```

**Headers:**
```
X-Wallet-Address: 0xYourWalletAddress
Content-Type: application/json
```

**Body:**
```json
{
  "project_id": "uuid",
  "vote": "approve",
  "reason": "Great project with good community"
}
```

**Response:**
```json
{
  "success": true,
  "vote": {
    "project_id": "uuid",
    "voter_address": "0x...",
    "vote": "approve",
    "voted_at": "2024-03-04T13:00:00Z"
  }
}
```

---

#### Proje Oylarını Görüntüle
```http
GET /votes/:projectId
```

**Response:**
```json
{
  "projectId": "uuid",
  "votes": {
    "approve": 245,
    "reject": 12
  }
}
```

---

### 5️⃣ DEVELOPER (Geliştirici)

#### API Anahtarı Oluştur
```http
POST /developer/keys
```

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Body:**
```json
{
  "name": "My App Integration",
  "expiresAt": "2025-03-04T00:00:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "apiKey": {
    "id": "uuid",
    "key": "rep_xxxxxxxxxxxxx",
    "name": "My App Integration",
    "created_at": "2024-03-04T13:00:00Z"
  },
  "warning": "Store this key safely. You won't be able to see it again."
}
```

---

#### Developer Dashboard
```http
GET /developer/dashboard
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "address": "0x...",
  "submissions": [
    {
      "id": "uuid",
      "project_id": "uuid",
      "status": "approved",
      "submitted_at": "2024-03-04T13:00:00Z"
    }
  ],
  "stats": {
    "total": 5,
    "approved": 3,
    "pending": 1,
    "rejected": 1
  }
}
```

---

## 🔒 Error Handling

### Success Response (2xx)
```json
{
  "success": true,
  "data": {}
}
```

### Error Response (4xx, 5xx)
```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": {}
}
```

### Common Status Codes
| Code | Açıklama |
|------|----------|
| `200` | OK - İstek başarılı |
| `201` | Created - Kaynak oluşturuldu |
| `400` | Bad Request - Geçersiz veri |
| `401` | Unauthorized - Authentication gerekli |
| `403` | Forbidden - Yetkiniz yok |
| `404` | Not Found - Kaynak bulunamadı |
| `429` | Too Many Requests - Rate limit aşıldı |
| `500` | Server Error - Sunucu hatası |

---

## 🔄 Rate Limiting

- **Genel istekler:** 10 req/s
- **API istekleri:** 100 req/s
- **Header:** `X-RateLimit-Remaining`, `X-RateLimit-Reset`

---

## 📊 Pagination

```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

---

## 🧪 Örnek Queries

### JavaScript/Fetch

```javascript
// Projeleri listele
const response = await fetch('http://localhost:3001/api/v1/projects?category=DeFi');
const data = await response.json();
console.log(data);

// Yeni proje ekle
const submitResponse = await fetch('http://localhost:3001/api/v1/projects', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-Wallet-Address': '0x...'
  },
  body: JSON.stringify({
    name: 'MyProject',
    description: 'Description',
    category: 'DeFi',
    website_url: 'https://...'
  })
});

// Oy ver
await fetch('http://localhost:3001/api/v1/votes', {
  method: 'POST',
  headers: {
    'X-Wallet-Address': '0x...',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    project_id: 'uuid',
    vote: 'approve'
  })
});
```

### Python

```python
import requests

# Projeleri listele
response = requests.get('http://localhost:3001/api/v1/projects', 
  params={'category': 'DeFi'})
data = response.json()

# Yeni proje ekle
headers = {
  'X-Wallet-Address': '0x...'
}
payload = {
  'name': 'MyProject',
  'description': 'Description',
  'category': 'DeFi'
}
response = requests.post('http://localhost:3001/api/v1/projects',
  headers=headers, json=payload)
```

### cURL

```bash
# Projeleri listele
curl "http://localhost:3001/api/v1/projects?category=DeFi"

# Leaderboard
curl "http://localhost:3001/api/v1/leaderboard?category=DeFi&limit=10"

# Trending
curl "http://localhost:3001/api/v1/trending?period=7d"

# Oy ver
curl -X POST http://localhost:3001/api/v1/votes \
  -H "X-Wallet-Address: 0x..." \
  -H "Content-Type: application/json" \
  -d '{"project_id": "uuid", "vote": "approve"}'
```

---

## 📞 Support

- **Docs:** https://docs.republic-explorer.io
- **Issues:** https://github.com/republic/republic-explorer/issues
- **Email:** api-support@republic.io
