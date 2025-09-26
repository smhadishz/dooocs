# Contributing to Planooo

Thank you for your interest in contributing to Planooo! This document provides guidelines and information for contributors.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Contributing Guidelines](#contributing-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Documentation](#documentation)

## 🤝 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

## 🚀 Getting Started

### Prerequisites

- [Docker](https://www.docker.com/get-started) (20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (2.0+)
- [Git](https://git-scm.com/) (2.30+)
- [Node.js](https://nodejs.org/) (18.0+) - for local development

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/yourusername/planooo-docker.git
   cd planooo-docker/planooo
   ```

3. Add the upstream repository:
   ```bash
   git remote add upstream https://github.com/originalowner/planooo-docker.git
   ```

## 🛠️ Development Setup

### 1. Environment Configuration

```bash
# Copy environment template
cp env.example .env

# Edit environment variables
nano .env
```

### 2. Start Development Environment

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

### 3. Access Applications

- **React App**: http://localhost:3000
- **WordPress Blog**: http://localhost:8080
- **phpMyAdmin**: http://localhost:8081

## 📝 Contributing Guidelines

### Branch Naming

Use descriptive branch names with prefixes:

- `feature/` - New features
- `bugfix/` - Bug fixes
- `hotfix/` - Critical fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Test improvements

Examples:
- `feature/user-authentication`
- `bugfix/login-validation`
- `docs/api-documentation`

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```
feat(auth): add user login functionality
fix(api): resolve database connection timeout
docs(readme): update installation instructions
```

## 🔄 Pull Request Process

### Before Submitting

1. **Update your fork**:
   ```bash
   git fetch upstream
   git checkout main
   git merge upstream/main
   ```

2. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes** and commit them:
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

4. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

### Pull Request Guidelines

1. **Title**: Use a clear, descriptive title
2. **Description**: Provide a detailed description of changes
3. **Link Issues**: Reference any related issues
4. **Screenshots**: Include screenshots for UI changes
5. **Testing**: Describe how you tested the changes

### Pull Request Template

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
```

## 🐛 Issue Reporting

### Before Creating an Issue

1. Check existing issues
2. Search for similar problems
3. Ensure you're using the latest version

### Issue Template

```markdown
## Bug Report / Feature Request

### Description
Clear description of the issue or feature request

### Steps to Reproduce (for bugs)
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

### Expected Behavior
What you expected to happen

### Actual Behavior
What actually happened

### Environment
- OS: [e.g., Windows 10, macOS 12, Ubuntu 20.04]
- Docker Version: [e.g., 20.10.8]
- Node Version: [e.g., 18.0.0]

### Additional Context
Any other relevant information
```

## 💻 Coding Standards

### React/TypeScript

- Use TypeScript for all new code
- Follow React best practices
- Use functional components with hooks
- Implement proper error boundaries
- Use meaningful variable and function names

### WordPress/PHP

- Follow WordPress coding standards
- Use proper sanitization and validation
- Implement proper security measures
- Use WordPress hooks and filters appropriately

### Docker

- Use multi-stage builds when possible
- Keep images small and secure
- Use specific version tags
- Implement health checks

### General

- Write self-documenting code
- Add comments for complex logic
- Use consistent formatting
- Follow SOLID principles

## 🧪 Testing

### React App Testing

```bash
cd react-app

# Run unit tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

### Docker Testing

```bash
# Test Docker builds
docker-compose build

# Test services
docker-compose up -d
docker-compose ps
```

### Test Requirements

- Unit tests for new features
- Integration tests for API endpoints
- E2E tests for critical user flows
- Performance tests for heavy operations

## 📚 Documentation

### Code Documentation

- Document complex functions and classes
- Use JSDoc for TypeScript/JavaScript
- Use PHPDoc for PHP code
- Keep README files updated

### API Documentation

- Document all API endpoints
- Include request/response examples
- Specify error codes and messages
- Keep OpenAPI/Swagger specs updated

## 🏷️ Release Process

### Versioning

We use [Semantic Versioning](https://semver.org/):

- `MAJOR`: Breaking changes
- `MINOR`: New features (backward compatible)
- `PATCH`: Bug fixes (backward compatible)

### Release Checklist

- [ ] All tests pass
- [ ] Documentation updated
- [ ] Version bumped
- [ ] Changelog updated
- [ ] Docker images built and pushed
- [ ] Release notes prepared

## 🆘 Getting Help

- **Documentation**: Check the `/docs` directory
- **Issues**: [GitHub Issues](https://github.com/yourusername/planooo-docker/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/planooo-docker/discussions)
- **Email**: contact@planooo.com

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

Thank you for contributing to Planooo! 🎉
