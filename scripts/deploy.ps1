# ────────────────────────────────────────────────────────────
#  TechShop Monorepo — Deploy script (PowerShell, Windows Server)
#
#  Chạy trên VPS với quyền Administrator:
#    cd C:\apps\techshop
#    .\scripts\deploy.ps1
# ────────────────────────────────────────────────────────────

#Requires -RunAsAdministrator

$ErrorActionPreference = "Stop"

$AppDir    = if ($env:APP_DIR) { $env:APP_DIR } else { "C:\apps\techshop" }
$GitBranch = if ($env:GIT_BRANCH) { $env:GIT_BRANCH } else { "main" }
$DbName    = if ($env:DB_NAME) { $env:DB_NAME } else { "techshop" }
$DbUser    = if ($env:DB_USER) { $env:DB_USER } else { "root" }
$DbPass    = if ($env:DB_PASS) { $env:DB_PASS } else { "" }
$ApiPort   = if ($env:API_PORT) { [int]$env:API_PORT } else { 4000 }
$WebPort   = if ($env:WEB_PORT) { [int]$env:WEB_PORT } else { 3000 }

function Log($m)  { Write-Host "[$(Get-Date -Format 'HH:mm:ss')] $m" -ForegroundColor Cyan }
function Ok($m)   { Write-Host "[OK] $m" -ForegroundColor Green }
function Warn($m) { Write-Host "[!] $m" -ForegroundColor Yellow }
function Err($m)  { Write-Host "[X] $m" -ForegroundColor Red; exit 1 }

# ── Step 0 ──
Log "Step 0 — Kiểm tra môi trường"
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { Err "Chưa cài Node.js" }
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { Err "Chưa cài Git" }
Ok "Node $((node -v).Trim()) | Git $((git --version).Split(' ')[2])"

# ── Step 1 ──
Log "Step 1 — Pull code"
Set-Location $AppDir
git fetch origin
git reset --hard "origin/$GitBranch"
Ok "Code sync — commit $(git rev-parse --short HEAD)"

# ── Step 2 ──
Log "Step 2 — npm install (monorepo)"
npm install | Out-Null
Ok "Dependencies installed"

# ── Step 3 ──
Log "Step 3 — Validate .env"
if (-not (Test-Path ".env")) {
  if (Test-Path ".env.production.example") {
    Copy-Item ".env.production.example" ".env"
    Warn "Đã tạo .env — SỬA NGAY trước khi tiếp tục!"
    Warn "Đặc biệt: DATABASE_URL, JWT secrets, CORS_ORIGINS, NEXT_PUBLIC_API_URL"
    exit 1
  } else {
    Err "Không có .env hoặc .env.production.example"
  }
}
Ok ".env OK"

# ── Step 4 ──
Log "Step 4 — Prisma generate + migrate"
npx prisma generate | Out-Null
if ($DbPass) {
  $env:Path = "C:\Program Files\MySQL\MySQL Server 8.0\bin;$env:Path"  # adjust
  mysql -u"$DbUser" -p"$DbPass" -e "CREATE DATABASE IF NOT EXISTS ``$DbName`` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>$null
}
npx prisma migrate deploy | Out-Null
Ok "Migrations applied"

# ── Step 5 ──
Log "Step 5 — Seed (chỉ lần đầu)"
$seedFlag = Join-Path $AppDir ".seeded"
if (Test-Path $seedFlag) {
  Ok "Đã seed — bỏ qua"
} else {
  $ans = Read-Host "Seed dữ liệu mẫu? [y/N]"
  if ($ans -eq "y") {
    npm run db:seed
    New-Item -ItemType File -Path $seedFlag -Force | Out-Null
    Ok "Seed xong"
  }
}

# ── Step 6 ──
Log "Step 6 — Build API + Web"
npm run build | Out-Null
Ok "Build done"

# ── Step 7 ──
Log "Step 7 — PM2"
if (-not (Get-Command pm2 -ErrorAction SilentlyContinue)) {
  Log "Install PM2..."
  npm install -g pm2
}

New-Item -ItemType Directory -Path ".pm2" -Force | Out-Null

if (-not (Test-Path "ecosystem.config.cjs")) {
@"
module.exports = {
  apps: [
    {
      name: "techshop-api",
      script: "apps/api/dist/index.js",
      cwd: "$AppDir",
      env: { NODE_ENV: "production", PORT: $ApiPort },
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
      args: "start apps/web -p $WebPort",
      cwd: "$AppDir",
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
"@ | Set-Content -Path "ecosystem.config.cjs" -Encoding UTF8
}

New-Item -ItemType Directory -Path ".pm2/logs" -Force | Out-Null
pm2 delete techshop-api 2>$null | Out-Null
pm2 delete techshop-web 2>$null | Out-Null
pm2 start ecosystem.config.cjs
pm2 save
Ok "PM2 started — API:$ApiPort  Web:$WebPort"

# ── Step 8 ──
Log "Step 8 — Health check"
Start-Sleep -Seconds 5
try {
  $apiHealth = Invoke-RestMethod "http://127.0.0.1:$ApiPort/health"
  Ok "API: $($apiHealth.status) — $($apiHealth.service)"
  Invoke-RestMethod "http://127.0.0.1:$ApiPort/api" | ConvertTo-Json -Depth 3 | Select-Object -First 12
} catch {
  Warn "API health check failed: $_"
}

try {
  $webCode = (Invoke-WebRequest "http://127.0.0.1:$WebPort/" -UseBasicParsing).StatusCode
  Ok "Web: HTTP $webCode"
} catch {
  Warn "Web check failed: $_"
}

Write-Host ""
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Green
Write-Host "  Deploy hoàn tất!"                                           -ForegroundColor Green
Write-Host "  • API:  http://localhost:$ApiPort/api"                      -ForegroundColor Green
Write-Host "  • Web:  http://localhost:$WebPort"                          -ForegroundColor Green
Write-Host "  • Logs: pm2 logs techshop-api / techshop-web"              -ForegroundColor Green
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Green