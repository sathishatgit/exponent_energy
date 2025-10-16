class Game2048 {
	constructor() {
		this.boardSize = 4;
		this.board = [];
		this.score = 0;
		this.bestScore = this.loadBestScore();
		this.gameWon = false;
		this.gameOver = false;
		this.initializeBoard();
		this.initializeDOM();
		this.setupEventListeners();
		this.startNewGame();
	}

	initializeBoard() {
		this.board = Array(this.boardSize)
			.fill()
			.map(() => Array(this.boardSize).fill(0));
	}

	initializeDOM() {
		this.scoreElement = document.getElementById('score');
		this.bestScoreElement = document.getElementById('best-score');
		this.gameBoard = document.getElementById('game-board');
		this.gameOverElement = document.getElementById('game-over');
		this.gameWonElement = document.getElementById('game-won');
		this.updateBestScoreDisplay();
		this.createBoardGrid();
	}

	createBoardGrid() {
		this.gameBoard.innerHTML = '';
		for (let i = 0; i < this.boardSize * this.boardSize; i++) {
			const tile = document.createElement('div');
			tile.className = 'tile';
			tile.id = `tile-${i}`;
			this.gameBoard.appendChild(tile);
		}
	}

	setupEventListeners() {
		document.addEventListener('keydown', (e) => {
			if (this.gameOver && !this.gameWon) return;
			switch (e.key) {
				case 'ArrowUp':
				case 'w':
				case 'W':
					e.preventDefault();
					this.move('up');
					break;
				case 'ArrowDown':
				case 's':
				case 'S':
					e.preventDefault();
					this.move('down');
					break;
				case 'ArrowLeft':
				case 'a':
				case 'A':
					e.preventDefault();
					this.move('left');
					break;
				case 'ArrowRight':
				case 'd':
				case 'D':
					e.preventDefault();
					this.move('right');
					break;
			}
		});
		document.getElementById('up-btn').addEventListener('click', () => this.move('up'));
		document.getElementById('down-btn').addEventListener('click', () => this.move('down'));
		document.getElementById('left-btn').addEventListener('click', () => this.move('left'));
		document.getElementById('right-btn').addEventListener('click', () => this.move('right'));
		document.getElementById('new-game-btn').addEventListener('click', () => this.startNewGame());
		document.getElementById('restart-btn').addEventListener('click', () => this.startNewGame());
		document.getElementById('restart-won-btn').addEventListener('click', () => this.startNewGame());
		document.getElementById('continue-btn').addEventListener('click', () => this.continueGame());
	}

	startNewGame() {
		this.initializeBoard();
		this.score = 0;
		this.gameWon = false;
		this.gameOver = false;
		this.gameOverElement.classList.add('hidden');
		this.gameWonElement.classList.add('hidden');
		this.addRandomTile();
		this.addRandomTile();
		this.updateDisplay();
	}

	continueGame() {
		this.gameWonElement.classList.add('hidden');
	}

	addRandomTile() {
		const emptyCells = [];
		for (let row = 0; row < this.boardSize; row++) {
			for (let col = 0; col < this.boardSize; col++) {
				if (this.board[row][col] === 0) {
					emptyCells.push({ row, col });
				}
			}
		}
		if (emptyCells.length > 0) {
			const randomIndex = Math.floor(Math.random() * emptyCells.length);
			const { row, col } = emptyCells[randomIndex];
			this.board[row][col] = Math.random() < 0.9 ? 2 : 4;
			setTimeout(() => {
				const tileElement = document.getElementById(`tile-${row * this.boardSize + col}`);
				if (tileElement) {
					tileElement.classList.add('tile-new');
					setTimeout(() => tileElement.classList.remove('tile-new'), 200);
				}
			}, 10);
		}
	}

	move(direction) {
		if (this.gameOver) return;
		let moved = false;
		const mergedCells = [];
		switch (direction) {
			case 'left':
				moved = this.moveLeft(mergedCells);
				break;
			case 'right':
				moved = this.moveRight(mergedCells);
				break;
			case 'up':
				moved = this.moveUp(mergedCells);
				break;
			case 'down':
				moved = this.moveDown(mergedCells);
				break;
		}
		if (moved) {
			this.addRandomTile();
			this.updateDisplay();
			this.checkGameState();
			mergedCells.forEach(({ row, col }) => {
				const tileElement = document.getElementById(`tile-${row * this.boardSize + col}`);
				if (tileElement) {
					tileElement.classList.add('tile-merged');
					setTimeout(() => tileElement.classList.remove('tile-merged'), 200);
				}
			});
		}
	}

	moveLeft(mergedCells) {
		let moved = false;
		for (let row = 0; row < this.boardSize; row++) {
			const rowArray = this.board[row].filter((val) => val !== 0);
			for (let i = 0; i < rowArray.length - 1; i++) {
				if (rowArray[i] === rowArray[i + 1]) {
					rowArray[i] *= 2;
					this.score += rowArray[i];
					rowArray.splice(i + 1, 1);
					mergedCells.push({ row, col: i });
				}
			}
			while (rowArray.length < this.boardSize) {
				rowArray.push(0);
			}
			for (let col = 0; col < this.boardSize; col++) {
				if (this.board[row][col] !== rowArray[col]) {
					moved = true;
				}
				this.board[row][col] = rowArray[col];
			}
		}
		return moved;
	}

	moveRight(mergedCells) {
		let moved = false;
		for (let row = 0; row < this.boardSize; row++) {
			const rowArray = this.board[row].filter((val) => val !== 0);
			for (let i = rowArray.length - 1; i > 0; i--) {
				if (rowArray[i] === rowArray[i - 1]) {
					rowArray[i] *= 2;
					this.score += rowArray[i];
					rowArray.splice(i - 1, 1);
					mergedCells.push({ row, col: this.boardSize - 1 - (rowArray.length - 1 - i) });
					i--;
				}
			}
			while (rowArray.length < this.boardSize) {
				rowArray.unshift(0);
			}
			for (let col = 0; col < this.boardSize; col++) {
				if (this.board[row][col] !== rowArray[col]) {
					moved = true;
				}
				this.board[row][col] = rowArray[col];
			}
		}
		return moved;
	}

	moveUp(mergedCells) {
		let moved = false;
		for (let col = 0; col < this.boardSize; col++) {
			const colArray = [];
			for (let row = 0; row < this.boardSize; row++) {
				if (this.board[row][col] !== 0) {
					colArray.push(this.board[row][col]);
				}
			}
			for (let i = 0; i < colArray.length - 1; i++) {
				if (colArray[i] === colArray[i + 1]) {
					colArray[i] *= 2;
					this.score += colArray[i];
					colArray.splice(i + 1, 1);
					mergedCells.push({ row: i, col });
				}
			}
			while (colArray.length < this.boardSize) {
				colArray.push(0);
			}
			for (let row = 0; row < this.boardSize; row++) {
				if (this.board[row][col] !== colArray[row]) {
					moved = true;
				}
				this.board[row][col] = colArray[row];
			}
		}
		return moved;
	}

	moveDown(mergedCells) {
		let moved = false;
		for (let col = 0; col < this.boardSize; col++) {
			const colArray = [];
			for (let row = 0; row < this.boardSize; row++) {
				if (this.board[row][col] !== 0) {
					colArray.push(this.board[row][col]);
				}
			}
			for (let i = colArray.length - 1; i > 0; i--) {
				if (colArray[i] === colArray[i - 1]) {
					colArray[i] *= 2;
					this.score += colArray[i];
					colArray.splice(i - 1, 1);
					mergedCells.push({ row: this.boardSize - 1 - (colArray.length - 1 - i), col });
					i--;
				}
			}
			while (colArray.length < this.boardSize) {
				colArray.unshift(0);
			}
			for (let row = 0; row < this.boardSize; row++) {
				if (this.board[row][col] !== colArray[row]) {
					moved = true;
				}
				this.board[row][col] = colArray[row];
			}
		}
		return moved;
	}

	updateDisplay() {
		this.scoreElement.textContent = this.score;
		if (this.score > this.bestScore) {
			this.bestScore = this.score;
			this.saveBestScore();
			this.updateBestScoreDisplay();
		}
		for (let row = 0; row < this.boardSize; row++) {
			for (let col = 0; col < this.boardSize; col++) {
				const tileElement = document.getElementById(`tile-${row * this.boardSize + col}`);
				const value = this.board[row][col];
				tileElement.className = 'tile';
				if (value === 0) {
					tileElement.textContent = '';
				} else {
					tileElement.textContent = value;
					tileElement.classList.add(`tile-${value}`);
				}
			}
		}
	}

	checkGameState() {
		if (!this.gameWon) {
			for (let row = 0; row < this.boardSize; row++) {
				for (let col = 0; col < this.boardSize; col++) {
					if (this.board[row][col] === 2048) {
						this.gameWon = true;
						this.gameWonElement.classList.remove('hidden');
						return;
					}
				}
			}
		}
		if (this.isBoardFull() && !this.canMove()) {
			this.gameOver = true;
			this.gameOverElement.classList.remove('hidden');
		}
	}

	isBoardFull() {
		for (let row = 0; row < this.boardSize; row++) {
			for (let col = 0; col < this.boardSize; col++) {
				if (this.board[row][col] === 0) {
					return false;
				}
			}
		}
		return true;
	}

	canMove() {
		for (let row = 0; row < this.boardSize; row++) {
			for (let col = 0; col < this.boardSize - 1; col++) {
				if (this.board[row][col] === this.board[row][col + 1]) {
					return true;
				}
			}
		}
		for (let col = 0; col < this.boardSize; col++) {
			for (let row = 0; row < this.boardSize - 1; row++) {
				if (this.board[row][col] === this.board[row + 1][col]) {
					return true;
				}
			}
		}
		return false;
	}

	saveBestScore() {
		localStorage.setItem('2048-best-score', this.bestScore.toString());
	}

	loadBestScore() {
		const saved = localStorage.getItem('2048-best-score');
		return saved ? parseInt(saved, 10) : 0;
	}

	updateBestScoreDisplay() {
		this.bestScoreElement.textContent = this.bestScore;
	}
}

document.addEventListener('DOMContentLoaded', () => {
	new Game2048();
});