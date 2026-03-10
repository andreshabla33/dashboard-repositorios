# =============================================
# Script: Push urpe-ai-lab → dashboard-repositorios
# =============================================

Set-Location "C:\Users\Usuario\.codeium\windsurf\proyectos\urpe-ai-lab"

Write-Host "📁 Inicializando Git..." -ForegroundColor Cyan
git init

Write-Host "🔗 Apuntando al repositorio remoto..." -ForegroundColor Cyan
# Elimina el remote si ya existe
git remote remove origin 2>$null
git remote add origin https://github.com/andreshabla33/dashboard-repositorios.git

Write-Host "📦 Preparando archivos..." -ForegroundColor Cyan
# Asegura que node_modules y .next NO se suben
if (-not (Test-Path ".gitignore")) {
    "node_modules`n.next`n.env.local`n.env`n*.log" | Out-File -Encoding utf8 .gitignore
}

git add -A

Write-Host "💬 Creando commit..." -ForegroundColor Cyan
git commit -m "feat: Urpe AI Lab Dashboard 2026 — Glassmorphism 2.0, Bento Grid, GitHub API live data"

Write-Host "🚀 Forzando push a main (borra el contenido anterior del repo)..." -ForegroundColor Yellow
git push --force origin HEAD:main

Write-Host "✅ ¡Listo! Proyecto subido a https://github.com/andreshabla33/dashboard-repositorios" -ForegroundColor Green
