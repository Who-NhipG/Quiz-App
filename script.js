// const questions = [
//     {
//         question: "What does HTML stand for",
//         answers: [
//             {text: "Hyper Text Marup Language", correct: true},
//             {text: "High Transfer Machine Language", correct: false},
//             {text: "Home Tool Markup Language", correct: false},
//             {text: "Hyper Transfer Markdown Language", correct: false}
//         ]
//     },
//     {
//         question: "Which language is used for styling web pages?",
//         answers: [
//             {text: "HTML", correct: false},
//             {text: "CSS", correct: true},
//             {text: "python", correct: false},
//             {text: "C++", correct: false}
//         ]
//     },
//     {
//         question:"Which language is used to make web pages interactive?",
//         answers: [
//             {text: "SQL", coorect: false},
//             {text: "CSS", correct:false},
//             {text: "JavaScript", correct: true},
//             {text: "Photoshop", correct: false}
//         ]
//     }
// ];

// const questionElement = document.getElementById("question");
// const answerButtons = document.getElementById("answer-buttons");
// const nextButton = document.getElementById("next-btn");
// const scoreText = document.getElementById("score");

// let currentQuestionIndex = 0;
// let score = 0;

// function startQuiz() {
//     currentQuestionIndex = 0;
//     score = 0;
//     nextButton.innerText = "Next";
//     showQuestion();
// }

// function showQuestion() {
//     resetState();
//     let currentQuestion = questions[currentQuestionIndex];
//     questionElement.innerText = currentQuestion.question;

//     currentQuestion.answers.forEach(answer => {
//         const button = document.createElement("button");
//         button.innerText = answer.text;
//         button.addEventListener("click", function() {
//             selectAnswer(answer.correct);
//         });
//         answerButtons.appendChild(button);
//     });
// }

// function resetState() {
//     nextButton.style.display = "none";
//     scoreText.innerText = "";

//     while (answerButtons.firstChild) {
//         answerButtons.removeChild(answerButtons.firstChild);
//     }
// }

// function selectAnswer(correct) {
//     if (correct) {
//         score++;
//         scoreText.innerText = "Correct!";
//     } else {

//         scoreText.innerText = "Wrong!";
//     }

//     nextButton.style.display = "inline-block";

//     Array.from(answerButtons.children).forEach(button => {
//         button.disabled = true;
//     });
// }

// nextButton.addEventListener("click", function () {
//     currentQuestionIndex++;

//     if(currentQuestionIndex < questions.length) {
//         showQuestion();
//     } else {
//         questionElement.innerText = `Quiz finished! Your score: ${score}/${questions.length}`;
//         resetState();
//         nextButton.innerText = "Restart";
//         nextButton.style.display = "inline-block";

//         nextButton.onclick = function () {
//             startQuiz();
//             location.reload();
//         };
//     }
// });

// startQuiz();

const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Transfer Machine Language", correct: false },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyper Transfer Markdown Language", correct: false }
    ]
  },
  {
    question: "Which language is used for styling web pages?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "Python", correct: false },
      { text: "C++", correct: false }
    ]
  },
  {
    question: "Which language is used to make web pages interactive?",
    answers: [
      { text: "SQL", correct: false },
      { text: "CSS", correct: false },
      { text: "JavaScript", correct: true },
      { text: "Photoshop", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreText = document.getElementById("score");

let currentQuestionIndex = 0; // set index = 0, it respresent index in array
let score = 0;
let quizFinished = false; // let system know should move to next question or restart

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  quizFinished = false;
  nextButton.innerText = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();

  const currentQuestion = questions[currentQuestionIndex]; // set cq = array[0]
  questionElement.innerText = currentQuestion.question; // show the question

  currentQuestion.answers.forEach(answer => {           //show the answer
    const button = document.createElement("button");
    button.innerText = answer.text;

    button.addEventListener("click", function () {
      selectAnswer(answer.correct);
    });

    answerButtons.appendChild(button); // add button to the next page
  });
}

function resetState() {
  nextButton.style.display = "none"; //show next button after answer
  scoreText.innerText = "";

  while (answerButtons.firstChild) {  // while there is still a button inside answer Buttons
    answerButtons.removeChild(answerButtons.firstChild); //remove it
} // because if you do not remove old buttons, the new question will add more button under the old ones
}

function selectAnswer(correct) {
  if (correct) {
    score++;
    scoreText.innerText = "Correct!";
  } else {
    scoreText.innerText = "Wrong!";
  }

  Array.from(answerButtons.children).forEach(button => {
    button.disabled = true;
  }); // after show next button, disable all answer buttons

  nextButton.style.display = "inline-block";
}

function showFinalScore() {
  resetState(); 
  quizFinished = true; // stop push question and show score
  questionElement.innerText = `Quiz finished! Your score: ${score}/${questions.length}`;
  nextButton.innerText = "Restart";
  nextButton.style.display = "inline-block";
}

nextButton.addEventListener("click", function () {
  if (quizFinished) {
    startQuiz();
    return;
  }

  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    showFinalScore();
  }
});

startQuiz();