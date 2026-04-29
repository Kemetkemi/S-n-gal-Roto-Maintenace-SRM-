#!/bin/bash

# Script de déploiement SRM - Sénégal Roto-Maintenance

set -e # Arrête le script en cas d'erreur

echo "----------------------------------------------------"
echo "🚀 SRM Deployment Pipeline"
echo "----------------------------------------------------"

# 1. Vérification de l'environnement
echo "🔍 Vérification de l'environnement..."
if ! [ -x "$(command -v npm)" ]; then
  echo '❌ Erreur: npm n est pas installé.' >&2
  exit 1
fi

# 2. Nettoyage et Installation
echo "📦 Installation des dépendances..."
npm install

# 3. Compilation Production
echo "🏗️  Compilation du projet (Vite)..."
npm run build

# 4. Vérification Firebase CLI
if ! [ -x "$(command -v firebase)" ]; then
  echo "⚠️  Firebase CLI n'est pas détecté globalement. Tentative via npx..."
  DEPLOY_CMD="npx firebase"
else
  DEPLOY_CMD="firebase"
fi

# 5. Déploiement
echo "☁️  Déploiement sur Firebase Hosting & Firestore..."
$DEPLOY_CMD deploy --only hosting,firestore

echo "----------------------------------------------------"
echo "✅ SRM est en ligne !"
echo "----------------------------------------------------"
