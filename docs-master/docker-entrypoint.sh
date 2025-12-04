#!/bin/sh
set -e

# Fix nginx.conf to use /tmp for pid file
if [ -f /etc/nginx/nginx.conf ]; then
    sed -i 's|pid /run/nginx.pid;|pid /tmp/nginx.pid;|g' /etc/nginx/nginx.conf
    sed -i 's|pid /var/run/nginx.pid;|pid /tmp/nginx.pid;|g' /etc/nginx/nginx.conf
    echo "Fixed nginx PID file location to /tmp/nginx.pid"
fi

# Run the original nginx entrypoint
if [ -f /docker-entrypoint.sh ]; then
    exec /docker-entrypoint.sh "$@"
else
    exec "$@"
fi

