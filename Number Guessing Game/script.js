// ALL REQUIRED ELEMENTS
const userInput = document.querySelector('#guess-input');
const submitBtn = document.querySelector('.submit-btn');
const resetBtn = document.querySelector('.reset-btn');

const feedbackBox = document.querySelector('.feedback-box');
const feedbackTitle = document.querySelector('.feedback-title');
const feedbackDescription = document.querySelector('.feedback-desc');
const feedbackIcon = document.querySelector('.feedback-icon');

const sliderHandle = document.querySelector('.slider-handle');
const sliderFill = document.querySelector('.slider-fill');
const guessNumber = document.querySelector('.range-footer-guess');

const attemptCounter = document.querySelector('.attempts-value');
const attemptIcon = document.querySelector('.attempts-icon');
const badge = document.querySelector('.badge')
const badgeLogo = document.querySelector('.badge i');



// INDEPENDANT ELEMENTS
let currentAttempt = 0;
let maxAttempts = 10;
let isGameWon = false;
let randomNumber = generateRandomNumber();

// Random number generator
function generateRandomNumber() {
    return Math.floor(Math.random() * 100) + 1;
}

// Guessing Function
function checkGuess(userGuess) {

    if (userGuess === randomNumber) {

        handleWin();

    } else if (userGuess < randomNumber) {

        updateFeedback(
            "Too low!",
            `Try a higher number. The secret number is larger than ${userGuess}.`
        );

    } else {

        updateFeedback(
            "Too high!",
            `Try a lower number. The secret number is smaller than ${userGuess}.`
        );

    }

}

// Update feedback
function updateFeedback(title, description){
    feedbackTitle.textContent = title;
    feedbackDescription.textContent = description;
}

// Update slider
function updateSlider(userGuess) {
    guessNumber.textContent =  `Your Guess (${userGuess})`;
    sliderHandle.style.left = `${userGuess}%`;
}


// Update Attempts
function updateAttempts() {
    attemptCounter.textContent =
        `${currentAttempt} / ${maxAttempts}`;
}

//Handle win 
function handleWin() {

    isGameWon = true;

    badge.innerHTML = `
        <i class="fa-solid fa-star"></i>
        VICTORY STATE
    `;

    feedbackTitle.textContent =
        "Correct! 🎉";

    feedbackDescription.textContent =
        `Amazing job! The secret number was ${randomNumber}. You cracked it!`;

    userInput.disabled = true;
    submitBtn.disabled = true;

    resetBtn.textContent =
        "Play Again";

    guessNumber.textContent =
        `Your Guess (${randomNumber})`;
 
    sliderHandle.classList.add("is-won");
    badge.classList.add("is-won");
    guessNumber.classList.add("is-won");
    feedbackBox.classList.add("success");
    feedbackIcon.classList.add("success");
    attemptIcon.classList.add('is-won');
}

//Handle Lose
function handleLose() {

    feedbackTitle.textContent =
        "Game Over";

    feedbackDescription.textContent =
        `The secret number was ${randomNumber}`;

    submitBtn.disabled = true;
    userInput.disabled = true;
    
    feedbackBox.classList.add("failure");
    feedbackIcon.classList.add("failure");

}


// Submit user response
submitBtn.addEventListener("click", function () {

    let userGuess =
        Number(userInput.value);

    currentAttempt++;

    updateAttempts();

    updateSlider(userGuess);

    checkGuess(userGuess);

    if (
        currentAttempt >= maxAttempts &&
        !isGameWon
    ) {
        handleLose();
    }

});


//Reset Game 
resetBtn.addEventListener("click", function resetGame() {

    randomNumber = generateRandomNumber();

    currentAttempt = 0;
    isGameWon = false;

    userInput.value = "";

    userInput.disabled = false;
    submitBtn.disabled = false;

    attemptCounter.textContent = "0 / 10";

    guessNumber.textContent = "Your Guess";

    feedbackTitle.textContent = "Ready to Play?";
    feedbackDescription.textContent =
        "Enter a number between 1 and 100 and submit your guess.";

    badge.innerHTML = `
        <i class="fa-solid fa-bolt"></i>
        MINIMALIST PUZZLE
    `;

    sliderHandle.classList.remove("is-won");
    badge.classList.remove("is-won");
    attemptIcon.classList.remove('is-won');
    feedbackBox.classList.remove("success");
    feedbackIcon.classList.remove("success");
    guessNumber.classList.remove("is-won");
    feedbackBox.classList.remove("failure");
    feedbackIcon.classList.remove("failure");

    sliderHandle.style.left = "50%";

});