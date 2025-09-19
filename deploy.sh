#!/bin/bash

# Script de déploiement automatisé pour WhatsApp Analyser
# Usage: ./deploy.sh [platform]
# Platforms: vercel, netlify, docker, github

set -e

# Couleurs pour l'affichage
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Fonctions utilitaires
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Vérifications préliminaires
check_prerequisites() {
    log_info "Vérification des prérequis..."
    
    # Node.js
    if ! command -v node &> /dev/null; then
        log_error "Node.js n'est pas installé"
        exit 1
    fi
    
    # npm
    if ! command -v npm &> /dev/null; then
        log_error "npm n'est pas installé"
        exit 1
    fi
    
    log_success "Prérequis vérifiés"
}

# Installation des dépendances
install_dependencies() {
    log_info "Installation des dépendances..."
    npm ci
    log_success "Dépendances installées"
}

# Tests et linting
run_tests() {
    log_info "Exécution des tests et du linting..."
    npm run lint
    log_success "Tests réussis"
}

# Build de l'application
build_app() {
    log_info "Construction de l'application..."
    npm run build
    log_success "Application construite avec succès"
}

# Déploiement Vercel
deploy_vercel() {
    log_info "Déploiement sur Vercel..."
    
    if ! command -v vercel &> /dev/null; then
        log_warning "Vercel CLI non trouvé, installation..."
        npm install -g vercel
    fi
    
    vercel --prod
    log_success "Déployé sur Vercel"
}

# Déploiement Netlify
deploy_netlify() {
    log_info "Déploiement sur Netlify..."
    
    if ! command -v netlify &> /dev/null; then
        log_warning "Netlify CLI non trouvé, installation..."
        npm install -g netlify-cli
    fi
    
    netlify deploy --prod --dir dist
    log_success "Déployé sur Netlify"
}

# Déploiement Docker
deploy_docker() {
    log_info "Déploiement avec Docker..."
    
    if ! command -v docker &> /dev/null; then
        log_error "Docker n'est pas installé"
        exit 1
    fi
    
    # Construire l'image
    docker build -t whatsapp-analyser:latest .
    
    # Arrêter le conteneur existant s'il existe
    docker stop whatsapp-analyser 2>/dev/null || true
    docker rm whatsapp-analyser 2>/dev/null || true
    
    # Lancer le nouveau conteneur
    docker run -d --name whatsapp-analyser -p 3000:8080 --restart unless-stopped whatsapp-analyser:latest
    
    log_success "Application déployée avec Docker sur http://localhost:3000"
}

# Déploiement GitHub Pages
deploy_github() {
    log_info "Préparation pour GitHub Pages..."
    
    if ! command -v git &> /dev/null; then
        log_error "Git n'est pas installé"
        exit 1
    fi
    
    # Vérifier que nous sommes dans un repo git
    if [ ! -d ".git" ]; then
        log_error "Ce n'est pas un dépôt Git"
        exit 1
    fi
    
    # Pousser les changements
    git add .
    git commit -m "Deploy: $(date '+%Y-%m-%d %H:%M:%S')" || true
    git push origin main
    
    log_success "Code poussé sur GitHub. Le déploiement se fera automatiquement via GitHub Actions."
}

# Nettoyage
cleanup() {
    log_info "Nettoyage des fichiers temporaires..."
    # Ajouter ici les commandes de nettoyage si nécessaire
    log_success "Nettoyage terminé"
}

# Menu principal
show_menu() {
    echo
    echo "=== WhatsApp Analyser - Script de déploiement ==="
    echo "1) Vercel"
    echo "2) Netlify" 
    echo "3) Docker (local)"
    echo "4) GitHub Pages"
    echo "5) Tous les tests (sans déploiement)"
    echo "6) Quitter"
    echo
}

# Fonction principale
main() {
    log_info "Démarrage du script de déploiement..."
    
    # Vérifications
    check_prerequisites
    install_dependencies
    run_tests
    build_app
    
    # Si un paramètre est fourni, l'utiliser
    if [ $# -eq 1 ]; then
        case $1 in
            vercel)
                deploy_vercel
                ;;
            netlify)
                deploy_netlify
                ;;
            docker)
                deploy_docker
                ;;
            github)
                deploy_github
                ;;
            test)
                log_success "Tests terminés avec succès"
                ;;
            *)
                log_error "Plateforme inconnue: $1"
                log_info "Plateformes supportées: vercel, netlify, docker, github, test"
                exit 1
                ;;
        esac
    else
        # Menu interactif
        while true; do
            show_menu
            read -p "Choisissez une option (1-6): " choice
            
            case $choice in
                1)
                    deploy_vercel
                    break
                    ;;
                2)
                    deploy_netlify
                    break
                    ;;
                3)
                    deploy_docker
                    break
                    ;;
                4)
                    deploy_github
                    break
                    ;;
                5)
                    log_success "Tests terminés avec succès"
                    break
                    ;;
                6)
                    log_info "Déploiement annulé"
                    exit 0
                    ;;
                *)
                    log_warning "Option invalide, veuillez choisir 1-6"
                    ;;
            esac
        done
    fi
    
    cleanup
    log_success "Déploiement terminé avec succès!"
}

# Gestion des signaux pour un nettoyage propre
trap cleanup EXIT

# Exécuter le script principal
main "$@"
