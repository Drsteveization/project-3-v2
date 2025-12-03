const words = ["PHONE", "PLANT", "HAPPY", "SMILE", "BRAIN", "HEART", "DREAM", "LIGHT", "MUSIC", "WATER"];

let secretWord = "";
let triesLeft = 10;
let guesses = [];
let gameOver = false;

function initGame() {
    secretWord = words[Math.floor(Math.random() * words.length)];
    triesLeft = 10;
    guesses = [];
    gameOver = false;
    document.getElementById("tries").textContent = triesLeft;
    document.getElementById("feedback").textContent = "";
    document.getElementById("message").textContent = "";
    document.getElementById("guessHistory").innerHTML = "";
    document.getElementById("guessInput").value = "";
    document.getElementById("resetBtn").style.display = "none";
}

function submitGuess() {
    if (gameOver) return;

    const guess = document.getElementById("guessInput").value.toUpperCase();
    document.getElementById("guessInput").value = "";

    if (guess.length !== 5) {
        alert("Please enter a 5-letter word!");
        return;
    }

    guesses.push(guess);
    triesLeft--;

    let feedback = "";
    let allCorrect = true;

    for (let i = 0; i < 5; i++) {
        if (guess[i] === secretWord[i]) {
            feedback += guess[i] + " ✓ ";
        } else if (secretWord.includes(guess[i])) {
            feedback += guess[i] + " ~ ";
            allCorrect = false;
        } else {
            feedback += guess[i] + " ✗ ";
            allCorrect = false;
        }
    }

    document.getElementById("feedback").textContent = "Feedback: " + feedback;
    addGuessToHistory(guess, feedback);
    document.getElementById("tries").textContent = triesLeft;

    if (allCorrect) {
        endGame(true, guess);
    } else if (triesLeft === 0) {
        endGame(false, secretWord);
    }
}

function addGuessToHistory(guess, feedback) {
    const historyDiv = document.getElementById("guessHistory");
    const guessItem = document.createElement("div");
    guessItem.className = "guess-item";
    guessItem.textContent = `${guess} - ${feedback}`;
    historyDiv.appendChild(guessItem);
}

function endGame(won, word) {
    gameOver = true;
    const messageDiv = document.getElementById("message");

    if (won) {
        messageDiv.textContent = ` You Won! The word is: ${word}`;
        messageDiv.className = "win";
    } else {
        messageDiv.textContent = ` Game Over! The word was: ${word}`;
        messageDiv.className = "lose";
    }

    document.getElementById("resetBtn").style.display = "block";
}

function resetGame() {
    initGame();
}

initGame();