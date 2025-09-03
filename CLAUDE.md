# Claude Code Configuration

This file contains configuration and commands for Claude Code integration with the Tetris project.

## Quick Commands

### Development
- **Run Tests**: `npm test`
- **Lint Code**: `npm run lint`
- **Format Code**: `npm run format`
- **Type Check**: `npm run typecheck`
- **Start Dev Server**: `npm run dev` or `python -m http.server 8000`

### Build & Deploy
- **Build**: `npm run build`
- **Preview**: `npm run preview`
- **Deploy to GitHub Pages**: `npm run deploy`

### Git Operations
- **Commit Changes**: Use conventional commit format: `git commit -m "feat: add new feature"`
- **Push to Main**: `git push origin main`
- **Create PR**: `gh pr create --title "Feature: Description" --body "Detailed description"`

## Project Structure

```
tetris/
├── src/                    # Source code
│   ├── classes/           # Game classes (Game, Board, Tetromino, etc.)
│   ├── constants/         # Game constants and configurations
│   └── main.js           # Main application entry point
├── tests/                 # Jest test files
├── docs/                  # Additional documentation
├── .github/workflows/     # GitHub Actions workflows
├── index.html            # Main game entry point (requires server)
├── game.html             # Standalone version (works offline)
├── package.json          # Dependencies and scripts
└── README.md             # Project documentation
```

## Common Tasks

### Adding a New Feature
1. Create feature branch: `git checkout -b feature/feature-name`
2. Implement feature in appropriate class files
3. Add tests in `tests/` directory
4. Run tests: `npm test`
5. Update documentation if needed
6. Commit with conventional commit format
7. Create pull request

### Debugging Game Issues
1. Use `game.html` for immediate testing (no server required)
2. Check browser console for errors
3. Use debug mode by adding `?debug=true` to URL
4. Review game state in browser developer tools

### Testing Different Browsers
- **Chrome/Edge**: Full ES6 module support
- **Firefox**: Full ES6 module support
- **Safari**: Full ES6 module support
- **File Protocol**: Use `game.html` for local testing

## Code Quality Standards

### Linting Rules
- ESLint configuration in `.eslintrc.js`
- Prettier formatting rules in `.prettierrc`
- No unused variables or imports
- Consistent indentation (2 spaces)
- Semicolons required

### Testing Requirements
- Unit tests for all game logic classes
- Minimum 80% code coverage
- Mock browser APIs (Canvas, Audio, localStorage)
- Test both success and error cases

### Commit Message Format
```
<type>(<scope>): <description>

<body>

<footer>
```

Types: feat, fix, docs, style, refactor, test, chore

### Documentation Standards
- JSDoc comments for all public methods
- README updates for new features
- HOW-TO-PLAY updates for gameplay changes
- CONTRIBUTING updates for development process changes

## Environment Setup

### Prerequisites
- Node.js 16+ and npm
- Modern browser with ES6 support
- Git for version control
- Optional: Python 3+ for simple HTTP server

### Installation
```bash
# Clone repository
git clone https://github.com/az9713/tetris.git
cd tetris

# Install dependencies
npm install

# Start development server
npm run dev
# or
python -m http.server 8000
```

### Development Workflow
1. Make changes to source files
2. Test in browser at `http://localhost:8000`
3. Run automated tests: `npm test`
4. Check code quality: `npm run lint`
5. Format code: `npm run format`
6. Commit and push changes

## Deployment

### GitHub Pages
The project includes automatic deployment to GitHub Pages via GitHub Actions.
- Deployed URL: `https://az9713.github.io/tetris`
- Triggered on push to `main` branch
- Builds and deploys both `index.html` and `game.html`

### Manual Deployment
```bash
npm run build
npm run deploy
```

## Troubleshooting

### Common Issues

**CORS Errors with ES6 Modules**
- Use `npm run dev` or `python -m http.server 8000`
- Or use `game.html` for standalone version

**Tests Failing**
- Check Node.js version (16+ required)
- Ensure all dependencies installed: `npm install`
- Clear jest cache: `npx jest --clearCache`

**Game Not Loading**
- Check browser console for errors
- Ensure canvas elements exist in HTML
- Verify ES6 module support in browser

**Audio Not Working**
- Check browser autoplay policies
- Ensure user interaction before audio starts
- Verify Web Audio API support

### Getting Help

1. Check existing documentation in `/docs`
2. Review test files for usage examples
3. Check GitHub issues for similar problems
4. Create new issue with detailed description

## Integration with Claude Code

This project is optimized for Claude Code development workflow:

- **File Structure**: Modular ES6 classes for easy navigation
- **Testing**: Jest setup with proper mocking
- **Documentation**: Comprehensive README and code comments
- **Git Workflow**: Conventional commits and GitHub integration
- **Code Quality**: ESLint and Prettier for consistent style
- **Build System**: Modern npm scripts for all tasks

### Claude Code Best Practices for This Project

1. **Use modular approach**: Each game component is a separate class
2. **Test-driven development**: Write tests for new features
3. **Documentation first**: Update docs before implementing
4. **Small commits**: Use atomic commits with clear messages
5. **Code review**: Use pull requests for significant changes

## Future Enhancements

### Planned Features
- [ ] Mobile touch controls
- [ ] High score leaderboard
- [ ] Multiplayer support
- [ ] Custom themes
- [ ] Accessibility improvements

### Architecture Improvements
- [ ] State management optimization
- [ ] Performance profiling
- [ ] Bundle size optimization
- [ ] Progressive Web App features

---

*This CLAUDE.md file helps Claude Code understand the project structure and development workflow for optimal assistance.*