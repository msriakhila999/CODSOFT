const cells = document.querySelectorAll('.cell');
const turnText = document.getElementById('turn-text');
const resultModal = document.getElementById('result-modal');
const resultMessage = document.getElementById('result-message');
const restartBtn = document.getElementById('restart-btn');
const modalRestartBtn = document.getElementById('modal-restart-btn');
const pvpBtn = document.getElementById('pvp-btn');
const pvaBtn = document.getElementById('pva-btn');
const board = document.getElementById('board');
const boardOverlay = document.getElementById('board-overlay');
const winLine = document.getElementById('win-line');

let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = false;
let currentMode = null;

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

// Audio Context for sound synthesis
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new AudioContext();
    }
}

function playSound(type) {
    if (!audioCtx) return;
    
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(currentPlayer === 'X' ? 400 : 600, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
    } else if (type === 'win') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        osc.frequency.setValueAtTime(554.37, audioCtx.currentTime + 0.1);
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.2);
        osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.3);
        
        gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.8);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.8);
    } else if (type === 'draw') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.5);
        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.5);
    }
}

// Particle generation
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 5 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        particle.style.left = `${Math.random() * 100}%`;
        
        const duration = Math.random() * 10 + 5;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        particlesContainer.appendChild(particle);
    }
}

createParticles();

function handleCellClick(e) {
    initAudio(); // Initialize audio context on first user interaction
    if (!currentMode || !gameActive) return;

    const cell = e.target;
    const index = cell.getAttribute('data-index');

    if (gameBoard[index] !== '') return;

    makeMove(index, currentPlayer);

    if (currentMode === 'pva' && gameActive && currentPlayer === 'O') {
        setTimeout(makeComputerMove, 400);
    }
}

function makeMove(index, player) {
    gameBoard[index] = player;
    cells[index].textContent = player;
    cells[index].classList.add(player.toLowerCase());
    
    playSound('click');

    checkResult();

    if (gameActive) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateTurnIndicator();
    }
}

function makeComputerMove() {
    if (!gameActive) return;

    let moveIndex = -1;

    const findBestMove = (player) => {
        for (let i = 0; i < winningConditions.length; i++) {
            const [a, b, c] = winningConditions[i];
            if (gameBoard[a] === player && gameBoard[b] === player && gameBoard[c] === '') return c;
            if (gameBoard[a] === player && gameBoard[c] === player && gameBoard[b] === '') return b;
            if (gameBoard[b] === player && gameBoard[c] === player && gameBoard[a] === '') return a;
        }
        return -1;
    };

    moveIndex = findBestMove('O');
    
    if (moveIndex === -1) {
        moveIndex = findBestMove('X');
    }

    if (moveIndex === -1) {
        let emptyCells = [];
        gameBoard.forEach((cell, index) => {
            if (cell === '') emptyCells.push(index);
        });
        if (emptyCells.length > 0) {
            moveIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        }
    }

    if (moveIndex !== -1) {
        makeMove(moveIndex, 'O');
    }
}

function updateTurnIndicator() {
    if (!currentMode) {
        turnText.innerHTML = `Select Game Mode`;
    } else if (currentPlayer === 'X') {
        turnText.innerHTML = `Player <span class="neon-pink">X</span>'s Turn`;
    } else {
        turnText.innerHTML = `Player <span class="neon-blue">O</span>'s Turn`;
    }
}

function checkResult() {
    let roundWon = false;
    let winningLineIndex = -1;

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            roundWon = true;
            winningLineIndex = i;
            break;
        }
    }

    if (roundWon) {
        gameActive = false;
        drawWinningLine(winningConditions[winningLineIndex]);
        playSound('win');
        setTimeout(() => showModal(`${currentPlayer} Wins!`, currentPlayer), 800);
        return;
    }

    if (!gameBoard.includes('')) {
        gameActive = false;
        playSound('draw');
        setTimeout(() => showModal("It's a Draw!", 'draw'), 500);
    }
}

function drawWinningLine(winCombo) {
    const cell1 = cells[winCombo[0]];
    const cell3 = cells[winCombo[2]];

    const cell1Rect = cell1.getBoundingClientRect();
    const cell3Rect = cell3.getBoundingClientRect();
    const boardRect = board.getBoundingClientRect();

    const x1 = cell1Rect.left - boardRect.left + cell1Rect.width / 2;
    const y1 = cell1Rect.top - boardRect.top + cell1Rect.height / 2;
    const x2 = cell3Rect.left - boardRect.left + cell3Rect.width / 2;
    const y2 = cell3Rect.top - boardRect.top + cell3Rect.height / 2;

    winLine.setAttribute('x1', x1);
    winLine.setAttribute('y1', y1);
    winLine.setAttribute('x2', x1);
    winLine.setAttribute('y2', y1);

    const color = currentPlayer === 'X' ? '#ec4899' : '#3b82f6';
    winLine.setAttribute('stroke', color);
    winLine.style.filter = `drop-shadow(0 0 10px ${color})`;
    winLine.style.opacity = '1';

    setTimeout(() => {
        winLine.setAttribute('x2', x2);
        winLine.setAttribute('y2', y2);
    }, 50);
}

function showModal(message, type) {
    resultMessage.textContent = message;
    resultMessage.className = '';
    if (type === 'X') resultMessage.classList.add('win-x');
    else if (type === 'O') resultMessage.classList.add('win-o');
    else resultMessage.classList.add('draw');

    resultModal.classList.add('show');
}

function restartGame() {
    initAudio();
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = currentMode !== null;
    currentPlayer = 'X';
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o');
    });

    winLine.style.opacity = '0';
    setTimeout(() => {
        winLine.setAttribute('x1', 0);
        winLine.setAttribute('y1', 0);
        winLine.setAttribute('x2', 0);
        winLine.setAttribute('y2', 0);
    }, 300);

    resultModal.classList.remove('show');
    updateTurnIndicator();
}

function setMode(mode) {
    initAudio();
    currentMode = mode;
    boardOverlay.classList.add('hidden');
    
    if (mode === 'pvp') {
        pvpBtn.classList.add('active-mode');
        pvaBtn.classList.remove('active-mode');
    } else {
        pvaBtn.classList.add('active-mode');
        pvpBtn.classList.remove('active-mode');
    }
    
    restartGame();
}

pvpBtn.addEventListener('click', () => setMode('pvp'));
pvaBtn.addEventListener('click', () => setMode('pva'));

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);
modalRestartBtn.addEventListener('click', restartGame);

// Set initial state
updateTurnIndicator();
