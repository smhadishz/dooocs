# Custom WordPress Dockerfile with custom theme
FROM wordpress:latest

# Install additional PHP extensions and tools
RUN apt-get update && apt-get install -y \
    curl \
    unzip \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /var/www/html

# Copy custom WordPress configuration
COPY wp-config.php /var/www/html/wp-config.php

# Copy custom theme
COPY wp-content/themes/ /var/www/html/wp-content/themes/

# Set proper permissions
RUN chown -R www-data:www-data /var/www/html && \
    chmod -R 755 /var/www/html

# Create uploads directory with proper permissions
RUN mkdir -p /var/www/html/wp-content/uploads && \
    chown -R www-data:www-data /var/www/html/wp-content/uploads && \
    chmod -R 755 /var/www/html/wp-content/uploads

# Enable Apache mod_rewrite
RUN a2enmod rewrite

# Add health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
    CMD curl -f http://localhost/ || exit 1

# Expose port 80
EXPOSE 80

# Start Apache
CMD ["apache2-foreground"]