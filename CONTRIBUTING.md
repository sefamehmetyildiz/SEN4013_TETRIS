# Contributing to Tetris Game

Thank you for your interest in contributing to this Tetris game! This document provides guidelines for contributing to the project.

## Getting Started

1. **Fork the Repository**
   - Fork the repository to your GitHub account
   - Clone your fork locally: `git clone https://github.com/yourusername/tetris-game.git`
   - Add the original repository as upstream: `git remote add upstream https://github.com/originalowner/tetris-game.git`

2. **Set Up Development Environment**
   ```bash
   cd tetris-game
   npm install
   npm run dev
   ```

3. **Run Tests**
   ```bash
   npm test
   npm run lint
   ```

## Development Workflow

1. **Create a Feature Branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **Make Your Changes**
   - Follow the existing code style and conventions
   - Write tests for new functionality
   - Ensure all tests pass
   - Follow the linting rules

3. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "Add amazing feature"
   ```

4. **Push and Create Pull Request**
   ```bash
   git push origin feature/amazing-feature
   ```

## Code Style Guidelines

### JavaScript
- Use ES6+ features and modern JavaScript syntax
- Follow the ESLint configuration provided
- Use meaningful variable and function names
- Write JSDoc comments for complex functions
- Prefer `const` over `let`, avoid `var`
- Use arrow functions where appropriate

### File Organization
- Keep classes in separate files in the `src/classes/` directory
- Put utility functions in `src/utils/`
- Store constants in `src/constants/`
- Place tests in `tests/` directory with `.test.js` extension

### Testing
- Write unit tests for all new functionality
- Use Jest testing framework
- Aim for good test coverage
- Test both happy path and edge cases
- Mock external dependencies

## Code Review Process

1. **Pull Request Requirements**
   - Clear description of changes
   - Reference any related issues
   - Include screenshots for UI changes
   - All tests must pass
   - Code must pass linting

2. **Review Criteria**
   - Code quality and readability
   - Test coverage
   - Performance implications
   - Security considerations
   - Documentation updates

## Issue Reporting

When reporting issues, please include:

- **Bug Reports**
  - Steps to reproduce
  - Expected vs actual behavior
  - Browser/OS information
  - Screenshots if applicable

- **Feature Requests**
  - Clear description of the feature
  - Use case and motivation
  - Possible implementation approach

## Feature Development

### Game Features
- New Tetris game modes
- Visual enhancements
- Sound improvements
- Performance optimizations
- Mobile responsiveness

### Technical Improvements
- Code refactoring
- Test coverage improvements
- Documentation updates
- Build system enhancements

## Pull Request Template

When creating a pull request, use this template:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass locally
- [ ] Added tests for new functionality
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No console.log statements left behind
```

## Development Tools

### Required Tools
- Node.js (latest LTS)
- npm or yarn
- Modern web browser
- Git

### Recommended Tools
- VS Code with ESLint extension
- Chrome DevTools for debugging
- Git GUI client (optional)

### Code Quality Tools
- **ESLint**: Code linting and style checking
- **Prettier**: Code formatting
- **Jest**: Unit testing framework
- **GitHub Actions**: CI/CD pipeline

## Architecture Overview

The game follows a modular architecture:

- `Game`: Main game controller
- `Board`: Game board logic and piece placement
- `Tetromino`: Individual piece management
- `Renderer`: Canvas-based graphics rendering
- `InputHandler`: Keyboard input management
- `SoundManager`: Audio effects and music
- `ScoreManager`: Scoring and persistence

## Performance Guidelines

- Avoid creating objects in game loops
- Use requestAnimationFrame for smooth animations
- Minimize DOM manipulations during gameplay
- Cache frequently used calculations
- Profile performance changes

## Security Considerations

- Validate user inputs
- Use secure localStorage practices
- Avoid eval() and similar dangerous functions
- Sanitize any user-generated content

## Documentation

- Update README.md for user-facing changes
- Add JSDoc comments for new APIs
- Update CHANGELOG.md for releases
- Keep code comments current

## Getting Help

- Check existing issues and discussions
- Join our community discussions
- Ask questions in pull request comments
- Contact maintainers for urgent issues

## Recognition

Contributors will be:
- Listed in the project's contributors section
- Acknowledged in release notes for significant contributions
- Invited to become maintainers for exceptional contributions

Thank you for contributing to making this Tetris game better! 🎮