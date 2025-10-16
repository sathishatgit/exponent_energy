# 2048 Game

A simple and clean implementation of the popular 2048 game using HTML, CSS, and JavaScript.

## Features

✅ **Complete 2048 Game Mechanics**
- 4x4 game board (configurable)
- Tile movement in all four directions (up, down, left, right)
- Automatic tile merging when identical numbers collide
- Random tile generation (2 or 4) after each move
- Score tracking and best score persistence

✅ **Interactive GUI**
- Beautiful, responsive design
- Keyboard controls (Arrow keys or WASD)
- On-screen button controls for touch devices
- Smooth animations for tile movements and merging
- Game over and win state overlays

✅ **Game Features**
- Win condition: Reach the 2048 tile
- Game over detection when no moves are possible
- New game and restart functionality
- Continue playing after winning
- Best score saved in browser localStorage

## How to Play

1. **Objective**: Combine tiles with the same number to reach 2048!

2. **Controls**: 
   - **Keyboard**: Use arrow keys or WASD keys to move tiles
   - **Mouse**: Click the directional buttons on screen

3. **Rules**:
   - Use arrow keys to move tiles in any direction
   - When two tiles with the same number touch, they merge into one
   - After each move, a new tile (2 or 4) appears randomly
   - Try to reach 2048 to win!
   - Game ends when no more moves are possible

## Installation & Setup

1. **Download Files**: Save all files in a folder:
   - `index.html`
   - `styles.css`
   - `game.js`

2. **Run the Game**: 
   - Open `index.html` in any modern web browser
   - No additional setup or server required!

## File Structure

```
2048-game/
├── index.html      # Main HTML file
├── styles.css      # Game styling and animations
├── game.js         # Core game logic and mechanics
└── README.md       # This file
```

## Technical Implementation

### Clean & Modular Code Structure
- **Object-Oriented Design**: Single `Game2048` class containing all game logic
- **Separation of Concerns**: HTML for structure, CSS for presentation, JS for behavior
- **Functional Programming Principles**: Pure functions for game mechanics
- **Easy to Understand**: Well-commented code suitable for beginners

### Key Methods
- `initializeBoard()` - Sets up the empty game board
- `addRandomTile()` - Adds new tiles (2 or 4) randomly
- `move(direction)` - Handles tile movement and merging
- `checkGameState()` - Monitors win/lose conditions
- `updateDisplay()` - Refreshes the visual board

### Configurable Options
The game is designed to be easily configurable:
- **Board Size**: Change `this.boardSize = 4` to any size (default: 4x4)
- **Win Condition**: Modify the target number in `checkGameState()`
- **Tile Probability**: Adjust the 2 vs 4 tile spawn ratio in `addRandomTile()`

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox  
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Features Implemented

| Requirement | Status | Description |
|------------|--------|-------------|
| 4x4 Board | ✅ | Default board size with configurable option |
| Initial Tiles | ✅ | Two random tiles (2 or 4) at game start |
| Tile Movement | ✅ | All directions with keyboard/GUI controls |
| Tile Merging | ✅ | Identical tiles merge and add to score |
| New Tile Generation | ✅ | Random tile after each valid move |
| Win Condition | ✅ | Game won when 2048 tile is reached |
| Game Over | ✅ | Detected when no moves possible |
| Score Tracking | ✅ | Current score and best score persistence |
| GUI Updates | ✅ | Dynamic board updates with animations |
| Game Restart | ✅ | New game button and restart functionality |
| Modular Code | ✅ | Clean, readable, and reusable structure |

## Development Notes

This implementation focuses on:
- **Simplicity**: Easy to understand for beginners
- **Functionality**: Complete 2048 game experience  
- **Clean Code**: Well-structured and documented
- **Responsiveness**: Works on desktop and mobile devices
- **Performance**: Smooth animations and efficient rendering

Perfect for learning game development concepts or as a foundation for more advanced features!

---

**Enjoy playing 2048! 🎮**
