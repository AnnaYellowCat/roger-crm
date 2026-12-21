# syntax=docker/dockerfile:1.7

# ---------- Stage 1: PHP deps ----------
    FROM composer:2 AS vendor
    WORKDIR /app
    COPY composer.json composer.lock ./
    RUN composer install \
        --no-dev \
        --no-interaction \
        --prefer-dist \
        --no-scripts \
        --optimize-autoloader
    
    # ---------- Stage 2: frontend ----------
    FROM node:22-alpine AS frontend
    WORKDIR /app
    
    RUN apk add --no-cache ca-certificates
    
    COPY package.json package-lock.json ./
    RUN npm config set registry https://registry.npmjs.org/ && npm ci
    COPY resources ./resources
    COPY vite.config.js ./
    COPY public ./public
    RUN npm run build
    
    # ---------- Stage 3: runtime ----------
    FROM php:8.3-fpm-alpine AS runtime
    
    RUN apk add --no-cache \
            curl \
            icu-dev \
            libzip-dev \
            oniguruma-dev \
            postgresql-dev \
            ca-certificates \
        && apk add --no-cache --virtual .build-deps $PHPIZE_DEPS \
        && docker-php-ext-install \
            pdo \
            pdo_pgsql \
            intl \
            zip \
            opcache \
        && pecl install pcov \
        && docker-php-ext-enable pcov \
        && echo "pcov.enabled=1" >> /usr/local/etc/php/conf.d/docker-php-ext-pcov.ini \
        && echo "pcov.directory=/var/www/html/app" >> /usr/local/etc/php/conf.d/docker-php-ext-pcov.ini \
        && apk del .build-deps \
        && rm -rf /var/cache/apk/*
    
    COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
    
    WORKDIR /var/www/html
    
    COPY --from=vendor /app/vendor ./vendor
    COPY composer.json composer.lock ./
    COPY . .
    COPY --from=frontend /app/public/build ./public/build
    
    RUN chown -R www-data:www-data storage bootstrap/cache \
        && chmod -R ug+rwx storage bootstrap/cache
    
    EXPOSE 8000
    
    CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]