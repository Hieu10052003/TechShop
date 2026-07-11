# TechShop - E-commerce Monorepo

> Cửa hàng thiết bị công nghệ hiện đại hàng đầu Việt Nam

**Nhà phát triển:** Nguyễn Quang Hiệu

---

## Cấu trúc Monorepo

```
techshop/
├── apps/
│   ├── web/                    # Frontend — Next.js 16 (App Router)
│   └── api/                    # Backend  — Express + TypeScript
├── packages/
│   ├── shared/                 # Zod validators + TypeScript types (FE↔BE)
│   └── db/                     # Prisma client singleton
├── prisma/
│   ├── schema.prisma           # 11 models + 4 enums
│   └── seed.ts                 # Seed từ mock catalog
├── scripts/                    # Deploy scripts (bash + PowerShell)
└── package.json                # npm workspaces root
```

## Tech Stack

| Công nghệ | Phiên bản | Mục đích |
|-----------|-----------|----------|
| Next.js | 16 | Frontend (App Router, Server Components) |
| Express | 4 | Backend REST API |
| TypeScript | 5.x | Type Safety xuyên suốt monorepo |
| Prisma | 6 | ORM + type-safe queries |
| MySQL | 8 | Database |
| Zod | 3 | Validation (shared giữa FE & BE) |
| JWT (jsonwebtoken) | 9 | Auth — access + refresh token rotation |
| Zod | 3 | Validation |
| TailwindCSS | v4 | Styling |
| Shadcn/UI | - | Component Library |
| Framer Motion | - | Animations |
| Zustand | - | State Management |
| TanStack Query | - | Server State |
| Lucide React | - | Icons |

---

## Cấu trúc dự án

```
techshop/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── layout.tsx             # Root layout
│   │   ├── page.tsx              # Homepage
│   │   ├── providers.tsx          # Client providers
│   │   └── globals.css            # Global styles
│   │
│   ├── components/
│   │   ├── ui/                   # Shadcn/UI base components
│   │   │   ├── button.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── card.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── separator.tsx
│   │   │   └── tooltip.tsx
│   │   │
│   │   ├── layout/               # Layout components
│   │   │   ├── AnnouncementBar.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── BrandSection.tsx
│   │   │   ├── CategorySection.tsx
│   │   │   ├── FlashSale.tsx
│   │   │   ├── Newsletter.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── ClientLayout.tsx
│   │   │   └── ThemeToggle.tsx
│   │   │
│   │   ├── banner/               # Banner components
│   │   │   ├── HeroBanner.tsx
│   │   │   └── PromotionBanner.tsx
│   │   │
│   │   ├── product/              # Product components
│   │   │   ├── ProductCard.tsx
│   │   │   └── ProductGrid.tsx
│   │   │
│   │   └── common/               # Shared utilities
│   │       └── FadeIn.tsx
│   │
│   ├── features/                 # Feature modules
│   │   ├── auth/
│   │   ├── cart/
│   │   ├── wishlist/
│   │   └── product/
│   │
│   ├── services/                 # API services layer
│   │   ├── api.ts               # Axios instance, interceptors
│   │   └── products.ts          # Product API service
│   │
│   ├── store/                   # Zustand state management
│   │   ├── cart.ts              # Cart store (persisted)
│   │   └── wishlist.ts          # Wishlist store (persisted)
│   │
│   ├── hooks/                   # Custom React hooks
│   │   └── useProducts.ts       # TanStack Query hooks
│   │
│   ├── types/                   # TypeScript type definitions
│   │   └── index.ts             # Product, Category, Brand, etc.
│   │
│   ├── constants/               # Static data
│   │   └── index.ts             # Announcements, brands, categories
│   │
│   ├── data/                    # Mock data
│   │   └── products.ts          # 8 mock products
│   │
│   ├── utils/                   # Utility functions
│   │   └── index.ts             # formatPrice, cn, etc.
│   │
│   ├── lib/                     # Third-party utilities
│   │   └── utils.ts             # cn() utility
│   │
│   └── config/                  # Configuration
│       ├── site.ts              # Site metadata
│       ├── api.ts               # API config
│       └── app.ts               # App settings
│
├── public/                      # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
└── README.md
```

---

## Tính năng đã xây dựng

