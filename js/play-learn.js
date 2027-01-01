
// =========================================
// JIFUNZE ZANZIBAR - PLAY & LEARN
// =========================================

// Theme switch
const playPage = document.querySelector(".play-page");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

const savedTheme = localStorage.getItem("jifunze-play-theme");

if (savedTheme === "dark") {
    playPage.classList.add("dark-theme");
}

function updateThemeButton() {
    const darkMode = playPage.classList.contains("dark-theme");

    themeIcon.textContent = darkMode ? "☀️" : "🌙";
    themeLabel.textContent = darkMode ? "Light mode" : "Dark mode";
}

updateThemeButton();

themeToggle.addEventListener("click", () => {
    playPage.classList.toggle("dark-theme");

    const darkMode = playPage.classList.contains("dark-theme");
    localStorage.setItem("jifunze-play-theme", darkMode ? "dark" : "light");

    updateThemeButton();
});


// Game information
const games = {
    word: {
        title: "Word Match",
        instructions: "Select a Swahili word on the left, then choose its English meaning on the right.",
        category: "VOCABULARY",
        questions: [
            { sw: "Habari", en: "News / How are you?" },
            { sw: "Asante", en: "Thank you" },
            { sw: "Karibu", en: "Welcome" },
            { sw: "Maji", en: "Water" },
            { sw: "Chakula", en: "Food" }
        ]
    },

    sentence: {
        title: "Complete the Sentence",
        instructions: "Choose the word that correctly completes each Swahili sentence.",
        category: "SENTENCE BUILDING",
        questions: [
            {
                sentence: "Ninataka kunywa ______.",
                options: ["maji", "gari", "soko"],
                answer: "maji",
                meaning: "I want to drink water."
            },
            {
                sentence: "Ninaishi ______.",
                options: ["chakula", "Zanzibar", "kitabu"],
                answer: "Zanzibar",
                meaning: "I live in Zanzibar."
            },
            {
                sentence: "______ gani?",
                options: ["Bei", "Maji", "Chumba"],
                answer: "Bei",
                meaning: "What price?"
            },
            {
                sentence: "Soko liko ______?",
                options: ["nani", "wapi", "gani"],
                answer: "wapi",
                meaning: "Where is the market?"
            },
            {
                sentence: "Napata ______ asubuhi.",
                options: ["chai", "gari", "mlango"],
                answer: "chai",
                meaning: "I have tea in the morning."
            }
        ]
    },

    situation: {
        title: "Real Zanzibar Situations",
        instructions: "Imagine you are in Zanzibar. Choose the most suitable Swahili response.",
        category: "REAL-LIFE SWAHILI",
        questions: [
            {
                situation: "Someone greets you by saying: Habari?",
                options: ["Poa, asante.", "Bei gani?", "Nina njaa."],
                answer: "Poa, asante.",
                explanation: "Poa, asante means 'Fine, thank you.'"
            },
            {
                situation: "You enter a shop and want to ask the price.",
                options: ["Unaitwa nani?", "Bei gani?", "Unaishi wapi?"],
                answer: "Bei gani?",
                explanation: "Bei gani? means 'What is the price?'"
            },
            {
                situation: "You want to ask where the market is.",
                options: ["Soko liko wapi?", "Soko ni nani?", "Soko ni bei gani?"],
                answer: "Soko liko wapi?",
                explanation: "Soko liko wapi? means 'Where is the market?'"
            },
            {
                situation: "Someone welcomes you into their home.",
                options: ["Asante.", "Samahani.", "Hapana."],
                answer: "Asante.",
                explanation: "Asante means 'Thank you.' It is a polite response to a welcome."
            },
            {
                situation: "You want to tell someone that you are hungry.",
                options: ["Nina njaa.", "Nina maji.", "Nina chai."],
                answer: "Nina njaa.",
                explanation: "Nina njaa means 'I am hungry.'"
            }
        ]
    }
};


