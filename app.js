const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Markup", "None"],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "Python", "CSS", "C++"],
        answer: 2
    },
    {
        question: "JavaScript is used for?",
        options: ["Structure", "Design", "Logic", "None"],
        answer: 2
    }
];

let index = 0;
let score = 0;

const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option");
const nextBtn = document.getElementById("next");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart");

loadQuestion();

function loadQuestion() {
    questionEl.innerText = questions[index].question;

    options.forEach((btn, i) => {
        btn.innerText = questions[index].options[i];
        btn.onclick = () => checkAnswer(i);
    });
}

function checkAnswer(selected) {
    if (selected === questions[index].answer) {
        score++;
    }

    index++;

    if (index < questions.length) {
        loadQuestion();
    } else {
        questionEl.innerText = "Quiz Finished!";
        document.querySelector(".options").style.display = "none";
        nextBtn.style.display = "none";
        scoreEl.innerText = `Your Score: ${score}/${questions.length}`;
        restartBtn.style.display = "block";
    }
}

restartBtn.onclick = () => {
    index = 0;
    score = 0;
    scoreEl.innerText = "";
    document.querySelector(".options").style.display = "block";
    nextBtn.style.display = "inline-block";
    restartBtn.style.display = "none";
    loadQuestion();
};
