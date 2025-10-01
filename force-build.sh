chmod +x force-build.sh ./force-build.sh
#!/bin/bash
set -e

echo "==============================="
echo "⚡ Force Build Backend (NestJS)"
echo "==============================="
echo "📂 Proyecto en: $(pwd)"

REPORT="force-build-report.log"
rm -f $REPORT

echo "🔍 Node $(node -v)" | tee -a $REPORT
echo "🔍 NPM $(npm -v)" | tee -a $REPORT
echo "🔍 TSC $(npx tsc -v)" | tee -a $REPORT

echo -e "\n===============================" | tee -a $REPORT
echo "📄 Mostrando tsconfig.build.json" | tee -a $REPORT
echo "===============================" | tee -a $REPORT
cat tsconfig.build.json | tee -a $REPORT

echo -e "\n===============================" | tee -a $REPORT
echo "📄 Mostrando nest-cli.json" | tee -a $REPORT
echo "===============================" | tee -a $REPORT
cat nest-cli.json | tee -a $REPORT

echo -e "\n🧹 Borrando dist anterior..." | tee -a $REPORT
rm -rf dist

echo -e "\n⚙️ Ejecutando compilación forzada con TSC..." | tee -a $REPORT
npx tsc -p tsconfig.build.json --listFiles --traceResolution 2>&1 | tee -a $REPORT

echo -e "\n===============================" | tee -a $REPORT
if [ -d "dist" ]; then
  echo "✅ Se generó la carpeta dist" | tee -a $REPORT
  tree dist | tee -a $REPORT
  if [ -f "dist/src/main.js" ]; then
    echo "🎉 main.js encontrado en dist/src/main.js" | tee -a $REPORT
  elif [ -f "dist/main.js" ]; then
    echo "🎉 main.js encontrado en dist/main.js" | tee -a $REPORT
  else
    echo "❌ No se encontró main.js dentro de dist" | tee -a $REPORT
  fi
else
  echo "❌ No se generó carpeta dist" | tee -a $REPORT
fi

echo -e "\n===============================" | tee -a $REPORT
echo "📋 Reporte guardado en $REPORT"
echo "==============================="
