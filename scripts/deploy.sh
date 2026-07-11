#!/usr/bin/env bash
# ────────────────────────────────────────────────────────────
#  TechShop Monorepo — Deploy script (Bash, dùng trên Git Bash / Linux)
#
#  Chạy trên VPS (sau khi git pull):
#    cd /c/apps/techshop
#    bash scripts/deploy.sh
#
#  Idempotent — chạy nhiều lần OK.
# ────────────────────────────────────────────────────────────

set -euo pipefail

# Cấu hình
APP_DIR="${APP_DIR:-/c/apps/techshop}"
GIT_BRANCH="${GIT_BRANCH:-main}"
DB_NAME="${DB_NAME:-techshop}"
DB_USER="${DB_USER:-root}"
DB_PASS="${DB_PASS:-}"
API_PORT="${API_PORT:-4000}"
WEB_PORT="${WEB_PORT:-3000}"

RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; BLUE='\033[0;34m'; NC='\033[0m'
log()  { echo -e "${BLUE}[$(date +'%H:%M:%S')]${NC} $1"; }
ok()   { echo -e "${GREEN}[✓]${NC} $1"; }
warn() { echo -e "${YELLOW}[!]${NC} $1"; }
err()  { echo -e "${RED}[✗]${NC} $1"; exit 1; }

# ────────────────────────────────────────────────────────────
#  Step 0 — môi trường
# ────────────────────────────────────────────────────────────
log "Step 0 — Kiểm tra môi trường"
command -v node >/dev/null   || err "Chưa cài Node.js"
command -v git  >/dev/null   || err "Chưa cài Git"
command -v mysql >/dev/null  || warn "Không thấy mysql trong PATH"
command -v pm2   >/dev/null  || warn "PM2 chưa cài — sẽ tự cài"
ok "Node $(node -v) | Git $(git --version | awk '{print $3}')"

# ────────────────────────────────────────────────────────────
#  Step 1 — Pull code
# ────────────────────────────────────────────────────────────
log "Step 1 — Pull code"
cd "$APP_DIR"
git fetch origin
git reset --hard "origin/$GIT_BRANCH"
ok "Code sync — commit $(git rev-parse --short HEAD)"

# ────────────────────────────────────────────────────────────
#  Step 2 — Install deps (monorepo)
# ────────────────────────────────────────────────────────────
log "Step 2 — npm install (workspaces)"
npm install
ok "Dependencies installed"

# ────────────────────────────────────────────────────────────
#  Step 3 — Validate .env
# ────────────────────────────────────────────────────────────
log "Step 3 — Validate .env"
if [ ! -f .env ]; then
  cp .env.production.example .env
  warn "Đã tạo .env từ template — MỞ FILE .env VÀ SỬA NGAY!"
  warn "Đặc biệt: DATABASE_URL, JWT_ACCESS_SECRET, JWT_REFRESH_SECRET, CORS_ORIGINS, NEXT_PUBLIC_API_URL"
  exit 1
fi
ok ".env OK"

# ────────────────────────────────────────────────────────────
#  Step 4 — Prisma generate + migrate
# ────────────────────────────────────────────────────────────
log "Step 4 — Prisma"
npx prisma generate | tail -1
if [ -n "$DB_PASS" ]; then
  mysql -u"$DB_USER" -p"$DB_PASS" -e "CREATE DATABASE IF NOT EXISTS \`$DB_NAME\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>/dev/null || true
fi
npx prisma migrate deploy
ok "Migrations applied"

# ────────────────────────────────────────────────────────────
#  Step 5 — Seed
# ────────────────────────────────────────────────────────────
log "Step 5 — Seed (chỉ lần đầu)"
if [ -f .seeded ]; then
  ok "Đã seed — bỏ qua"
else
  read -rp "Seed dữ liệu mẫu? [y/N] " ans
  if [[ "${ans,,}" == "y" ]]; then
    npm run db:seed
    touch .seeded
    ok "Seed xong"
  fi
fi

# ────────────────────────────────────────────────────────────
#  Step 6 — Build BE + FE
# ────────────────────────────────────────────────────────────
log "Step 6 — Build API + Web"
npm run build
ok "Build done"

# ────────────────────────────────────────────────────────────
#  Step 7 — PM2
# ────────────────────────────────────────────────────────────
log "Step 7 — PM2"
if ! command -v pm2 >/dev/null 2>&1; then
  npm install -g pm2
fi

mkdir -p .pm2/logs

# Ecosystem
if [ ! -f ecosystem.config.cjs ]; then
cat > ecosystem.config.cjs <<EOF
module.exports = {
  apps: [
    {
      name: "techshop-api",
      script: "apps/api/dist/index.js",
      cwd: "$APP_DIR",
      env: { NODE_ENV: "production", PORT: "$API_PORT" },
      instances: 1,
      autorestart: true,
      max_memory_restart: "512M",
      out_file: "./.pm2/logs/api-out.log",
      error_file: "./.pm2/logs/api-error.log",
      time: true,
    },
    {
      name: "techshop-web",
      script: "node_modules/next/dist/bin/next",
      args: "start apps/web -p $WEB_PORT",
      cwd: "$APP_DIR",
      env: { NODE_ENV: "production" },
      instances: 1,
      autorestart: true,
      max_memory_restart: "512M",
      out_file: "./.pm2/logs/web-out.log",
      error_file: "./.pm2/logs/web-error.log",
      time: true,
    },
  ],
};
EOF
fi

pm2 delete techshop-api 2>/dev/null || true
pm2 delete techshop-web 2>/dev/null || true
pm2 start ecosystem.config.cjs
pm2 save
ok "PM2 started — API:$API_PORT  Web:$WEB_PORT"

# ────────────────────────────────────────────────────────────
#  Step 8 — Health check
# ────────────────────────────────────────────────────────────
log "Step 8 — Health check"
sleep 5
echo "API health:"
curl -sf "http://127.0.0.1:$API_PORT/health" | head -c 200; echo
echo
echo "Web (root):"
curl -sf -o /dev/null -w "HTTP %{http_code}\n" "http://127.0.0.1:$WEB_PORT/"
echo
echo "API products list:"
curl -sf "http://127.0.0.1:$API_PORT/api/products?limit=1" | head -c 200; echo

echo
echo -e "${GREEN}═══════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}  Deploy hoàn tất!${NC}"
echo -e "${GREEN}  • API:  http://localhost:$API_PORT/api  (logs: pm2 logs techshop-api)${NC}"
echo -e "${GREEN}  • Web:  http://localhost:$WEB_PORT       (logs: pm2 logs techshop-web)${NC}"
echo -e "${GREEN}  • Status: pm2 status${NC}"
echo -e "${GREEN}═══════════════════════════════════════════════════════════${NC}"