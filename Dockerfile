# Multi-stage build pour optimiser la taille de l'image finale
FROM node:18-alpine AS builder

# Définir le répertoire de travail
WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm ci --only=production && npm cache clean --force

# Copier le code source
COPY . .

# Construire l'application
RUN npm run build

# Stage de production avec Nginx
FROM nginx:alpine AS production

# Copier la configuration Nginx personnalisée
COPY nginx.conf /etc/nginx/nginx.conf

# Copier les fichiers buildés depuis le stage précédent
COPY --from=builder /app/dist /usr/share/nginx/html

# Créer un utilisateur non-root pour la sécurité
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

# Ajuster les permissions
RUN chown -R nextjs:nodejs /usr/share/nginx/html && \
    chown -R nextjs:nodejs /var/cache/nginx && \
    chown -R nextjs:nodejs /var/log/nginx && \
    chown -R nextjs:nodejs /etc/nginx/conf.d

RUN touch /var/run/nginx.pid && \
    chown -R nextjs:nodejs /var/run/nginx.pid

# Passer à l'utilisateur non-root
USER nextjs

# Exposer le port
EXPOSE 8080

# Modifier la configuration pour utiliser le port 8080 (non privilégié)
RUN sed -i 's/listen 80;/listen 8080;/' /etc/nginx/nginx.conf

# Commande de démarrage
CMD ["nginx", "-g", "daemon off;"]

# Métadonnées
LABEL maintainer="WhatsApp Analyser Team"
LABEL description="Application d'analyse des conversations WhatsApp"
LABEL version="1.0.0"
