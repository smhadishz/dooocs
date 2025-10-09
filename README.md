# Planooo - Modern Project Management Platform

[![Docker](https://img.shields.io/badge/Docker-Ready-blue?logo=docker)](https://www.docker.com/)
[![React](https://img.shields.io/badge/React-18.3.1-blue?logo=react)](https://reactjs.org/)
[![WordPress](https://img.shields.io/badge/WordPress-6.4+-blue?logo=wordpress)](https://wordpress.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A modern, scalable project management platform built with React, TypeScript, and WordPress, containerized with Docker for easy deployment and development.

## 🚀 Features

### React Application
- **Modern Stack**: React 18.3.1 with TypeScript and Vite
- **UI Components**: Built with Radix UI and Tailwind CSS
- **State Management**: TanStack Query for server state
- **Routing**: React Router for client-side navigation
- **Performance**: Optimized builds with code splitting

### Documentation Site
- **Docusaurus**: Modern documentation platform
- **MDX Support**: Rich content with React components
- **Search**: Built-in search functionality
- **Responsive**: Mobile-friendly design
- **SEO Optimized**: Search engine friendly

### WordPress Blog
- **Latest WordPress**: WordPress 6.4+ with PHP 8.2
- **Custom Theme**: Tailored theme for the platform
- **Database**: MySQL 8.0 with UTF8MB4 support
- **Admin Interface**: phpMyAdmin for database management
- **File Management**: Persistent uploads and media

### DevOps & Deployment
- **Docker Ready**: Complete containerization
- **Multi-stage Builds**: Optimized production images
- **Health Checks**: Built-in service monitoring
- **Environment Configs**: Development and production setups
- **CI/CD Ready**: GitHub Actions workflows included

## 📋 Prerequisites

- [Docker](https://www.docker.com/get-started) (20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (2.0+)
- [Git](https://git-scm.com/) (2.30+)

## 🛠️ Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/planooo-docker.git
cd planooo-docker/planooo
```

### 2. Environment Setup
```bash
# Copy environment template
cp .env.example .env

# Edit environment variables (optional)
nano .env
```

### 3. Start Development Environment
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

### 4. Access Applications
- **React App**: http://localhost:3000
- **Documentation**: http://localhost:3001
- **WordPress Blog**: http://localhost:8080
- **phpMyAdmin**: http://localhost:8081

## 🏗️ Project Structure

```
planooo/
├── react-app/                 # React application
│   ├── src/                   # Source code
│   ├── public/                # Static assets
│   ├── docs/                  # Documentation
│   └── package.json           # Dependencies
├── blog/                      # WordPress installation
│   ├── wp-content/            # Themes and plugins
│   ├── wp-config.php          # WordPress configuration
│   └── Dockerfile             # WordPress container
├── docker-compose.yml         # Development setup
├── docker-compose.prod.yml    # Production setup
├── Dockerfile                 # React app container
└── README.md                  # This file
```

## 🐳 Docker Services

| Service | Port | Description |
|---------|------|-------------|
| React App | 3000 | Main application frontend |
| Documentation | 3001 | Docusaurus documentation site |
| WordPress | 8080 | Blog and CMS |
| MySQL | 3306 | Database |
| phpMyAdmin | 8081 | Database management |

## 🔧 Development

### Available Scripts

```bash
# React App Development
cd react-app
npm run dev          # Start development server
npm run build        # Build for production
npm run docs:dev     # Start documentation server
npm run lint         # Run ESLint

# Docker Commands
docker-compose up -d                    # Start all services
docker-compose down                     # Stop all services
docker-compose logs -f [service]        # View logs
docker-compose exec [service] sh        # Access container shell
```

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database Configuration
MYSQL_ROOT_PASSWORD=your_secure_password
MYSQL_USER=wordpress
MYSQL_PASSWORD=your_wordpress_password
MYSQL_DATABASE=wordpress

# WordPress Configuration
WORDPRESS_DEBUG=1
WORDPRESS_MEMORY_LIMIT=256M

# React App Configuration
VITE_API_URL=http://localhost:8080
VITE_APP_NAME=Planooo
```

## 🚀 Production Deployment

### Using Docker Compose

```bash
# Production deployment
docker-compose -f docker-compose.prod.yml up -d

# With reverse proxy
docker-compose -f docker-compose.prod.yml -f docker-compose.nginx.yml up -d
```

### Environment Setup

1. **Configure Environment Variables**:
   ```bash
   cp .env.example .env.production
   # Edit production environment variables
   ```

2. **SSL Certificates** (Optional):
   ```bash
   mkdir ssl
   # Add your SSL certificates to ssl/ directory
   ```

3. **Database Backup**:
   ```bash
   docker-compose exec mysql mysqldump -u wordpress -p wordpress > backup.sql
   ```

## 🧪 Testing

```bash
# Run React app tests
cd react-app
npm test

# Run with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## 📚 Documentation

- **API Documentation**: Available at `/docs` in the React app
- **Component Library**: Storybook integration
- **WordPress Guide**: See `blog/README.md`

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check the `/docs` directory
- **Issues**: [GitHub Issues](https://github.com/yourusername/planooo-docker/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/planooo-docker/discussions)

## 🏆 Acknowledgments

- [React](https://reactjs.org/) - UI library
- [WordPress](https://wordpress.org/) - CMS platform
- [Docker](https://www.docker.com/) - Containerization
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
- [Radix UI](https://www.radix-ui.com/) - Component primitives

## 📊 Project Status

![GitHub last commit](https://img.shields.io/github/last-commit/yourusername/planooo-docker)
![GitHub issues](https://img.shields.io/github/issues/yourusername/planooo-docker)
![GitHub pull requests](https://img.shields.io/github/issues-pr/yourusername/planooo-docker)
![GitHub stars](https://img.shields.io/github/stars/yourusername/planooo-docker)

---

**Made with ❤️ by the Planooo Team**
