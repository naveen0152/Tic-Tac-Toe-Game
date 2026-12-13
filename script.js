const tiles = document.querySelectorAll('.tile');
const statusText = document.querySelector('#statusText');
const playerX = document.querySelector('#xBox');
const playerO = document.querySelector('#oBox');
const resetGame = document.querySelector('#resetGame');

let turn = 'X';
let board = Array(9).fill('');
let isGameOn = false;
let aiThinking = false;

const winningPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

tiles.forEach((tile, idx) => {
  tile.addEventListener('click', () => handleMove(tile, idx));
});

function handleMove(tile, index) {
  if (board[index] !== '' || aiThinking) return;

  isGameOn = true;
  placeSymbol(tile, index, turn);

  if (!checkWin()) {
    switchTurn();
    aiThinking = true; // block clicks while the computer is "thinking"
    setTimeout(aiMove, 800);
  }
}

function placeSymbol(tile, index, symbol) {
  board[index] = symbol;
  tile.textContent = symbol;
  tile.style.color = symbol === 'X' ? '#00C2A8' : '#FF6B35';
}

function switchTurn() {
  turn = turn === 'X' ? 'O' : 'X';
  updateHighlight();
}

function updateHighlight() {
  playerX.classList.toggle('active', turn === 'X');
  playerO.classList.toggle('active', turn === 'O');
}

function aiMove() {
  const emptyIndices = board.map((val, idx) => val === '' ? idx : null).filter(idx => idx !== null);

  if (emptyIndices.length === 0) return;

  const randomPick = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  placeSymbol(tiles[randomPick], randomPick, turn);

  if (!checkWin()) {
    switchTurn();
    aiThinking = false;
  }
}

function checkWin() {
  for (const pattern of winningPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      endGame(`${turn} Wins 🎉`, pattern);
      return true;
    }
  }

  if (board.every(cell => cell !== '')) {
    endGame("It's a Draw 🤝");
    return true;
  }

  return false;
}

function endGame(message, highlight = []) {
  statusText.textContent = message;
  aiThinking = true;
  resetGame.style.visibility = 'visible';

  highlight.forEach(i => {
    tiles[i].style.background = '#334155';
  });
}

function setPlayer(symbol) {
  if (isGameOn) return;

  turn = symbol;
  updateHighlight();
}

resetGame.addEventListener('click', () => {
  board.fill('');
  tiles.forEach(tile => {
    tile.textContent = '';
    tile.style.background = ''; // let the CSS background and hover apply again
  });

  resetGame.style.visibility = 'hidden';
  statusText.textContent = 'Choose';
  aiThinking = false;
  isGameOn = false;
  setPlayer('X');
});
