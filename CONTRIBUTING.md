# 🤝 Contributing to Tetris Game

Thank you for your interest in contributing to this modern Tetris game! We welcome contributions from developers of all skill levels. This project is built with Claude Code and follows modern web development best practices.

[![Contributors](https://img.shields.io/badge/Contributors-Welcome-brightgreen?style=for-the-badge)](#contributors)
[![Claude Code](https://img.shields.io/badge/Built%20with-Claude%20Code-purple?style=for-the-badge)](https://claude.ai/code)
[![Code Style](https://img.shields.io/badge/Code%20Style-ESLint%20%2B%20Prettier-blue?style=for-the-badge)](#code-style-guidelines)

## 🚀 Getting Started

### Prerequisites
- **Node.js 16+** and npm
- **Modern browser** (Chrome, Firefox, Safari, Edge)
- **Git** for version control
- **VS Code** (recommended) with ESLint extension

### 1. Fork & Clone
```bash
# Fork the repository on GitHub, then:
git clone https://github.com/yourusername/tetris.git
cd tetris

# Add upstream remote
git remote add upstream https://github.com/az9713/tetris.git
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
# Option 1: Node.js server (recommended)
npm run dev

# Option 2: Python server (alternative)
python -m http.server 8000

# Option 3: Direct file access (standalone version)
# Just open game.html in your browser
```

### 4. Verify Setup
```bash
# Run all tests
npm test

# Check code style
npm run lint

# Format code
npm run format

# Type checking
npm run typecheck
```

🎮 **Test the game**: Visit `http://localhost:8000` or open `game.html`

## 🔄 Development Workflow

### 1. Sync with Upstream
```bash
git fetch upstream
git checkout main
git merge upstream/main
```

### 2. Create Feature Branch
```bash
# Use descriptive branch names
git checkout -b feature/multiplayer-mode
git checkout -b fix/rotation-bug
git checkout -b docs/update-readme
```

### 3. Development Cycle
```bash
# Make changes to code
# Test your changes
npm run dev  # Start development server

# Run tests frequently
npm test -- --watch  # Watch mode for continuous testing

# Check code quality
npm run lint
npm run format
```

### 4. Commit Changes
Use **Conventional Commits** format:
```bash
# Examples of good commit messages:
git commit -m "feat: add multiplayer support"
git commit -m "fix: resolve piece rotation issue"
git commit -m "docs: update API documentation"
git commit -m "style: format code with prettier"
git commit -m "test: add unit tests for Board class"
git commit -m "refactor: optimize rendering performance"
```

### 5. Push and Create PR
```bash
git push origin feature/amazing-feature

# Create PR using GitHub CLI (optional)
gh pr create --title "feat: Add amazing feature" --body "Description of changes"
```

## 📋 Code Style Guidelines

### JavaScript Standards
```javascript
// ✅ Good: Modern ES6+ syntax
const tetrominoes = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
const createPiece = (type) => new Tetromino(type);

// ✅ Good: Descriptive names
const calculateDropPosition = (piece, board) => {
  // Implementation
};

// ✅ Good: JSDoc for complex functions
/**
 * Calculates the ghost piece position for preview
 * @param {Tetromino} piece - Current falling piece
 * @param {Board} board - Game board state
 * @returns {Object} Ghost piece coordinates
 */
function calculateGhostPosition(piece, board) {
  // Implementation
}

// ❌ Avoid: var, unclear names
var x = getPiecePos();  // What is x? What does getPiecePos return?
```

### Project Structure Rules
```
src/
├── classes/           # Core game classes (one per file)
│   ├── Game.js       # Main game controller
│   ├── Board.js      # Board logic and collision detection
│   └── Tetromino.js  # Individual piece management
├── constants/        # Configuration and constants
└── main.js          # Application entry point

tests/               # Jest tests (mirror src structure)
├── classes/
│   ├── Game.test.js
│   └── Board.test.js
└── setup.js        # Test configuration
```

### Code Quality Checklist
- ✅ **ES6+ Syntax**: Use modern JavaScript features
- ✅ **No `var`**: Use `const` and `let` appropriately
- ✅ **Meaningful Names**: Clear, descriptive variable/function names
- ✅ **JSDoc**: Document public methods and complex functions
- ✅ **Error Handling**: Proper try/catch for fallible operations
- ✅ **Performance**: Avoid object creation in game loops
- ✅ **Security**: Validate inputs, no eval(), secure localStorage

### Testing Requirements
```javascript
// ✅ Good test structure
describe('Tetromino', () => {
  beforeEach(() => {
    // Setup
  });

  test('should rotate piece correctly', () => {
    // Arrange
    const piece = new Tetromino('T');
    const expectedShape = [[1, 1, 1], [0, 1, 0]];
    
    // Act
    piece.rotate();
    
    // Assert
    expect(piece.getCurrentShape()).toEqual(expectedShape);
  });

  test('should handle edge cases', () => {
    // Test boundary conditions
  });
});
```

**Testing Standards:**
- 🎯 **Coverage**: Aim for 85%+ code coverage
- 🧪 **Test Types**: Unit tests for logic, integration tests for components
- 🔄 **Mocking**: Mock browser APIs (Canvas, Audio, localStorage)
- 📊 **Data-driven**: Test multiple scenarios with different inputs
- 🚨 **Error Cases**: Test both success and failure paths

## 🔍 Code Review Process

### Pull Request Requirements

#### Before Submitting
- [ ] **All tests pass**: `npm test`
- [ ] **Linting clean**: `npm run lint`
- [ ] **Code formatted**: `npm run format`
- [ ] **Type checking**: `npm run typecheck`
- [ ] **Manual testing**: Verify changes work in browser
- [ ] **Documentation updated**: README, JSDoc, etc.

#### PR Description Template
```markdown
## 🎯 What This PR Does
Brief, clear description of the changes

## 🔧 Type of Change
- [ ] 🐛 Bug fix (non-breaking change fixing an issue)
- [ ] ✨ New feature (non-breaking change adding functionality)
- [ ] 💥 Breaking change (fix/feature causing existing functionality to not work)
- [ ] 📚 Documentation update
- [ ] 🎨 Style/formatting changes
- [ ] ♻️ Code refactoring
- [ ] ⚡ Performance improvement

## 🧪 Testing
- [ ] Unit tests added/updated
- [ ] Manual testing completed
- [ ] Cross-browser testing (if UI changes)
- [ ] Mobile testing (if responsive changes)

## 📸 Screenshots (if applicable)
[Add screenshots for UI changes]

## 📋 Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Complex code has comments
- [ ] Documentation updated
- [ ] No console.log statements
- [ ] Performance impact considered
```

### Review Criteria

#### Code Quality (Required)
- ✅ **Readability**: Clear, self-documenting code
- ✅ **Maintainability**: Well-structured, modular design
- ✅ **Performance**: No unnecessary computations in game loops
- ✅ **Security**: Input validation, secure practices

#### Testing (Required)
- ✅ **Coverage**: New code has appropriate test coverage
- ✅ **Quality**: Tests are meaningful and test real functionality
- ✅ **Reliability**: Tests are stable and don't flake

#### Documentation (Required)
- ✅ **User-facing**: README updated for new features
- ✅ **Developer-facing**: JSDoc for public APIs
- ✅ **Inline**: Complex logic explained with comments

## 🐛 Issue Reporting

### Bug Reports
Use this template for bug reports:

```markdown
## 🐛 Bug Description
Clear description of what's wrong

## 🔄 Steps to Reproduce
1. Go to...
2. Click on...
3. Scroll down to...
4. See error

## ✅ Expected Behavior
What should have happened

## ❌ Actual Behavior
What actually happened

## 🖥️ Environment
- **Browser**: Chrome 91.0.4472.124
- **OS**: Windows 10 / macOS 12.0 / Ubuntu 20.04
- **Screen Size**: 1920x1080
- **Device**: Desktop / Mobile

## 📸 Screenshots
[Add screenshots if applicable]

## 🔍 Additional Context
Any other relevant information
```

### Feature Requests
Use this template for new features:

```markdown
## 🚀 Feature Request
Clear, concise description of the feature

## 💡 Motivation
Why is this feature needed? What problem does it solve?

## 📋 Detailed Description
Detailed explanation of how the feature should work

## 🎯 Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## 🛠️ Implementation Ideas
(Optional) Suggestions for how to implement this

## 📱 Additional Context
Any other relevant information, mockups, or examples
```

### Priority Labels
- 🔥 **Critical**: Game-breaking bugs
- ⚠️ **High**: Significant issues affecting gameplay
- 📝 **Medium**: Minor bugs or improvements
- 💡 **Low**: Nice-to-have features or optimizations

## 🎮 Contribution Areas

### Game Features (High Impact)
- 🎯 **New Game Modes**: Marathon, Sprint, Ultra
- 🎨 **Visual Enhancements**: Themes, particle effects, animations
- 🔊 **Audio Improvements**: Music tracks, sound customization
- 📱 **Mobile Support**: Touch controls, responsive design
- 🏆 **Scoring System**: Online leaderboards, achievements
- ⚙️ **Customization**: User preferences, key bindings

### Technical Improvements (Foundation)
- 🚀 **Performance**: Optimize rendering, reduce memory usage
- 🧪 **Testing**: Increase coverage, add integration tests
- 📚 **Documentation**: Improve guides, add tutorials
- 🔧 **Build System**: Bundle optimization, deployment automation
- ♿ **Accessibility**: Keyboard navigation, screen reader support
- 🌐 **Internationalization**: Multi-language support

### Advanced Features (Future)
- 👥 **Multiplayer**: Real-time online gameplay
- 🤖 **AI**: Computer opponents, auto-play mode
- 📊 **Analytics**: Gameplay statistics, performance metrics
- 🎭 **Customization**: Custom piece sets, board themes
- 🔌 **PWA**: Offline support, installable app

## 🏗️ Architecture & Design Principles

### Modular Design
The game follows a clean, modular architecture:

```javascript
// Each class has a single responsibility
class Game {           // Orchestrates gameplay, manages state
class Board {          // Handles piece placement, line clearing
class Tetromino {      // Individual piece logic and rotation
class Renderer {       // Canvas drawing and visual effects
class InputHandler {   // Keyboard/touch input processing
class SoundManager {   // Audio generation and playback
class ScoreManager {   // Scoring logic and persistence
```

### Design Principles
1. **Single Responsibility**: Each class has one clear purpose
2. **Dependency Injection**: Classes receive dependencies rather than creating them
3. **Event-Driven**: Use events for loose coupling between components
4. **Immutability**: Avoid mutating state where possible
5. **Performance**: Optimize for 60fps gameplay

### Adding New Features
```javascript
// Example: Adding a new piece type
// 1. Update constants
const PIECE_TYPES = ['I', 'O', 'T', 'S', 'Z', 'J', 'L', 'X']; // Add 'X'

// 2. Define shape in tetrominoShapes.js
export const SHAPES = {
  // ... existing shapes
  X: [
    [[1, 1], [1, 1], [1, 1]], // Define X-piece shape
  ]
};

// 3. Add tests
test('should create X-piece correctly', () => {
  const piece = new Tetromino('X');
  expect(piece.getType()).toBe('X');
});

// 4. Update documentation
```

## 🛠️ Development Tools & Setup

### Required Tools
| Tool | Version | Purpose |
|------|---------|----------|
| **Node.js** | 16+ LTS | JavaScript runtime |
| **npm** | 7+ | Package management |
| **Git** | 2.30+ | Version control |
| **Modern Browser** | Latest | Testing and debugging |

### Recommended IDE Setup

#### VS Code Extensions
```json
{
  "recommendations": [
    "esbenp.prettier-vscode",     // Code formatting
    "dbaeumer.vscode-eslint",     // Linting
    "ms-vscode.vscode-jest",      // Test runner
    "bradlc.vscode-tailwindcss",  // CSS IntelliSense
    "ms-vscode.live-server"       // Development server
  ]
}
```

#### VS Code Settings
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "jest.autoRun": "watch",
  "eslint.validate": ["javascript"]
}
```

### Development Environment
```bash
# Quick setup script
npm run setup  # Installs dependencies, runs initial tests

# Development commands
npm run dev      # Start development server
npm run test:watch  # Run tests in watch mode
npm run lint:watch  # Run linter in watch mode
```

### Debugging Tools
- **Chrome DevTools**: Primary debugging tool
- **VS Code Debugger**: For Node.js scripts
- **Jest Debug**: For test debugging
- **Performance Monitor**: For optimization

### Code Quality Pipeline
```bash
# Pre-commit hooks (automated)
npx husky add .husky/pre-commit "npm run lint-staged"

# CI/CD checks (GitHub Actions)
- ESLint code quality
- Jest test suite
- Build verification
- Security audit
```

## ⚡ Performance Guidelines

### Game Loop Optimization
```javascript
// ✅ Good: Reuse objects
class Game {
  constructor() {
    this.tempPosition = { x: 0, y: 0 }; // Reuse this object
  }
  
  update() {
    // ✅ Good: Modify existing object
    this.tempPosition.x = piece.x;
    this.tempPosition.y = piece.y;
    
    // ❌ Bad: Creates new object every frame
    // const position = { x: piece.x, y: piece.y };
  }
}
```

### Rendering Best Practices
```javascript
// ✅ Good: Batch canvas operations
function renderBoard(ctx, board) {
  ctx.save();
  ctx.fillStyle = '#000';
  
  // Batch all similar operations
  for (let y = 0; y < board.height; y++) {
    for (let x = 0; x < board.width; x++) {
      if (board.getCell(x, y)) {
        ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
      }
    }
  }
  
  ctx.restore();
}
```

### Memory Management
- 🔄 **Object Pooling**: Reuse objects in game loops
- 🧹 **Cleanup**: Remove event listeners and intervals
- 💾 **Cache**: Store expensive calculations
- 📊 **Profile**: Use browser dev tools to identify bottlenecks

## 🔒 Security Guidelines

### Input Validation
```javascript
// ✅ Good: Validate user input
function setPlayerName(name) {
  if (typeof name !== 'string' || name.length > 50) {
    throw new Error('Invalid player name');
  }
  // Sanitize HTML
  return name.replace(/[<>"'&]/g, (match) => {
    return {
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
      '&': '&amp;'
    }[match];
  });
}
```

### Safe Practices
- ✅ **No eval()**: Never use eval() or similar functions
- ✅ **Sanitize data**: Clean user inputs before storage
- ✅ **Secure storage**: Validate localStorage data
- ✅ **CSP**: Use Content Security Policy headers
- ✅ **HTTPS**: Always use secure connections for production

## 📚 Documentation Standards

### Code Documentation
```javascript
/**
 * Calculates the next position for a falling tetromino piece
 * @param {Tetromino} piece - The current tetromino piece
 * @param {number} deltaTime - Time elapsed since last update (ms)
 * @param {number} fallSpeed - Current fall speed (cells per second)
 * @returns {Object} New position {x, y} or null if collision detected
 * @example
 * const newPos = calculateFallPosition(currentPiece, 16, 1.5);
 * if (newPos) {
 *   piece.setPosition(newPos.x, newPos.y);
 * }
 */
function calculateFallPosition(piece, deltaTime, fallSpeed) {
  // Implementation
}
```

### Documentation Types
- 📖 **README.md**: User-facing documentation
- 👨‍💻 **CONTRIBUTING.md**: Developer guidelines (this file)
- 🔧 **CLAUDE.md**: Claude Code integration guide
- 🎮 **HOW-TO-PLAY.md**: Detailed gameplay instructions
- 📝 **CHANGELOG.md**: Version history and changes
- 🔍 **JSDoc**: Inline code documentation

## 🆘 Getting Help

### Before Asking for Help
1. 📖 **Read documentation**: Check README, CONTRIBUTING, and inline docs
2. 🔍 **Search issues**: Look for existing similar issues
3. 🧪 **Reproduce locally**: Ensure you can reproduce the problem
4. 🔬 **Debug**: Use browser dev tools and console logs

### How to Ask for Help
1. **GitHub Issues**: For bugs, feature requests, and technical questions
2. **Pull Request Comments**: For code review questions
3. **Discussions**: For general questions and ideas
4. **Claude Code**: This project integrates with Claude Code for AI assistance

### Response Times
- 🐛 **Critical bugs**: Within 24 hours
- ⚠️ **High priority**: Within 48 hours  
- 📝 **General questions**: Within 1 week

## 🏆 Recognition & Contributors

### How We Recognize Contributors
- 📝 **Contributors.md**: All contributors listed
- 📦 **Release notes**: Major contributors acknowledged
- 🎖️ **GitHub badges**: Special recognition for significant contributions
- 👑 **Maintainer status**: Top contributors invited to become maintainers

### Contribution Levels
- 🌟 **First-time contributor**: Welcome package and extra support
- 🚀 **Regular contributor**: Recognized in release notes
- 💎 **Core contributor**: Maintainer privileges and decision-making input
- 🏅 **Champion**: Project leadership and mentoring responsibilities

---

<div align="center">

**🎮 Thank you for contributing to this Tetris game! 🎮**

[![Contributors](https://contrib.rocks/image?repo=az9713/tetris)](https://github.com/az9713/tetris/graphs/contributors)

*Built with ❤️ by the community and Claude Code*

</div>