// Page elements
const gameCards = document.querySelectorAll(".game-card");
const gameArea = document.getElementById("gameArea");
const gameTitle = document.getElementById("gameTitle");
const gameInstructions = document.getElementById("gameInstructions");
const gameCategory = document.getElementById("gameCategory");
const gameContent = document.getElementById("gameContent");
const feedback = document.getElementById("feedback");
const questionProgress = document.getElementById("questionProgress");
const scoreDisplay = document.getElementById("scoreDisplay");
const progressBar = document.getElementById("progressBar");
const nextButton = document.getElementById("nextButton");
const restartButton = document.getElementById("restartButton");
const backToGames = document.getElementById("backToGames");

let currentGame = null;
let currentQuestion = 0;
let score = 0;
let answered = false;
let selectedSwahili = null;
let matchedWords = [];


// Open a game
gameCards.forEach(card => {
    card.addEventListener("click", () => {
        startGame(card.dataset.game);
    });
});

function startGame(gameName) {
    currentGame = gameName;
    currentQuestion = 0;
    score = 0;
    answered = false;
    selectedSwahili = null;
    matchedWords = [];

    const game = games[currentGame];

    gameTitle.textContent = game.title;
    gameInstructions.textContent = game.instructions;
    gameCategory.textContent = game.category;

    gameArea.hidden = false;
    gameArea.scrollIntoView({ behavior: "smooth", block: "start" });

    renderQuestion();
}


// Update progress and score
function updateProgress() {
    const total = games[currentGame].questions.length;
    const progress = (currentQuestion / total) * 100;

    questionProgress.textContent =
        `Question ${Math.min(currentQuestion + 1, total)} of ${total}`;

    scoreDisplay.textContent = `Score: ${score}`;
    progressBar.style.width = `${progress}%`;
}


// Show current question
function renderQuestion() {
    answered = false;
    selectedSwahili = null;
    matchedWords = [];

    feedback.textContent = "";
    feedback.className = "feedback";
    nextButton.disabled = true;
    nextButton.textContent = "Next →";

    updateProgress();

    if (currentGame === "word") {
        renderWordMatch();
    } else {
        renderMultipleChoice();
    }
}


// WORD MATCH GAME
function renderWordMatch() {
    const questions = games.word.questions;
    const shuffledEnglish = [...questions]
        .sort(() => Math.random() - 0.5);

    gameContent.innerHTML = `
        <p class="match-instruction">
            Match all five words. Each correct match earns one point.
        </p>
        <div class="match-grid">
            <div class="match-column" id="swahiliColumn"></div>
            <div class="match-column" id="englishColumn"></div>
        </div>
    `;

    const swahiliColumn = document.getElementById("swahiliColumn");
    const englishColumn = document.getElementById("englishColumn");

    questions.forEach(item => {
        const button = document.createElement("button");
        button.className = "match-option";
        button.type = "button";
        button.textContent = item.sw;
        button.dataset.word = item.sw;

        button.addEventListener("click", () => {
            selectSwahiliWord(button);
        });

        swahiliColumn.appendChild(button);
    });

    shuffledEnglish.forEach(item => {
        const button = document.createElement("button");
        button.className = "match-option";
        button.type = "button";
        button.textContent = item.en;
        button.dataset.word = item.sw;

        button.addEventListener("click", () => {
            selectEnglishWord(button);
        });

        englishColumn.appendChild(button);
    });
}

function selectSwahiliWord(button) {
    if (button.disabled) return;

    document.querySelectorAll("#swahiliColumn .match-option")
        .forEach(item => item.classList.remove("selected"));

    button.classList.add("selected");
    selectedSwahili = button.dataset.word;
}

