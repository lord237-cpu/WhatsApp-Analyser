# WhatsApp Analyser 📊

Une application web moderne pour analyser vos conversations WhatsApp et découvrir vos statistiques comme un "Spotify Wrapped" pour vos messages !

![WhatsApp Analyser](https://img.shields.io/badge/WhatsApp-Analyser-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)

## ✨ Fonctionnalités

### 📈 Statistiques complètes
- **Messages totaux** : Nombre de messages envoyés et reçus
- **Analyse textuelle** : Mots, caractères, longueur moyenne
- **Durée de conversation** : Période d'activité complète
- **Temps de réponse** : Analyse de la réactivité

### 🏆 Classements
- **Participants les plus actifs** : Qui écrit le plus ?
- **Heures d'activité** : Vos moments favoris
- **Jours les plus actifs** : Records de messages
- **Mots-clés favoris** : Votre vocabulaire analysé

### 📊 Visualisations interactives
- **Graphiques temporels** : Activité par heure, jour, mois
- **Nuage de mots** : Visualisation de votre vocabulaire
- **Graphiques en barres et camemberts** : Répartition claire
- **Analyse des tendances** : Évolution dans le temps

### 📦 **NOUVEAU** Support des fichiers ZIP
- **Extraction automatique** : Support des exports avec médias
- **Comptage des médias** : Images, vidéos, audios, documents
- **Validation intelligente** : Vérification du contenu
- **Interface améliorée** : Informations détaillées sur l'archive

### 🎨 **NOUVEAU** Thèmes personnalisables
- **6 thèmes disponibles** : Clair, Sombre, Bleu, Violet, Orange, Vert
- **Mode sombre** : Détection automatique des préférences système
- **Sauvegarde automatique** : Vos préférences sont mémorisées
- **Animations fluides** : Transitions en douceur

### 🔒 Confidentialité garantie
- **100% local** : Aucune donnée envoyée sur internet
- **Traitement dans le navigateur** : Vos conversations restent privées
- **Pas de stockage** : Rien n'est sauvegardé sur nos serveurs

## 🚀 Comment utiliser

### 1. Exporter votre conversation WhatsApp

1. **Ouvrez WhatsApp** sur votre téléphone
2. **Sélectionnez la conversation** à analyser
3. **Appuyez sur le nom** du contact ou groupe
4. **Choisissez "Plus"** → **"Exporter la discussion"**
5. **Sélectionnez "Sans les médias"** (recommandé)
6. **Envoyez-vous le fichier** par email

### 2. Importer dans l'application

1. **Glissez-déposez** votre fichier .txt dans la zone d'upload
2. **Attendez l'analyse** (quelques secondes)
3. **Explorez vos statistiques** !

## 🛠️ Installation et développement

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation
```bash
# Cloner le projet
git clone [URL_DU_REPO]
cd whatsapp-analyser

# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Construire pour la production
npm run build

# Aperçu de la version de production
npm run preview
```

### 🚀 Déploiement rapide

#### Script automatique (Windows)
```powershell
# Déploiement interactif
.\deploy.ps1

# Déploiement direct
.\deploy.ps1 vercel
.\deploy.ps1 netlify
.\deploy.ps1 docker
```

#### Script automatique (Linux/Mac)
```bash
# Déploiement interactif
./deploy.sh

# Déploiement direct
./deploy.sh vercel
./deploy.sh netlify
./deploy.sh docker
```

#### Docker
```bash
# Construction et lancement
docker build -t whatsapp-analyser .
docker run -p 3000:8080 whatsapp-analyser

# Ou avec docker-compose
docker-compose up -d
```

### Stack technique
- **Frontend** : React 18 + Vite
- **Styling** : Tailwind CSS avec thèmes personnalisables
- **Graphiques** : Chart.js + React-Chart.js-2
- **Parsing** : JavaScript natif avec date-fns
- **Archives** : JSZip pour l'extraction des fichiers .zip
- **Icons** : Lucide React
- **Déploiement** : Vercel, Netlify, Docker, GitHub Pages

## 📱 Formats supportés

### Formats de dates reconnus
- `[12/09/2025, 09:32:45] Nom: Message` (français)
- `[9/12/2025, 9:32:45 AM] Name: Message` (anglais)
- `12/09/2025, 09:32 - Nom: Message` (alternatif)

### Types de fichiers
- ✅ **Fichiers .txt** (conversations uniquement)
- ✅ **Fichiers .zip** (avec médias) - **NOUVEAU !**

## 🎯 Exemples de statistiques

### Vue d'ensemble
- 📱 **15,847 messages** au total
- ✍️ **89,234 mots** écrits
- 👥 **2 participants** actifs
- 📅 **387 jours** de conversation

### Classements
- 🥇 **Alice** : 62% des messages (9,825)
- 🥈 **Bob** : 38% des messages (6,022)
- ⏰ **Heure la plus active** : 20h00
- 📆 **Jour record** : 15 mars 2024 (284 messages)

### Temps de réponse
- ⚡ **Temps moyen** : 12 minutes
- 🏃 **Plus rapide** : 3 secondes
- 🐌 **Plus lent** : 2h 34min

## 🔧 Personnalisation

L'application utilise les couleurs officielles WhatsApp :
- **Vert principal** : #25D366
- **Vert foncé** : #128C7E
- **Vert très foncé** : #075E54

Vous pouvez modifier ces couleurs dans `tailwind.config.js`.

## 📊 Export des données

L'application permet d'exporter :
- **Rapport JSON complet** avec toutes les statistiques
- **Liste des mots-clés** au format texte
- **Données prêtes** pour d'autres analyses

## 🤝 Contribution

Les contributions sont les bienvenues ! 

1. **Fork** le projet
2. **Créez une branche** pour votre fonctionnalité
3. **Committez** vos changements
4. **Pushez** vers la branche
5. **Ouvrez une Pull Request**

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🙏 Remerciements

- **WhatsApp** pour le format d'export standardisé
- **Chart.js** pour les magnifiques graphiques
- **Tailwind CSS** pour le design moderne
- **La communauté open source** pour l'inspiration

## ⚠️ Avertissements

- Cette application analyse uniquement les **exports officiels WhatsApp**
- Les **messages système** sont automatiquement filtrés
- La précision dépend de la **qualité du fichier d'export**
- Certains caractères spéciaux peuvent affecter l'analyse

## 📞 Support

Des questions ? Des suggestions ?
- 🐛 **Bugs** : Ouvrez une issue sur GitHub
- 💡 **Idées** : Proposez vos améliorations
- 📧 **Contact** : [votre-email@exemple.com]

---

**Fait avec ❤️ pour la communauté**

*Découvrez vos habitudes de communication comme jamais auparavant !*

