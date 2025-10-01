#!/bin/bash
set -e

echo "==============================="
echo "🔍 Diagnóstico Backend (NestJS)"
echo "==============================="

PROJECT_DIR=$(pwd)

echo "📂 Proyecto en: $PROJECT_DIR"

# 1. Revisar tsconfig.build.json
if [ -f tsconfig.build.json ]; then
  echo "✅ tsconfig.build.json encontrado"
  grep -E '"outDir"|"rootDir"' tsconfig.build.json || echo "⚠️ No encontré outDir/rootDir en tsconfig.build.json"
else
  echo "❌ tsconfig.build.json NO existe"
fi

# 2. Revisar nest-cli.json
if [ -f nest-cli.json ]; then
  echo "✅ nest-cli.json encontrado"
  grep '"sourceRoot"' nest-cli.json || echo "⚠️ No encontré sourceRoot en nest-cli.json"
else
  echo "❌ nest-cli.json NO existe"
fi

# 3. Limpiar dist
echo "🧹 Borrando dist viejo..."
rm -rf dist dist-test

# 4. Compilar
echo "⚙️ Ejecutando: npm run build"
if npm run build; then
  echo "✅ Build ejecutado correctamente"
else
  echo "❌ Error en build"
fi

# 5. Revisar dist
if [ -d dist ]; then
  echo "✅ Carpeta dist generada"
  ls -R dist | head -20
else
  echo "❌ Carpeta dist NO generada"
fi

# 6. Buscar main.js
MAIN=$(find dist -name "main.js" | head -n 1)
if [ -n "$MAIN" ]; then
  echo "✅ main.js encontrado en: $MAIN"
else
  echo "❌ No se encontró main.js en dist/"
fi

echo "==============================="
echo "📋 Diagnóstico finalizado"
echo "==============================="
