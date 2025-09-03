# 🎮 How to Play Tetris

> **Quick Start**: [Play Online Now!](https://az9713.github.io/tetris) — No installation required!

## 🎯 Game Objective
Arrange falling **Tetromino pieces** (geometric shapes made of 4 blocks) to fill complete horizontal lines. When a line is completely filled, it disappears and you score points. The game ends when pieces reach the top of the playing field.

**Your Mission**: Stack pieces efficiently, clear lines strategically, and survive as long as possible while the game speeds up!

## 🚀 Getting Started

### Option 1: Play Online (Easiest)
🌐 **[Click here to play instantly](https://az9713.github.io/tetris)** — Works on any device!

### Option 2: Play Offline
1. **Download**: Save `game.html` from the repository
2. **Open**: Double-click the file to open in your browser
3. **Play**: Works completely offline, no internet needed!

### Option 3: Development Version
1. **Clone**: `git clone https://github.com/az9713/tetris.git`
2. **Serve**: Run `npm run dev` or `python -m http.server 8000`
3. **Play**: Visit `http://localhost:8000`

### Starting Your First Game
1. **Click "Start Game"** in the center of the screen
2. **Watch the pieces fall** from the top of the 10×20 grid
3. **Use keyboard controls** to move and rotate pieces
4. **Fill complete lines** to clear them and score points!

## ⌨️ Controls

### Basic Movement
- **←** (Left Arrow): Move piece left
- **→** (Right Arrow): Move piece right  
- **↓** (Down Arrow): Soft drop (make piece fall faster)
- **↑** (Up Arrow): Rotate piece clockwise
- **Space Bar**: Hard drop (instantly drop piece to bottom)

### Game Controls
- **P**: Pause/Resume game
- **Enter**: Start new game (from menu or game over screen)
- **Escape**: Pause game

## 🧩 The Seven Tetromino Pieces

Each piece has a unique shape, color, and strategic value:

<div align="center">

| Piece | Shape | Color | Strategy Tip |
|-------|-------|-------|-------------|
| **I-piece** | ████ | 📘 Cyan | Save for Tetris clears! |
| **O-piece** | ██<br>██ | 🟡 Yellow | Great for filling gaps |
| **T-piece** |  █<br>███ | 🟣 Purple | Most versatile piece |
| **S-piece** |  ██<br>██ | 🟢 Green | Stack in S-patterns |
| **Z-piece** | ██<br> ██ | 🔴 Red | Mirror of S-piece |
| **J-piece** | █<br>███ | 🔵 Blue | Good for left corners |
| **L-piece** |   █<br>███ | 🟠 Orange | Good for right corners |

</div>

### Piece Rotation System
- Each piece can be rotated in **4 orientations** (except O-piece which looks the same)
- Rotation follows **authentic Tetris mechanics** with wall kicks
- **Wall kicks** allow pieces to "slide" into position when rotating near walls

### Next Piece Preview
- The **Next** panel shows which piece is coming next
- Use this to **plan ahead** and optimize your stacking strategy
- Advanced players can plan **2-3 moves ahead** using this information

## 🎯 Gameplay Mechanics

### Line Clearing
- **Single Line**: Clear 1 line at once
- **Double**: Clear 2 lines simultaneously  
- **Triple**: Clear 3 lines simultaneously
- **Tetris**: Clear 4 lines simultaneously (highest score!)

### Scoring System
- **Single Line**: 40 × current level
- **Double Line**: 100 × current level
- **Triple Line**: 300 × current level
- **Tetris (4 lines)**: 1200 × current level
- **Soft Drop**: 1 point per cell dropped
- **Hard Drop**: 2 points per cell dropped

### Level Progression
- **Level Up**: Every 10 lines cleared increases your level
- **Speed Increase**: Higher levels make pieces fall faster
- **More Points**: Higher levels give more points for line clears

## 🎨 Game Interface

### Main Game Area
- **Playing Field**: 10×20 grid where pieces fall and stack
- **Ghost Piece**: Faded outline showing where current piece will land
- **Grid Lines**: Help you position pieces accurately

### Information Panel
- **Next Piece**: Preview of the next piece that will fall
- **Score**: Current score points
- **Level**: Current difficulty level
- **Lines**: Total number of lines cleared

## 🏆 Strategy Tips

### Basic Strategy
1. **Keep It Low**: Try to keep the stack height as low as possible
2. **Save Space**: Leave a column open for I-pieces (for Tetris clears)
3. **Plan Ahead**: Look at the next piece to plan your placement
4. **Clear Often**: Don't let pieces stack too high

### Advanced Techniques
1. **T-Spins**: Use T-pieces in tight spaces for bonus points
2. **Combo Clears**: Clear lines consecutively for bonus points
3. **Perfect Clear**: Clear the entire board for maximum points
4. **Stacking Patterns**: Learn common stacking patterns

### Common Mistakes to Avoid
- ❌ Building too high too quickly
- ❌ Creating holes under blocks (hard to fill later)
- ❌ Not using the hold feature effectively
- ❌ Panic dropping without thinking

## 🎵 Audio & Visual Features
- **Sound Effects**: Piece movement, rotation, line clears
- **Background Music**: Continuous gameplay music
- **Visual Effects**: Smooth animations and highlights
- **Responsive Design**: Works on desktop and mobile devices

## 🔄 Game States

### Menu Screen
- Shows game title and "Start Game" button
- Displays current high score
- Clean, modern interface

### Playing State
- Active gameplay with falling pieces
- All controls responsive
- Real-time score updates

### Paused State
- Game freezes, shows "PAUSED" overlay
- Press P to resume
- Time doesn't advance

### Game Over
- Triggered when pieces reach the top
- Shows final score
- Option to restart

## 🏅 Scoring Goals

### Beginner Goals
- **Score**: Reach 1,000 points
- **Lines**: Clear 10 lines
- **Survival**: Play for 5 minutes

### Intermediate Goals  
- **Score**: Reach 10,000 points
- **Lines**: Clear 50 lines
- **Level**: Reach level 5
- **Tetris**: Achieve at least one 4-line clear

### Advanced Goals
- **Score**: Reach 100,000 points
- **Lines**: Clear 200+ lines
- **Level**: Reach level 10+
- **Mastery**: Maintain high speed gameplay

## 🛠️ Technical Notes

### Browser Compatibility
- Works in all modern browsers (Chrome, Firefox, Safari, Edge)
- No plugins or installations required
- Pure HTML5 Canvas and JavaScript

### Performance
- Smooth 60fps gameplay
- Responsive controls with minimal lag
- Optimized rendering for consistent performance

### Accessibility
- Keyboard-only controls
- High contrast colors
- Clear visual feedback

## 🎊 Have Fun!
Tetris is easy to learn but challenging to master. Start slow, focus on clearing lines consistently, and gradually work on speed and advanced techniques. The most important thing is to enjoy the classic, timeless gameplay!

**Good luck and happy stacking! 🧩**