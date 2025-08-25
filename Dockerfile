# Multi-stage Dockerfile for Vite React App
# Stage 1: Build the Vite project
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY react-app/package*.json ./
COPY react-app/bun.lockb ./

# Install dependencies (using npm since we have package-lock.json)
RUN npm ci --only=production=false

# Copy source code
COPY react-app/ ./

# Build the project
RUN npm run build

# Stage 2: Serve with nginx
FROM nginx:alpine

# Copy built files from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom nginx configuration for React Router
COPY react-app/nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
