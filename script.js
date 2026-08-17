// ==============================
// QUIZ QUESTIONS
// ==============================

const questions = [

    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyperlink Text Management Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },

    {
        question: "Which language is used to style a website?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python"
        ],
        correct: 1
    },

    {
        question: "Which language makes a website interactive?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        correct: 2
    },

    {
        question: "Which symbol is used for an ID selector in CSS?",
        answers: [
            ".",
            "#",
            "*",
            "@"
        ],
        correct: 1
    },

    {
        question: "Which method selects an element by its ID in JavaScript?",
        answers: [
            "getElementById()",
            "selectById()",
            "findElement()",
            "getElement()"
        ],
        correct: 0
    },

    {
        question: "Which HTML tag is used to create a link?",
        answers: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        correct: 1
    },

    {
        question: "Which CSS property changes the text color?",
        answers: [
            "font-color",
            "text-color",
            "color",
            "foreground"
        ],
        correct: 2
    },

    {
        question: "Which JavaScript keyword creates a variable that cannot be reassigned?",
        answers: [
            "var",
            "let",
            "const",
            "static"
        ],
        correct: 2
    },

    {
        question: "Which HTML tag is used for the largest heading?",
        answers: [
            "<heading>",
            "<h6>",
            "<head>",
            "<h1>"
        ],
        correct: 3
    },

    {
        question: "Which browser storage method can save data even after the browser is closed?",
        answers: [
            "sessionStorage",
            "localStorage",
            "temporaryStorage",
            "browserCache"
        ],
        correct: 1
    }

];


// ==============================
// VARIABLES
// ==============================

let currentQuestion = 0;

let score = 0;


// ==============================
// HTML ELEMENTS
// ==============================

const startScreen =
    document.getElementById("startScreen");

const quizScreen =
    document.getElementById("quizScreen");

const resultScreen =
    document.getElementById("resultScreen");

const startBtn =
    document.getElementById("startBtn");

const nextBtn =
    document.getElementById("nextBtn");

const restartBtn =
    document.getElementById("restartBtn");

const questionElement =
    document.getElementById("question");

const answersElement =
    document.getElementById("answers");

const questionNumber =
    document.getElementById("questionNumber");

const scoreElement =
    document.getElementById("score");

const progressBar =
    document.getElementById("progressBar");

const finalScore =
    document.getElementById("finalScore");

const resultMessage =
    document.getElementById("resultMessage");


// ==============================
// START QUIZ
// ==============================

startBtn.addEventListener("click", () => {

    currentQuestion = 0;

    score = 0;

    startScreen.classList.add("hidden");

    resultScreen.classList.add("hidden");

    quizScreen.classList.remove("hidden");

    showQuestion();

});


// ==============================
// SHOW QUESTION
// ==============================

function showQuestion() {

    // Get current question

    const question =
        questions[currentQuestion];


    // Update question text

    questionElement.textContent =
        question.question;


    // Update question number

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;


    // Update score

    scoreElement.textContent =
        `Score: ${score}`;


    // Update progress bar

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    progressBar.style.width =
        `${progress}%`;


    // Clear previous answers

    answersElement.innerHTML = "";


    // Hide next button

    nextBtn.classList.add("hidden");


    // Create answer buttons

    question.answers.forEach((answer, index) => {

        const button =
            document.createElement("button");

        button.className = "answer-btn";

        button.textContent = answer;

        button.addEventListener(
            "click",
            () => selectAnswer(index, button)
        );

        answersElement.appendChild(button);

    });

}


// ==============================
// SELECT ANSWER
// ==============================

function selectAnswer(selectedIndex, selectedButton) {

    const question =
        questions[currentQuestion];


    // Get all answer buttons

    const buttons =
        document.querySelectorAll(".answer-btn");


    // Disable all buttons

    buttons.forEach(button => {

        button.disabled = true;

    });


    // Check answer

    if (selectedIndex === question.correct) {

        selectedButton.classList.add("correct");

        score++;

    } else {

        selectedButton.classList.add("wrong");

        // Show correct answer

        buttons[question.correct]
            .classList.add("correct");

    }


    // Update score

    scoreElement.textContent =
        `Score: ${score}`;


    // Show next button

    nextBtn.classList.remove("hidden");

}


// ==============================
// NEXT QUESTION
// ==============================

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


// ==============================
// SHOW RESULT
// ==============================

function showResult() {

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");


    finalScore.textContent =
        `${score} / ${questions.length}`;


    // Result message

    const percentage =
        (score / questions.length) * 100;


    if (percentage === 100) {

        resultMessage.textContent =
            "Perfect score! Excellent work.";

    } else if (percentage >= 60) {

        resultMessage.textContent =
            "Good job! Keep practicing.";

    } else {

        resultMessage.textContent =
            "Keep learning and try again.";

    }

}


// ==============================
// RESTART QUIZ
// ==============================

restartBtn.addEventListener("click", () => {

    currentQuestion = 0;

    score = 0;

    resultScreen.classList.add("hidden");

    quizScreen.classList.remove("hidden");

    showQuestion();

});