### Trang chủ (Homepage)
- [x] **AnnouncementBar** - Thanh thông báo với marquee chạy vô hạn
- [x] **Header** - Logo, search, wishlist, cart, user menu
- [x] **HeroBanner** - Slider với autoplay, fade/slide animation
- [x] **BrandSection** - Logo 12 thương hiệu nổi tiếng
- [x] **ProductGrid** - Grid sản phẩm nổi bật (4/2/1 columns responsive)
- [x] **FlashSale** - Đếm ngược thời gian, progress bar, 4 sản phẩm
- [x] **CategorySection** - 10 danh mục với icon
- [x] **PromotionBanner** - 4 banner khuyến mãi
- [x] **Newsletter** - Form đăng ký nhận tin
- [x] **Footer** - Liên kết, liên hệ, mạng xã hội

### Kiến trúc & Chất lượng Code
- [x] **TypeScript Strict Mode** - Không có `any`
- [x] **Clean Architecture** - UI / Service / State layer tách biệt
- [x] **Mock API Service** - Sẵn sàng thay thế bằng API thật
- [x] **Zustand Store** - Cart & Wishlist với persist
- [x] **TanStack Query** - Cache, loading, error states
- [x] **Framer Motion** - Fade, slide, scale, hover animations
- [x] **Responsive Design** - Mobile First (320px → 1920px)
- [x] **Dark Mode** - CSS variable-based theming
- [x] **SEO** - Metadata, Open Graph, Twitter Card
- [x] **Accessibility** - ARIA labels, keyboard navigation

---

## Cài đặt & Chạy (Monorepo)

```bash
# Clone
git clone <repo-url>
cd techshop

# Cài dependencies cho cả monorepo (workspaces)
npm install

# Generate Prisma client
npm run db:generate

# Chạy song song FE + BE
npm run dev              # cả 2

# Hoặc chạy riêng từng app
npm run dev:api          # backend  → http://localhost:4000
npm run dev:web          # frontend → http://localhost:3000

# Build production
npm run build
```

---

## Kết nối Frontend ↔ Backend

FE gọi BE qua axios client tại `apps/web/src/lib/api-client.ts`:

```typescript
// Base URL lấy từ NEXT_PUBLIC_API_URL trong .env
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
```

### Cấu hình trong `.env` (root):

```env
# Frontend gọi về đâu
NEXT_PUBLIC_API_URL=http://localhost:4000/api

# Backend chấp nhận request từ domain nào
CORS_ORIGINS="http://localhost:3000"
```

### Auth flow:

1. FE login → POST `/api/auth/login` → BE set cookie `ts_access` + `ts_refresh` (HttpOnly)
2. FE gọi API kèm `withCredentials: true` (axios tự gửi cookie)
3. Khi access token hết hạn (401), FE tự gọi `/api/auth/refresh` → rotate
4. Logout: POST `/api/auth/logout` → BE revoke refresh token + clear cookies

### API Endpoints được hỗ trợ:
- `GET /products` - Danh sách sản phẩm
- `GET /products/:slug` - Chi tiết sản phẩm
- `GET /products/featured` - Sản phẩm nổi bật
- `GET /flash-sale` - Sản phẩm flash sale
- `GET /categories` - Danh mục
- `GET /brands` - Thương hiệu

---

## Deployment

### Vercel (Khuyến nghị)
```bash
npm install -g vercel
vercel
```

### Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### VPS
```bash
# Build
npm run build

# Run
npm run start
```

---

## Các bước phát triển tiếp theo

1. ~~**Authentication**~~ — ✅ Custom JWT (bcrypt + jsonwebtoken) + refresh token rotation
2. ~~**Backend API**~~ — ✅ Prisma + MySQL + Route Handlers chuẩn REST
3. **Cart Page** - Trang giỏ hàng chi tiết
4. **Wishlist Page** - Trang danh sách yêu thích
5. **Product Detail Page** - Trang chi tiết sản phẩm
6. **Category Page** - Trang danh mục sản phẩm
7. **Search Page** - Trang tìm kiếm
8. **Checkout** - Thanh toán, coupon
9. **Dashboard** - Quản trị admin
10. **AI Chatbot** - Hỗ trợ khách hàng
11. **CMS** - Quản lý nội dung

---

## Backend API

### Setup MySQL (local dev)

```bash
# 1. Tạo database MySQL trống tên "techshop"
mysql -uroot -p -e "CREATE DATABASE techshop;"

# 2. Cấu hình .env ở root monorepo (đã có sẵn template)
DATABASE_URL="mysql://root:yourpass@localhost:3306/techshop"

# 3. Generate Prisma client + chạy migration
npm run db:generate
npm run db:migrate        # dev: tạo + apply migration
# hoặc
npm run db:push           # sync schema không tạo migration file

# 4. Seed data từ mock catalog (~50 sản phẩm + brands + categories)
npm run db:seed

# 5. Chạy backend (port 4000)
npm run dev:api

# 6. (Tuỳ chọn) Mở Prisma Studio để xem data
npm run db:studio
```

