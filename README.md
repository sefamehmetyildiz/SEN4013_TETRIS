# Tetris Game

A modern, web-based Tetris game built with HTML5 Canvas and JavaScript. Features classic Tetris gameplay with smooth animations, sound effects, and a responsive design.

## Features

- 🎮 Classic Tetris gameplay with all 7 tetromino pieces
- 🎵 Sound effects and background music
- 📱 Responsive design that works on desktop and mobile
- 💾 High score persistence using localStorage
- ⚡ Smooth animations and visual effects
- 🎯 Progressive difficulty with increasing levels
- ⏸️ Pause functionality

## Controls

- **←/→ Arrow Keys**: Move piece left/right
- **↑ Arrow Key**: Rotate piece clockwise
- **↓ Arrow Key**: Soft drop (faster fall)
- **Space**: Hard drop (instant fall)
- **P**: Pause/Resume game

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/tetris-game.git
   cd tetris-game
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and go to `http://localhost:8080`

## Scripts

- `npm run start` - Serve the game in production mode
- `npm run dev` - Start development server with live reload
- `npm run test` - Run test suite
- `npm run lint` - Check code style with ESLint
- `npm run format` - Format code with Prettier
- `npm run build` - Build for production (runs lint and test)

## Game Rules

- Fill horizontal lines to clear them and earn points
- Game speeds up as you progress through levels
- Game ends when pieces reach the top of the board
- Scoring:
  - Single line: 40 × level
  - Double line: 100 × level  
  - Triple line: 300 × level
  - Tetris (4 lines): 1200 × level

## Project Structure

```
tetris-game/
├── index.html              # Main HTML file
├── src/
│   ├── main.js             # Application entry point
│   ├── styles.css          # Styling
│   ├── classes/            # Game classes
│   │   ├── Game.js         # Main game controller
│   │   ├── Board.js        # Game board logic
│   │   ├── Tetromino.js    # Tetromino piece logic
│   │   ├── TetrominoFactory.js
│   │   ├── Renderer.js     # Canvas rendering
│   │   ├── InputHandler.js # Input management
│   │   ├── SoundManager.js # Audio management
│   │   └── ScoreManager.js # Scoring and persistence
│   ├── utils/              # Utility functions
│   └── constants/          # Game constants
├── assets/
│   ├── sounds/             # Sound effects
│   └── images/             # Images and sprites
├── tests/                  # Test files
├── docs/                   # Documentation
└── .github/
    └── workflows/          # GitHub Actions
```

## Development

This project uses:
- **ESLint** for code linting
- **Prettier** for code formatting
- **Jest** for testing
- **GitHub Actions** for CI/CD with Claude Code integration

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and commit: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for detailed contribution guidelines.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Screenshots

![Game Screenshot](docs/screenshot.png)

## Acknowledgments

- Classic Tetris game mechanics
- Modern web development best practices
- HTML5 Canvas API for rendering

---

Built with ❤️ and Claude Code