function selectEnglishWord(button) {
    if (!selectedSwahili || button.disabled) {
        feedback.textContent = "First select a Swahili word on the left.";
        feedback.className = "feedback";
        return;
    }

    const swahiliButton = document.querySelector(
        `#swahiliColumn [data-word="${selectedSwahili}"]`
    );

    if (button.dataset.word === selectedSwahili) {
        swahiliButton.classList.remove("selected");
        swahiliButton.classList.add("correct");
        button.classList.add("correct");

        swahiliButton.disabled = true;
        button.disabled = true;

        matchedWords.push(selectedSwahili);
        score++;

        feedback.textContent = "Correct! Well done.";
        feedback.className = "feedback success";
    } else {
        swahiliButton.classList.remove("selected");
        swahiliButton.classList.add("wrong");
        button.classList.add("wrong");

        feedback.textContent = "Not quite. Try matching that word again.";
        feedback.className = "feedback error";

        setTimeout(() => {
            swahiliButton.classList.remove("wrong");
            button.classList.remove("wrong");
        }, 700);
    }

    selectedSwahili = null;
    scoreDisplay.textContent = `Score: ${score}`;

    if (matchedWords.length === games.word.questions.length) {
        answered = true;
        nextButton.disabled = false;
        nextButton.textContent = "See results →";
        feedback.textContent = "Excellent! You matched all the words.";
        feedback.className = "feedback success";
    }
}


// SENTENCE AND SITUATION GAMES
function renderMultipleChoice() {
    const question = games[currentGame].questions[currentQuestion];

    const questionText = currentGame === "sentence"
        ? question.sentence
        : question.situation;

    gameContent.innerHTML = `
        <div class="question-number">
            QUESTION ${currentQuestion + 1}
        </div>
        <div class="question-text"></div>
        <div class="answer-list"></div>
    `;

    gameContent.querySelector(".question-text").textContent = questionText;

    const answerList = gameContent.querySelector(".answer-list");

    question.options.forEach(option => {
        const button = document.createElement("button");
        button.className = "answer-option";
        button.type = "button";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(button, option);
        });

        answerList.appendChild(button);
    });
}

function checkAnswer(button, selectedAnswer) {
    if (answered) return;

    answered = true;

    const question = games[currentGame].questions[currentQuestion];
    const correct = selectedAnswer === question.answer;

    document.querySelectorAll(".answer-option").forEach(option => {
        option.disabled = true;

        if (option.textContent === question.answer) {
            option.classList.add("correct");
        }
    });

    if (correct) {
        score++;
        button.classList.add("correct");
        feedback.textContent = "Correct! " + getExplanation(question);
        feedback.className = "feedback success";
    } else {
        button.classList.add("wrong");
        feedback.textContent =
            "Not quite. The correct answer is: " +
            question.answer + ". " + getExplanation(question);

        feedback.className = "feedback error";
    }

    scoreDisplay.textContent = `Score: ${score}`;
    nextButton.disabled = false;

    if (currentQuestion === games[currentGame].questions.length - 1) {
        nextButton.textContent = "See results →";
    }
}

function getExplanation(question) {
    return question.meaning || question.explanation || "";
}


// NEXT QUESTION
nextButton.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion >= games[currentGame].questions.length) {
        showResults();
    } else {
        renderQuestion();
    }
});


// RESULTS
function showResults() {
    const total = games[currentGame].questions.length;
    const percentage = Math.round((score / total) * 100);

    let message = "Keep practising. Every attempt helps you learn.";
    let emoji = "💪";

    if (percentage === 100) {
        message = "Perfect score! Excellent work!";
        emoji = "🏆";
    } else if (percentage >= 60) {
        message = "Good work! You're making progress.";
        emoji = "🌟";
    }

    questionProgress.textContent = "Challenge completed";
    scoreDisplay.textContent = `Score: ${score} / ${total}`;
    progressBar.style.width = "100%";

    gameContent.innerHTML = `
        <div class="result-panel">
            <div class="result-emoji">${emoji}</div>
            <h3>Challenge completed!</h3>
            <p>You scored <strong>${score} out of ${total}</strong>.</p>
            <p>${message}</p>
        </div>
    `;

    feedback.textContent = "";
    nextButton.disabled = true;
    nextButton.textContent = "Completed";
}


// RESTART AND NAVIGATION
restartButton.addEventListener("click", () => {
    if (currentGame) {
        startGame(currentGame);
    }
});

backToGames.addEventListener("click", () => {
    gameArea.hidden = true;
    document.getElementById("games").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

