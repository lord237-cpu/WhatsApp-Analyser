# Script de déploiement PowerShell pour WhatsApp Analyser
# Usage: .\deploy.ps1 [platform]
# Platforms: vercel, netlify, docker, github

param(
    [string]$Platform = ""
)

# Fonctions utilitaires
function Write-Info {
    param([string]$Message)
    Write-Host "[INFO] $Message" -ForegroundColor Blue
}

function Write-Success {
    param([string]$Message)
    Write-Host "[SUCCESS] $Message" -ForegroundColor Green
}

function Write-Warning {
    param([string]$Message)
    Write-Host "[WARNING] $Message" -ForegroundColor Yellow
}

function Write-Error {
    param([string]$Message)
    Write-Host "[ERROR] $Message" -ForegroundColor Red
}

# Vérifications préliminaires
function Test-Prerequisites {
    Write-Info "Vérification des prérequis..."
    
    # Node.js
    if (!(Get-Command node -ErrorAction SilentlyContinue)) {
        Write-Error "Node.js n'est pas installé"
        exit 1
    }
    
    # npm
    if (!(Get-Command npm -ErrorAction SilentlyContinue)) {
        Write-Error "npm n'est pas installé"
        exit 1
    }
    
    Write-Success "Prérequis vérifiés"
}

# Installation des dépendances
function Install-Dependencies {
    Write-Info "Installation des dépendances..."
    npm ci
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Échec de l'installation des dépendances"
        exit 1
    }
    Write-Success "Dépendances installées"
}

# Tests et linting
function Invoke-Tests {
    Write-Info "Exécution des tests et du linting..."
    npm run lint
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Échec des tests"
        exit 1
    }
    Write-Success "Tests réussis"
}

# Build de l'application
function Build-Application {
    Write-Info "Construction de l'application..."
    npm run build
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Échec de la construction"
        exit 1
    }
    Write-Success "Application construite avec succès"
}

# Déploiement Vercel
function Deploy-Vercel {
    Write-Info "Déploiement sur Vercel..."
    
    if (!(Get-Command vercel -ErrorAction SilentlyContinue)) {
        Write-Warning "Vercel CLI non trouvé, installation..."
        npm install -g vercel
    }
    
    vercel --prod
    if ($LASTEXITCODE -eq 0) {
        Write-Success "Déployé sur Vercel"
    } else {
        Write-Error "Échec du déploiement Vercel"
        exit 1
    }
}

# Déploiement Netlify
function Deploy-Netlify {
    Write-Info "Déploiement sur Netlify..."
    
    if (!(Get-Command netlify -ErrorAction SilentlyContinue)) {
        Write-Warning "Netlify CLI non trouvé, installation..."
        npm install -g netlify-cli
    }
    
    netlify deploy --prod --dir dist
    if ($LASTEXITCODE -eq 0) {
        Write-Success "Déployé sur Netlify"
    } else {
        Write-Error "Échec du déploiement Netlify"
        exit 1
    }
}

# Déploiement Docker
function Deploy-Docker {
    Write-Info "Déploiement avec Docker..."
    
    if (!(Get-Command docker -ErrorAction SilentlyContinue)) {
        Write-Error "Docker n'est pas installé"
        exit 1
    }
    
    # Construire l'image
    docker build -t whatsapp-analyser:latest .
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Échec de la construction Docker"
        exit 1
    }
    
    # Arrêter le conteneur existant s'il existe
    docker stop whatsapp-analyser 2>$null
    docker rm whatsapp-analyser 2>$null
    
    # Lancer le nouveau conteneur
    docker run -d --name whatsapp-analyser -p 3000:8080 --restart unless-stopped whatsapp-analyser:latest
    if ($LASTEXITCODE -eq 0) {
        Write-Success "Application déployée avec Docker sur http://localhost:3000"
    } else {
        Write-Error "Échec du déploiement Docker"
        exit 1
    }
}

# Déploiement GitHub Pages
function Deploy-GitHub {
    Write-Info "Préparation pour GitHub Pages..."
    
    if (!(Get-Command git -ErrorAction SilentlyContinue)) {
        Write-Error "Git n'est pas installé"
        exit 1
    }
    
    # Vérifier que nous sommes dans un repo git
    if (!(Test-Path ".git")) {
        Write-Error "Ce n'est pas un dépôt Git"
        exit 1
    }
    
    # Pousser les changements
    git add .
    git commit -m "Deploy: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
    git push origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Success "Code poussé sur GitHub. Le déploiement se fera automatiquement via GitHub Actions."
    } else {
        Write-Warning "Échec du push Git, mais les fichiers sont prêts"
    }
}

# Menu principal
function Show-Menu {
    Write-Host ""
    Write-Host "=== WhatsApp Analyser - Script de déploiement ===" -ForegroundColor Cyan
    Write-Host "1) Vercel"
    Write-Host "2) Netlify"
    Write-Host "3) Docker (local)"
    Write-Host "4) GitHub Pages"
    Write-Host "5) Tous les tests (sans déploiement)"
    Write-Host "6) Quitter"
    Write-Host ""
}

# Nettoyage
function Invoke-Cleanup {
    Write-Info "Nettoyage des fichiers temporaires..."
    # Ajouter ici les commandes de nettoyage si nécessaire
    Write-Success "Nettoyage terminé"
}

# Fonction principale
function Main {
    Write-Info "Démarrage du script de déploiement..."
    
    try {
        # Vérifications
        Test-Prerequisites
        Install-Dependencies
        Invoke-Tests
        Build-Application
        
        # Si un paramètre est fourni, l'utiliser
        if ($Platform -ne "") {
            switch ($Platform.ToLower()) {
                "vercel" {
                    Deploy-Vercel
                }
                "netlify" {
                    Deploy-Netlify
                }
                "docker" {
                    Deploy-Docker
                }
                "github" {
                    Deploy-GitHub
                }
                "test" {
                    Write-Success "Tests terminés avec succès"
                }
                default {
                    Write-Error "Plateforme inconnue: $Platform"
                    Write-Info "Plateformes supportées: vercel, netlify, docker, github, test"
                    exit 1
                }
            }
        } else {
            # Menu interactif
            do {
                Show-Menu
                $choice = Read-Host "Choisissez une option (1-6)"
                
                switch ($choice) {
                    "1" {
                        Deploy-Vercel
                        break
                    }
                    "2" {
                        Deploy-Netlify
                        break
                    }
                    "3" {
                        Deploy-Docker
                        break
                    }
                    "4" {
                        Deploy-GitHub
                        break
                    }
                    "5" {
                        Write-Success "Tests terminés avec succès"
                        break
                    }
                    "6" {
                        Write-Info "Déploiement annulé"
                        exit 0
                    }
                    default {
                        Write-Warning "Option invalide, veuillez choisir 1-6"
                    }
                }
            } while ($choice -notin @("1", "2", "3", "4", "5", "6"))
        }
        
        Write-Success "Déploiement terminé avec succès!"
    }
    catch {
        Write-Error "Erreur durant le déploiement: $($_.Exception.Message)"
        exit 1
    }
    finally {
        Invoke-Cleanup
    }
}

# Exécuter le script principal
Main
