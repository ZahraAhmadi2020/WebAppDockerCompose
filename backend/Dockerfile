FROM php:8.1-fpm

RUN docker-php-ext-install pdo pdo_mysql
COPY . /var/www/html
RUN chmod -R 777 /var/www/html
