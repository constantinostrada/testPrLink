# Contributing to Pr-Link-task-test

Thank you for considering contributing to this project! This document outlines the process and guidelines for contributing.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for everyone.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in the Issues section
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (browser, OS, etc.)

### Suggesting Features

1. Check existing issues for similar suggestions
2. Create a new issue with:
   - Clear description of the feature
   - Use cases and benefits
   - Potential implementation approach

### Pull Requests

1. Fork the repository
2. Create a new branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Make your changes following the code style guidelines
4. Test your changes thoroughly
5. Commit with clear, descriptive messages:
   ```bash
   git commit -m "Add feature: description of changes"
   ```
6. Push to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```
7. Open a Pull Request with:
   - Clear title and description
   - Reference to related issues
   - Screenshots/demos if applicable

## Development Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm start
   ```

## Code Style Guidelines

### JavaScript

- Use ES6+ features
- Follow ESLint rules (run `npm run lint:js`)
- Use meaningful variable and function names
- Add comments for complex logic
- Prefer `const` over `let`, avoid `var`
- Use arrow functions for callbacks
- Keep functions small and focused

### CSS

- Follow Stylelint rules (run `npm run lint:css`)
- Use CSS custom properties for colors, spacing, etc.
- Follow BEM naming convention for classes
- Mobile-first responsive design
- Maintain consistent spacing and indentation

### HTML

- Use semantic HTML5 elements
- Include proper ARIA attributes for accessibility
- Maintain proper heading hierarchy
- Add alt text for images
- Use proper form labels

### Formatting

- Run Prettier before committing:
  ```bash
  npm run format
  ```
- Configure your editor to use `.editorconfig`

## Testing

Before submitting a PR:

1. Test in multiple browsers
2. Test responsive design on different screen sizes
3. Check accessibility with keyboard navigation
4. Verify no console errors
5. Run linters: `npm run lint`

## Commit Messages

Follow these conventions:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

Example:
```
feat: add dark mode toggle
fix: resolve navigation menu overlap on mobile
docs: update installation instructions
```

## Questions?

Feel free to open an issue for any questions or clarifications.

Thank you for contributing!
