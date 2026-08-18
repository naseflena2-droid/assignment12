const playerName = document.getElementById("playerName");
const categoryMenu = document.getElementById("categoryMenu");
const difficultyOptions = document.getElementById("difficultyOptions");
const questionsNumber = document.getElementById("questionsNumber");
const startQuiz = document.getElementById("startQuiz");
const questionsContainer = document.getElementById("questionsContainer");


class Quiz {
  constructor() {
    this.playerName = "";
    this.category = "";
    this.difficulty = "";
    this.questionsNumber = 10;
    this.questions = [];
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.timeLeft = 15;
    this.timer = null;
  }
  async getQuestions() {
  const url = `https://opentdb.com/api.php?amount=${this.questionsNumber}&category=${this.category}&difficulty=${this.difficulty}`;

  const response = await fetch(url);
  const data = await response.json();

 this.questions = data.results;
}
displayQuestion() {
  const question = this.questions[this.currentQuestionIndex];

  const answers = this.getAnswers(question);

  questionsContainer.innerHTML = `
    <div class="game-card question-card">

      <div class="xp-bar-container">
        <div class="xp-bar-header">
          <span class="xp-label">
            <i class="fa-solid fa-bolt"></i> Progress
          </span>

          <span class="xp-value">
            Question ${this.currentQuestionIndex + 1}/${this.questionsNumber}
          </span>
        </div>

        <div class="xp-bar">
          <div class="xp-bar-fill" style="width: ${((this.currentQuestionIndex + 1) / this.questionsNumber) * 100}%"></div>
        </div>
      </div>

      <div class="stats-row">

        <div class="stat-badge category">
          <i class="fa-solid fa-bookmark"></i>
          <span>${question.category}</span>
        </div>

        <div class="stat-badge difficulty ${question.difficulty}">
          <i class="fa-solid fa-face-smile"></i>
          <span>${question.difficulty}</span>
        </div>

        <div class="stat-badge timer">
          <i class="fa-solid fa-stopwatch"></i>
          <span class="timer-value">15</span>s
        </div>

        <div class="stat-badge counter">
          <i class="fa-solid fa-gamepad"></i>
          <span>${this.currentQuestionIndex + 1}/${this.questionsNumber}</span>
        </div>

      </div>

      <h2 class="question-text">
        ${question.question}
      </h2>

      <div class="answers-grid">
  ${answers.map((answer, index) => `
    <button class="answer-btn" data-answer="${answer}">
      <span class="answer-key">${index + 1}</span>
      <span class="answer-text">${answer}</span>
    </button>
  `).join("")}
</div>

      <p class="keyboard-hint">
        <i class="fa-regular fa-keyboard"></i>
        Press 1-4 to select
      </p>

      <div class="score-panel">
        <div class="score-item">
          <div class="score-item-label">Score</div>
          <div class="score-item-value">${this.score}</div>
        </div>
      </div>

    </div>
  `;
  const answerButtons = document.querySelectorAll(".answer-btn");
  answerButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      quiz.checkAnswer(button.dataset.answer, button);
    });
  });
  this.startTimer();
}
getAnswers(question) {
  const answers = [
    question.correct_answer,
    ...question.incorrect_answers
  ];

  return answers.sort(() => Math.random() - 0.5);
}
startTimer() {
  clearInterval(this.timer);

  this.timeLeft = 15;

  const timerElement = document.querySelector(".timer-value");

  timerElement.textContent = this.timeLeft;

  this.timer = setInterval(() => {
  this.timeLeft--;

  timerElement.textContent = this.timeLeft;

  if (this.timeLeft === 0) {
    clearInterval(this.timer);

    questionsContainer.insertAdjacentHTML(
      "afterbegin",
      `
      <div class="time-up-message">
        <i class="fa-solid fa-clock"></i> TIME'S UP!
      </div>
      `
    );

    setTimeout(() => {
      this.currentQuestionIndex++;

      if (this.currentQuestionIndex < this.questions.length) {
        this.displayQuestion();
      } else {
        this.showResults();
      }
    }, 1000);
  }
}, 1000);
}
checkAnswer(selectedAnswer, button) {
    clearInterval(this.timer);
  const question = this.questions[this.currentQuestionIndex];

  if (selectedAnswer === question.correct_answer) {
    this.score++;
const scoreElement = document.querySelector(".score-item-value");
scoreElement.textContent = this.score;
    button.classList.add("correct");
  } else {
    button.classList.add("wrong");

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(function (btn) {
      if (btn.dataset.answer === question.correct_answer) {
        btn.classList.add("correct-reveal");
      }
    });
  }

  console.log("Score:", this.score);
  setTimeout(() => {
  this.currentQuestionIndex++;

  if (this.currentQuestionIndex < this.questions.length) {
    this.displayQuestion();
  } else {
    console.log("Quiz Finished!");
  }
}, 1000);
}
}
const quiz = new Quiz();

startQuiz.addEventListener("click", async function () {
  quiz.playerName = playerName.value;
  quiz.category = categoryMenu.value;
  quiz.difficulty = difficultyOptions.value;
  quiz.questionsNumber = Number(questionsNumber.value);

  console.log(quiz);

  await quiz.getQuestions();
  console.log(quiz.questions);
  quiz.displayQuestion();
  document.getElementById("quizOptions").style.display = "none";

});


