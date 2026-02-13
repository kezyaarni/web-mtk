const questions = [
    {
        question: "Tentukan persamaan lingkaran yang berpusat di P(4,3) dan berjari-jari 6!",
        options: [
            "(x - 4)² + (y - 3)² = 36",
            "(x + 4)² + (y + 3)² = 36",
            "(x - 4)² + (y - 3)² = 6",
            "(x + 4)² + (y - 3)² = 36"
        ],
        answer: 0
    },
    {
        question: "Tentukan persamaan lingkaran yang berpusat di P(5, -2) dan berjari-jari 3√2!",
        options: [
            "(x - 5)² + (y - 2)² = 18",
            "(x - 5)² + (y + 2)² = 18",
            "(x + 5)² + (y + 2)² = 18",
            "(x - 5)² + (y + 2)² = 6"
        ],
        answer: 1
    },
    {
        question: "Persamaan lingkaran berpusat di P(-1, -6) dengan jari-jari 10 adalah...",
        options: [
            "(x + 1)² + (y + 6)² = 100",
            "(x - 1)² + (y - 6)² = 100",
            "(x + 1)² + (y - 6)² = 10",
            "(x - 1)² + (y + 6)² = 100"
        ],
        answer: 0
    },
    {
    question: "Tentukan persamaan lingkaran yang berpusat di P(4,3) dan berjari-jari 6",
    options: [
      "(x + 4)^2 + (y + 3)^2 = 36",
      "(x - 4)^2 + (y - 3)^2 = 12",
      "(x - 4)^2 + (y - 3)^2 = 36",
      "(x - 6)^2 + (y - 3)^2 = 36"
    ],
    answer: 2
  },
  {
    question: "Tentukan persamaan lingkaran yang berpusat di P(5, -2) dan berjari-jari 3√2",
    options: [
      "(x - 5)^2 + (y - 2)^2 = 18",
      "(x + 5)^2 + (y - 2)^2 = 18",
      "(x - 5)^2 + (y + 2)^2 = 9",
      "(x - 5)^2 + (y + 2)^2 = 18"
    ],
    answer: 3
  },
  {
    question: "Tentukan persamaan lingkaran yang berpusat di P(-4, -3) dan berjari-jari 6√2",
    options: [
      "(x - 4)^2 + (y - 3)^2 = 72",
      "(x + 4)^2 + (y + 3)^2 = 72",
      "(x + 4)^2 + (y - 3)^2 = 36",
      "(x - 4)^2 + (y + 3)^2 = 72"
    ],
    answer: 1
  },
  {
    question: "Persamaan lingkaran yang berpusat di A(3,2) dan berjari-jari 5 adalah",
    options: [
      "(x + 3)^2 + (y + 2)^2 = 25",
      "(x - 3)^2 + (y - 2)^2 = 10",
      "(x - 3)^2 + (y - 2)^2 = 25",
      "(x - 5)^2 + (y - 2)^2 = 25"
    ],
    answer: 2
  },
  {
    question: "Tentukan persamaan lingkaran yang berpusat di P(2, -3) dan berjari-jari 4",
    options: [
      "(x + 2)^2 + (y - 3)^2 = 16",
      "(x - 2)^2 + (y - 3)^2 = 16",
      "(x - 2)^2 + (y + 3)^2 = 16",
      "(x + 2)^2 + (y + 3)^2 = 16"
    ],
    answer: 2
  }
];

let index = 0;
let score = 0;
let time = 120;
let timer;

function loadQuestion() {
    if (index >= questions.length) {
        endQuiz();
        return;
    }
    document.getElementById("question").innerText = questions[index].question;
    document.querySelectorAll(".options button").forEach((btn, i) => {
        btn.innerText = questions[index].options[i];
    });
}

function checkAnswer(choice) {
    if (choice === questions[index].answer) {
        score++;
        document.getElementById("score").innerText = "Skor: " + score;
    }
    index++;
    loadQuestion();
}

function startTimer() {
    timer = setInterval(() => {
        time--;
        document.getElementById("timer").innerText = "Waktu: " + time;
        if (time <= 0) endQuiz();
    }, 1000);
}

function endQuiz() {
    clearInterval(timer);
    document.getElementById("question").innerText =
        "⏰ Quiz selesai! Skor kamu: " + score;
    document.querySelector(".options").style.display = "none";
    document.getElementById("restartBtn").style.display = "block";
}

function restartQuiz() {
    index = 0;
    score = 0;
    time = 120;
    document.getElementById("score").innerText = "Skor: 0";
    document.getElementById("timer").innerText = "Waktu: 60";
    document.querySelector(".options").style.display = "grid";
    document.getElementById("restartBtn").style.display = "none";
    loadQuestion();
    startTimer();
}

loadQuestion();
startTimer();
