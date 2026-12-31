#!/usr/bin/env bash
set -e

PORT="${PORT:-8080}"

# Bind Apache to Render's assigned PORT
sed -i "s/Listen 80/Listen ${PORT}/" /etc/apache2/ports.conf
sed -i "s/:80>/:${PORT}>/" /etc/apache2/sites-available/000-default.conf

# Cache config/routes safely for production
php artisan config:clear
php artisan config:cache
php artisan route:cache

# Run database migrations on startup (Neon PostgreSQL)
php artisan migrate --force

# Start Apache
exec apache2-foreground