### Endpoints

| Method | Endpoint | Auth | Mô tả |
|--------|----------|------|-------|
| GET | `/health` | Public | Health check |
| GET | `/api` | Public | Service info + endpoint list |
| POST | `/api/auth/register` | Public | Đăng ký |
| POST | `/api/auth/login` | Public | Đăng nhập |
| POST | `/api/auth/refresh` | Cookie | Refresh access token |
| POST | `/api/auth/logout` | Cookie | Đăng xuất |
| GET | `/api/auth/me` | Required | Lấy user hiện tại |
| GET | `/api/products` | Public | List + filter + search + paginate |
| GET | `/api/products/by-slug/:slug` | Public | Chi tiết theo slug |
| GET | `/api/products/:id` | Public | Chi tiết theo id |
| POST | `/api/products` | ADMIN/STAFF | Tạo sản phẩm |
| PUT | `/api/products/:id` | ADMIN/STAFF | Cập nhật |
| DELETE | `/api/products/:id` | ADMIN/STAFF | Xoá |

### Query params `GET /api/products`

| Param | Type | Default | Mô tả |
|-------|------|---------|-------|
| `page` | int | 1 | Trang |
| `limit` | int | 12 | Số sp/trang (max 100) |
| `category` | string | — | Filter theo slug category |
| `brand` | string | — | Filter theo slug brand |
| `search` | string | — | Search theo tên/slug |
| `sort` | enum | `createdAt_desc` | `price_asc`, `price_desc`, `rating_desc`, `discount_desc` |
| `inStock` | bool | — | Chỉ lấy sp còn hàng |
| `isFeatured` | bool | — | Sp nổi bật |
| `isFlashSale` | bool | — | Sp flash sale |
| `minPrice` | int | — | Giá tối thiểu (VND) |
| `maxPrice` | int | — | Giá tối đa (VND) |

### Response envelope

```json
{
  "success": true,
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 12,
    "total": 50,
    "totalPages": 5,
    "hasNext": true,
    "hasPrev": false
  }
}
```

### Error response

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Product not found"
  }
}
```

Status codes chuẩn: 200 OK · 201 Created · 204 No Content · 400 Bad Request · 401 Unauthorized · 403 Forbidden · 404 Not Found · 409 Conflict · 422 Validation · 500 Internal.

### Curl examples

```bash
# List sản phẩm apple trong laptop, sort theo giá tăng
curl "http://localhost:4000/api/products?category=laptop&brand=apple&sort=price_asc"

# Search "iphone" trong khoảng 20-30tr
curl "http://localhost:4000/api/products?search=iphone&minPrice=20000000&maxPrice=30000000"

# Login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@techshop.vn","password":"Admin@123"}' \
  -c cookies.txt

# Tạo sản phẩm (cần cookie từ login)
curl -X POST http://localhost:4000/api/products \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{ "slug": "iphone-99", "name": "iPhone 99", "brandSlug": "apple", "categorySlug": "dien-thoai", "price": 99999000, "images": [{"url":"https://..."}] }'
```

### Admin mặc định sau khi seed

- Email: `admin@techshop.vn`
- Password: `Admin@123`

(Cấu hình production: đổi password ngay sau lần login đầu + rotate JWT secrets trong `.env`.)

---

## Deploy lên VPS

Hướng dẫn cho **VPS Windows Server + MySQL Community + Git**. Mọi bước đã được script hoá vào `scripts/deploy.sh` (Git Bash) và `scripts/deploy.ps1` (PowerShell).

### PHẦN 1 — Local (máy Mac): push code lên GitHub

```bash
# Lần đầu: tạo repo trắng trên https://github.com/new
# Sau đó:

cd /Users/nguyenquanghieu/Projects/TechShop
git init
git add .
git commit -m "feat: initial commit"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main

# Lần sau, chỉ cần:
git add . && git commit -m "..." && git push
```

### PHẦN 2 — VPS (Windows Server): cài đặt môi trường

Đăng nhập VPS qua Remote Desktop, mở **PowerShell as Administrator**, chạy:

```powershell
# 1. Cài Node.js 20 LTS — tải từ https://nodejs.org
# 2. Cài Git — tải từ https://git-scm.com/download/win
# 3. Cài MySQL Community Server — tải MSI từ https://dev.mysql.com/downloads/installer
#    Nhớ set password cho user 'root' trong lúc cài

