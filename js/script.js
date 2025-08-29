const timerElement = document.getElementById('timer');
let timeLeft = 300;
let timerInterval;

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `Time left: ${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')} `;
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.innerText = formatTime(timeLeft);
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

const movesElement = document.getElementById('moves-count');
const scoreElement = document.getElementById('score-count');

let moves = 0;
let matches = 0;
const totalPairs = 6;

let imageUrls = [
    'images/cssicon.png',
    'images/html5icon.png',
    'images/htmlicon.png',
    'images/jsicon.png',
    'images/nodejsicon.png',
    'images/reacticon.png'
];
imageUrls = imageUrls.concat(imageUrls); 

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

const cards = document.querySelectorAll('.card');
const resultElement = document.getElementById('result');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let gameStarted = false;

function initializeGame() {
    shuffle(imageUrls);
    cards.forEach((card, index) => {
        card.querySelector('.back img').src = imageUrls[index];
        card.classList.remove('flipped');
        card.addEventListener('click', flipCard);
    });
    timeLeft = 300;
    timerElement.innerText = formatTime(timeLeft);
    moves = 0;
    movesElement.innerText = `Moves: ${moves}`;
    matches = 0;
    scoreElement.innerText = `Score: ${matches}`;
    firstCard = null;
    secondCard = null;
    lockBoard = false;
    gameStarted = false;
    resultElement.style.display = 'none';
    startBtn.disabled = false;
    restartBtn.disabled = true;
    clearInterval(timerInterval);
}
function flipCard() {
    if (!gameStarted || lockBoard || this === firstCard || this.classList.contains('flipped')) return;
    this.classList.add('flipped');
    if (!firstCard) {
        firstCard = this;
    } else {
        secondCard = this;
        moves++;
        movesElement.innerText = `Moves: ${moves}`;
        lockBoard = true;
        checkForMatch();
    }
}
function checkForMatch() {
    const firstImg = firstCard.querySelector('.back img').src;
    const secondImg = secondCard.querySelector('.back img').src;

    if (firstImg === secondImg) {
        matches++;
        scoreElement.innerText = `Score: ${matches}`;
        resetCards();
        if (matches === totalPairs) {
            endGame();
        }
    } else {
        setTimeout(() => {
            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');
            resetCards();
        }, 1000);
    }
}
function resetCards() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}
const scoreText = document.getElementById('score-text');
const starsElement = document.getElementById('stars');

function endGame() {
    clearInterval(timerInterval);
    resultElement.style.display = 'block';
    
    startBtn.disabled = true;
    restartBtn.disabled = true;
    let message = `Score: ${matches}/${totalPairs}. Moves: ${moves}.`;
    let stars = 0;
    if (matches === totalPairs) {
        const minMoves = totalPairs;
        const extraMoves = moves - minMoves;
        stars = 5 - Math.floor(extraMoves / 2);
        stars = Math.max(0, Math.min(5, stars));
        message += ` Completed!`;
    } else {
        message += ` Time's up or incomplete.`;
    }
    scoreText.innerText = message;
    starsElement.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const star = document.createElement('i');
        star.classList.add('fa-star');
        if (i < stars) {
            star.classList.add('fas');
        } else {
            star.classList.add('far');
        }
        starsElement.appendChild(star);
    }
    cards.forEach(card => card.removeEventListener('click', flipCard));
}
startBtn.addEventListener('click', () => {
    if (!gameStarted) {
        gameStarted = true;
        startBtn.disabled = true;
        restartBtn.disabled = false;
        startTimer();
    }
});

function restartGame() {
    initializeGame();
}

const playAgainBtn = document.getElementById('play-again-btn');

restartBtn.addEventListener('click', restartGame);
playAgainBtn.addEventListener('click', restartGame);

initializeGame();