#!/bin/bash
set -e

REPORT="fix-backend-report.log"

echo "===============================" | tee $REPORT
echo "🛠️  Fix Backend (NestJS)" | tee -a $REPORT
echo "===============================" | tee -a $REPORT
echo "📂 Proyecto en: $(pwd)" | tee -a $REPORT

# --- 1. Backup ---
echo "📦 Creando backup de configs..." | tee -a $REPORT
cp package.json package.json.bak
cp nest-cli.json nest-cli.json.bak

# --- 2. Reescribir archivos corregidos ---
cat > nest-cli.json <<'EOF'
{
  "$schema": "https://json.schemastore.org/nest-cli",
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "deleteOutDir": true
  },
  "entryFile": "main"
}
EOF

cat > package.json <<'EOF'
{
  "name": "backend",
  "version": "0.0.1",
  "private": true,
  "scripts": {
    "build": "nest build",
    "start": "nest start",
    "start:dev": "nest start --watch",
    "start:prod": "node dist/main.js",
    "start:ts": "ts-node src/main.ts",
    "lint": "eslint \"{src,apps,libs,test}/**/*.ts\" --fix",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:cov": "jest --coverage",
    "test:debug": "node --inspect-brk -r tsconfig-paths/register -r ts-node/register node_modules/.bin/jest --runInBand",
    "test:e2e": "jest --config ./test/jest-e2e.json"
  },
  "dependencies": {
    "@nestjs/common": "^10.0.0",
    "@nestjs/core": "^10.0.0",
    "@nestjs/mapped-types": "^2.1.0",
    "@nestjs/platform-express": "^10.0.0",
    "@nestjs/typeorm": "^11.0.0",
    "class-transformer": "^0.5.1",
    "class-validator": "^0.14.2",
    "pg": "^8.16.3",
    "reflect-metadata": "^0.2.0",
    "rxjs": "^7.8.1",
    "typeorm": "^0.3.27"
  },
  "devDependencies": {
    "@nestjs/cli": "^10.0.0",
    "@nestjs/schematics": "^10.0.0",
    "@nestjs/testing": "^10.0.0",
    "@types/express": "^5.0.0",
    "@types/jest": "^29.5.2",
    "@types/node": "^20.19.17",
    "@types/supertest": "^6.0.0",
    "@typescript-eslint/eslint-plugin": "^8.0.0",
    "@typescript-eslint/parser": "^8.0.0",
    "eslint": "^8.0.0",
    "eslint-config-prettier": "^9.0.0",
    "eslint-plugin-prettier": "^5.0.0",
    "jest": "^29.5.0",
    "prettier": "^3.0.0",
    "source-map-support": "^0.5.21",
    "supertest": "^7.0.0",
    "ts-jest": "^29.1.0",
    "ts-loader": "^9.4.3",
    "ts-node": "^10.9.1",
    "tsconfig-paths": "^4.2.0",
    "typescript": "^5.9.2"
  }
}
EOF

echo "✅ Archivos corregidos aplicados" | tee -a $REPORT

# --- 3. Limpiar build previo ---
echo "🧹 Limpiando dist..." | tee -a $REPORT
rm -rf dist

# --- 4. Ejecutar build ---
echo "⚙️ Ejecutando build..." | tee -a $REPORT
npm run build | tee -a $REPORT

# --- 5. Verificar dist ---
if [ -d "dist" ]; then
  echo "✅ Carpeta dist generada" | tee -a $REPORT
  echo "📂 Estructura de dist/:" | tee -a $REPORT
  tree -L 3 dist | tee -a $REPORT
else
  echo "❌ No se generó carpeta dist" | tee -a $REPORT
fi

echo "===============================" | tee -a $REPORT
echo "📋 Reporte guardado en $REPORT" | tee -a $REPORT
echo "===============================" | tee -a $REPORT
