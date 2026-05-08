# Contributing to Uptime

We appreciate your interest in contributing to the Uptime platform! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone <your-fork>`
3. Create a feature branch: `git checkout -b feature/your-feature`
4. Make your changes
5. Push to your fork: `git push origin feature/your-feature`
6. Open a Pull Request

## Development Setup

```bash
# Install dependencies
task backend:install
task frontend:install

# Start development environment
task docker:up

# Run backend in development mode
task backend:dev

# Run frontend development server
task frontend:dev
```

## Code Standards

### JavaScript/Node.js
- Use ES6+ syntax
- Use async/await instead of callbacks
- Follow ESLint rules: `npm run lint`
- Format code: `npm run lint:fix`

### React
- Use functional components with hooks
- Use proper prop types for validation
- Keep components focused and reusable
- Write meaningful component names

### Database
- Create meaningful model names
- Add proper indexes for performance
- Document schema changes
- Use validation at model level

## Testing

```bash
# Run backend tests
npm test

# Run tests in watch mode
npm test --watch

# Generate coverage report
npm test --coverage
```

## Commit Messages

Follow conventional commits format:
```
type(scope): subject

body

footer
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style changes
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance tasks

Example:
```
feat(auth): add two-factor authentication

Implement JWT-based 2FA using TOTP
```

## Pull Request Process

1. Update README.md with changes if needed
2. Update docs with new API endpoints or features
3. Ensure tests pass: `npm test`
4. Ensure linting passes: `npm run lint`
5. Add descriptive PR title and description
6. Link related issues

## Issues

When reporting issues:
- Search for existing issues first
- Be descriptive about the problem
- Include steps to reproduce
- Include error messages and logs
- Mention your environment (OS, Node version, etc.)

## Security

For security vulnerabilities:
- **Do NOT** open a public issue
- Email security@uptime-platform.com
- Include detailed description and steps to reproduce
- Allow time for patch before disclosure

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

- Open an issue for feature requests
- Check existing documentation
- Contact: support@uptime-platform.com
