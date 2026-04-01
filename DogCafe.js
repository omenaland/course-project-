const quizQuestions = [
    { question: "Why do dog feet smell like corn chips?", answers: ["because they eat corn chips", "because of bacteria and yeast that grow on their paws", "no, they do not smell like corn chips, they smell like popcorn"], correct: 1 },
    { question: "Which breed is historically known for being the mascot of firefighters?", answers: ["Dalmatian", "Beagle", "Bulldog"], correct: 0 },
    { question: "What breed is Scooby-Doo?", answers: ["Chihuahua", "Great Dane", "Greyhound"], correct: 1 },
    { question: "What is the most popular dog breed in the world?", answers: ["Labrador", "Poodle", "German Shepherd"], correct: 0 },
    { question: "What part of a dog's body is as unique as a human's fingerprint?", answers: ["Paws", "Tail", "Nose"], correct: 2 }
];

let currentQuestion = 0;
let score = 0;
const totalQuestions = quizQuestions.length;

window.onload = function () {
    loadQuestion();

    let clicking=document.getElementById("theme-button")
    clicking.addEventListener("click", toggleThemes);

    findFirstCorrectAnswer();
};

function loadQuestion() {

    let questionSection = document.getElementById("question-text");
    let optionsSection = document.getElementsByClassName("options")[0];
    let resultSection = document.querySelectorAll('.result')[0];

    resultSection.innerHTML = "";

    if (currentQuestion >= totalQuestions) {
        endQuiz();
        return;
    }

    let current = quizQuestions[currentQuestion];
    questionSection.textContent = (currentQuestion + 1) + ". " + current.question;

    optionsSection.innerHTML = "";
    let i = 0;
    while (i < current.answers.length) {

        if (current.answers[i] === "") {
            i++;
            continue;
        }
        const currentIndex = i;
        let button = document.createElement("button");
        button.textContent = current.answers[i];
        button.className = "w3-button w3-block w3-white w3-border w3-margin-bottom w3-round";
        button.onclick = function () {
            checkAnswer(currentIndex);
        };

        optionsSection.appendChild(button);

        i++;
    }
}

function checkAnswer(selected) {

    let current = quizQuestions[currentQuestion];

    if (selected === current.correct) {
        score++;
    } else {
    }

    currentQuestion++;

    if (currentQuestion < totalQuestions) {
        loadQuestion();
    } else {
        endQuiz();
    }
}

function calculateDiscount(score) {
    let discount = 0;

    switch (score) {
        case 5:
            discount = 50;
            break;
        case 4:
            discount = 40;
            break;
        case 3:
            discount = 30;
            break;
        default:
            discount = score * 10;
    }
        let bonusMessage = "";

    {
        let hiddenMessage; 

        if (discount >= 50) {
            hiddenMessage = "Yay, you've got the maximum discount possible! 🏆";
        } else {
            hiddenMessage = "";
        }

        bonusMessage = hiddenMessage; 
    }

    return { discount, bonusMessage }; 
}
function endQuiz() {

   let result = calculateDiscount(score);
   let discount = result.discount;
   let bonusMessage = result.bonusMessage;

    let questionSection = document.getElementById("question-text");
    let optionsSection = document.getElementsByClassName("options")[0];
    let resultSection = document.querySelectorAll('.result')[0];

    questionSection.textContent = "Quiz complete! 🐾";

    let buttons = document.querySelectorAll('.options button');
   for (let i = 0; i < buttons.length; i++) {
    buttons[i].remove();
    }

    optionsSection.innerHTML = "";

    let message = document.createElement("p");

    if (discount === 0) {
    message.innerHTML =
        "You got " + score + "/" + totalQuestions + " correct.<br>No discount this time, but you can try it next time! 🐾";
} else {
    message.innerHTML =
        "You got " + score + "/" + totalQuestions + " correct!<br>🎉 You earned a " + discount + "% discount!<br>" +
        bonusMessage;
}

    resultSection.appendChild(message);
}

function findFirstCorrectAnswer() {
    for (let i = 0; i < quizQuestions.length; i++) {
        if (quizQuestions[i].correct === 0) {
            console.log("Found a question with correct answer as the first option");
            break; 
        }
    }
}

function toggleThemes() {
    let body = document.body;
    body.classList.toggle("dark-mode");

    let button = document.getElementById("theme-button");

    if (body.classList.contains("dark-mode")) {
        button.innerText = "☀️ Light Mode";
    } else {
        button.innerText = "🌙 Dark Mode";
    }
}