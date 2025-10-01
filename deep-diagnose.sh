#!/bin/bash
set -e

echo "==============================="
echo "🔍 Diagnóstico profundo Backend"
echo "==============================="

echo ""
echo "📦 Node / NPM / NVM"
which node
node -v
npm -v
npx tsc -v

echo ""
echo "📂 Archivos clave"
ls -1 | grep tsconfig || true
ls -1 | grep nest-cli || true
ls -1 package.json || true

echo ""
echo "📑 tsconfig.build.json"
cat tsconfig.build.json

echo ""
echo "📑 nest-cli.json"
cat nest-cli.json

echo ""
echo "📑 package.json (scripts)"
cat package.json | grep build -A2

echo ""
echo "📂 Archivos fuente detectados en src/"
find src -type f -name "*.ts"

echo ""
echo "🧹 Limpiando dist..."
rm -rf dist dist-test || true

echo ""
echo "⚙️ Compilando con TSC (modo verbose)"
npx tsc -p tsconfig.build.json --listFiles --traceResolution > compile.log 2>&1 || true
echo "➡️ Log detallado guardado en compile.log"

echo ""
echo "📂 Dist después de compilar"
ls -R dist || echo "❌ dist no generado"

echo ""
echo "📄 Primeras líneas del compile.log"
head -n 50 compile.log

echo ""
echo "==============================="
echo "📋 Diagnóstico finalizado"
echo "==============================="
