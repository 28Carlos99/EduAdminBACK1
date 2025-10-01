#!/bin/bash
set -e

echo "==============================="
echo "📦 1. Compilando BACKEND (NestJS)"
echo "==============================="

cd backend
npm install --legacy-peer-deps
npm run build

echo "✅ Backend compilado!"
echo "🔄 Reiniciando servicio backend..."
sudo systemctl restart educadmin-backend
sudo systemctl status educadmin-backend -n 5 --no-pager

cd ..

echo "==============================="
echo "📦 2. Compilando FRONTEND (Vite + React)"
echo "==============================="

cd frontend
npm install --legacy-peer-deps
npm run build

echo "✅ Frontend compilado!"
echo "🔄 Reiniciando servicio frontend..."
sudo systemctl restart educadmin-frontend
sudo systemctl status educadmin-frontend -n 5 --no-pager

cd ..

echo "==============================="
echo "🎉 Deploy finalizado con éxito!"
echo "==============================="
