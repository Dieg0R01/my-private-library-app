# Contributing to MyPrivateLibrary

Thank you for your interest in contributing to MyPrivateLibrary! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the issue
- **Expected behavior** vs actual behavior
- **Screenshots** if applicable
- **Environment details** (OS, browser, Node version)
- **Error messages** from console (with sensitive data removed)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Clear title and description** of the feature
- **Use case** - why would this be useful?
- **Proposed solution** or implementation approach
- **Alternatives considered**
- **Mockups or examples** if applicable

### Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Make your changes** following the code style guidelines
3. **Test thoroughly** - ensure all features work as expected
4. **Update documentation** if you changed functionality
5. **Write meaningful commit messages**
6. **Submit a pull request** with a clear description

## Development Setup

See [SETUP.md](./SETUP.md) for detailed setup instructions.

Quick start:
```bash
npm install
cp .env.example .env.local
# Add your credentials to .env.local
npm run dev
```

## Code Style Guidelines

### TypeScript

- Use TypeScript for all new files
- Define proper types and interfaces
- Avoid `any` type - use proper types or `unknown`
- Use type imports when only importing types

### React Components

- Use functional components with hooks
- Prefer named exports for components
- Keep components small and focused
- Use proper prop types

Example:
```typescript
interface MyComponentProps {
  title: string;
  onAction: () => void;
}

export function MyComponent({ title, onAction }: MyComponentProps) {
  return (
    <div>
      <h1>{title}</h1>
      <button onClick={onAction}>Action</button>
    </div>
  );
}
```

### File Organization

- Place components in appropriate directories
- Keep related files together
- Use clear, descriptive file names
- Follow existing project structure

### Naming Conventions

- **Components**: PascalCase (`BookCard.tsx`)
- **Utilities**: camelCase (`formatDate.ts`)
- **Constants**: UPPER_SNAKE_CASE
- **Interfaces/Types**: PascalCase with descriptive names

### Comments

- Write clear, concise comments in English
- Explain "why" not "what" (code should be self-explanatory)
- Use JSDoc for function documentation
- Keep comments up-to-date with code changes

Example:
```typescript
/**
 * Fetches books from the API for the current user
 * @returns Promise with array of books
 * @throws Error if API request fails
 */
async function fetchBooks(): Promise<Book[]> {
  // Implementation
}
```

### Styling

- Use Tailwind CSS utility classes
- Follow existing design patterns
- Ensure responsive design (mobile-first)
- Support dark mode with `dark:` utilities
- Use shadcn/ui components when possible

## Git Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Formatting, missing semicolons, etc.
- **refactor**: Code refactoring
- **test**: Adding tests
- **chore**: Maintenance tasks

### Examples

```
feat(books): add search by author functionality

Added ability to filter books by author name in the dashboard.
Users can now type in a search box to find books by author.

Closes #123
```

```
fix(auth): resolve logout redirect issue

Fixed bug where users were redirected to home page instead of
login page after logout. Updated router navigation logic.
```

## Testing

Before submitting a pull request:

1. **Manual testing**:
   - Test all affected features
   - Check responsive design on different screen sizes
   - Test in light and dark mode
   - Verify no console errors or warnings

2. **Cross-browser testing**:
   - Chrome/Edge
   - Firefox
   - Safari (if possible)

3. **Accessibility**:
   - Keyboard navigation works
   - Screen reader friendly
   - Proper ARIA labels

## Areas for Contribution

Looking for ideas? Here are some areas where contributions are welcome:

### Features

- [ ] Reading statistics dashboard
- [ ] Book rating system
- [ ] Reading goals and progress tracking
- [ ] Export library to CSV/JSON
- [ ] Import books from Goodreads
- [ ] Book notes and reviews
- [ ] Reading lists/categories
- [ ] Social features (book recommendations)

### Improvements

- [ ] Unit tests for components
- [ ] Integration tests for API routes
- [ ] Performance optimizations
- [ ] Accessibility improvements
- [ ] Better error handling
- [ ] Offline support
- [ ] Mobile app (React Native)

### Documentation

- [ ] Video tutorials
- [ ] Architecture diagrams
- [ ] API documentation
- [ ] Component storybook
- [ ] Deployment guides for other platforms

## Questions?

Feel free to:
- Open an issue for discussion
- Ask questions in pull requests
- Reach out to maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to MyPrivateLibrary! 🎉📚