# Verify
node -v          # v20.x
git --version    # 2.x
mysql --version  # 8.x
```

Mở port firewall cho cả FE và BE:

```powershell
New-NetFirewallRule -DisplayName "TechShop Web 3000" -Direction Inbound -LocalPort 3000 -Protocol TCP -Action Allow
New-NetFirewallRule -DisplayName "TechShop API 4000" -Direction Inbound -LocalPort 4000 -Protocol TCP -Action Allow
New-NetFirewallRule -DisplayName "TechShop HTTP 80"   -Direction Inbound -LocalPort 80   -Protocol TCP -Action Allow
New-NetFirewallRule -DisplayName "TechShop HTTPS 443" -Direction Inbound -LocalPort 443  -Protocol TCP -Action Allow
```

### PHẦN 3 — Pull code + chạy deploy

```powershell
cd C:\
mkdir apps
cd apps

# Lần đầu: clone
git clone https://github.com/<username>/<repo>.git techshop
cd techshop

# Tạo file .env từ template
copy .env.production.example .env
notepad .env
#  SỬA 5 dòng:
#   DATABASE_URL=mysql://root:YOUR_PASS@127.0.0.1:3306/techshop
#   JWT_ACCESS_SECRET=<random 48 bytes hex>
#   JWT_REFRESH_SECRET=<another random 48 bytes>
#   CORS_ORIGINS=https://yourdomain.com
#   NEXT_PUBLIC_API_URL=https://yourdomain.com/api

# Chạy script deploy
.\scripts\deploy.ps1
```

Hoặc nếu dùng Git Bash: `bash scripts/deploy.sh` (xem comment trong file để biết cách set biến môi trường).

Script sẽ tự động:
1. Pull code mới nhất
2. `npm install` cho monorepo
3. Validate `.env`
4. `prisma generate` + `prisma migrate deploy`
5. Seed data (lần đầu)
6. Build cả API (Express) + Web (Next.js)
7. Khởi động 2 process PM2: `techshop-api` (port 4000) + `techshop-web` (port 3000)

### Kiến trúc production

```
User → Nginx :80/:443
        ├─ /api/*  → proxy_pass http://127.0.0.1:4000   (Express API)
        └─ /*      → proxy_pass http://127.0.0.1:3000   (Next.js)
```

### PHẦN 4 — Nginx reverse proxy + HTTPS (tuỳ chọn)

Để người dùng truy cập qua domain/HTTPS thay vì `http://IP:3000`:

```powershell
# Cài Nginx cho Windows — tải từ http://nginx.org/en/download.html
# Sau khi cài, sửa file C:\nginx\conf\nginx.conf, thêm server block:
```

```nginx
server {
    listen       80;
    server_name  yourdomain.com www.yourdomain.com;

    # API → Express backend (port 4000)
    location /api/ {
        proxy_pass         http://127.0.0.1:4000;
        proxy_http_version 1.1;
        proxy_set_header   Host              $host;
        proxy_set_header   X-Real-IP         $remote_addr;
        proxy_set_header   X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header   X-Forwarded-Proto $scheme;
    }

    # Everything else → Next.js (port 3000)
    location / {
        proxy_pass         http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header   Host              $host;
        proxy_set_header   X-Real-IP         $remote_addr;
        proxy_set_header   X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header   X-Forwarded-Proto $scheme;
    }
}
```

Restart Nginx, sau đó dùng **win-acme** hoặc **Certify The Web** để cấp Let's Encrypt HTTPS:
```powershell
# Ví dụ với win-acme (https://win-acme.acme-dns.com/)
wacs.exe --target manual --host yourdomain.com --certstore My --installation nginx
```

Cập nhật `NEXT_PUBLIC_API_URL` trong `.env` thành `https://yourdomain.com/api` rồi `pm2 restart techshop`.

### Cập nhật code lần sau

Mỗi khi có commit mới trên local:
```bash
git push
```

Trên VPS:
```powershell
cd C:\apps\techshop
.\scripts\deploy.ps1
```

### Troubleshoot thường gặp

| Triệu chứng | Cách sửa |
|-------------|----------|
| `Cannot connect to MySQL` | `mysql -uroot -p` rồi `SHOW DATABASES;` — chắc chắn DB tồn tại và user/pass đúng |
| `EADDRINUSE :::3000` | `pm2 delete techshop` rồi `pm2 start ecosystem.config.cjs` |
| Site không truy cập được | Mở firewall port 80/3000; check `pm2 logs` |
| 502 Bad Gateway (Nginx) | PM2 chưa chạy hoặc app crash — `pm2 status` + `pm2 logs techshop` |
| JWT_SECRET lỗi lúc build | Mở `.env`, sửa 2 secret thành random ≥32 chars, `pm2 restart techshop` |

---

## License

MIT License © 2024 Nguyễn Quang Hiệu