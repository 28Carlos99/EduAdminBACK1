#!/bin/bash
set -e

REPORT="diagnose-cursos-report.log"
> "$REPORT"

echo "===============================" | tee -a $REPORT
echo "🔍 Diagnóstico Módulo CURSOS" | tee -a $REPORT
echo "===============================" | tee -a $REPORT
echo "📂 Proyecto en: $(pwd)" | tee -a $REPORT

# Archivos esperados
FILES=(
  "src/entities/curso.entity.ts"
  "src/entities/profesor.entity.ts"
  "src/cursos/cursos.module.ts"
  "src/cursos/cursos.service.ts"
  "src/cursos/cursos.controller.ts"
  "src/cursos/dto/create-curso.dto.ts"
  "src/cursos/dto/update-curso.dto.ts"
)

for FILE in "${FILES[@]}"; do
  echo "-------------------------------" | tee -a $REPORT
  if [[ -f "$FILE" ]]; then
    echo "✅ Encontrado: $FILE" | tee -a $REPORT
    echo "📄 Contenido:" | tee -a $REPORT
    echo "-----------------------------------" >> $REPORT
    cat "$FILE" >> $REPORT
    echo -e "\n" >> $REPORT
  else
    echo "❌ FALTA: $FILE" | tee -a $REPORT
  fi
done

echo "===============================" | tee -a $REPORT
echo "📋 Diagnóstico finalizado. Revisa: $REPORT" | tee -a $REPORT
echo "===============================" | tee -a $REPORT
