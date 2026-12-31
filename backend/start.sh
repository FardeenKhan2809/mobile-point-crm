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

# Seed initial data once if core sales/settings haven't been seeded yet
SALE_COUNT=$(php -r "require 'vendor/autoload.php'; \$app = require 'bootstrap/app.php'; \$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap(); echo \App\Models\Sale::count();")
if [ "$SALE_COUNT" = "0" ]; then
    echo "Seeding initial database records..."
    php artisan db:seed --force
fi

# Start Apache
exec apache2-foreground
