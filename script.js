// Quiz Data
const quizData = {
  general: [
    {
      question: "Capital of France?",
      options: ["Paris", "London", "Berlin", "Madrid"],
      answer: "Paris"
    },
    {
      question: "2 + 2 = ?",
      options: ["3", "4", "5", "6"],
      answer: "4"
    },
    {
      question: "Which is a fruit?",
      options: ["Carrot", "Apple", "Potato", "Onion"],
      answer: "Apple"
    },
    {
      question: "Color of sky?",
      options: ["Blue", "Green", "Red", "Yellow"],
      answer: "Blue"
    },
    {
      question: "How many days in a week?",
      options: ["5", "6", "7", "8"],
      answer: "7"
    }
  ],

  science: [
    {
      question: "Water formula?",
      options: ["H2O", "CO2", "O2", "NaCl"],
      answer: "H2O"
    },
    {
      question: "Planet closest to sun?",
      options: ["Mercury", "Venus", "Earth", "Mars"],
      answer: "Mercury"
    },
    {
      question: "Gas we breathe?",
      options: ["Oxygen", "Nitrogen", "CO2", "Hydrogen"],
      answer: "Oxygen"
    },
    {
      question: "Human body has how many bones?",
      options: ["206", "300", "150", "100"],
      answer: "206"
    },
    {
      question: "Sun is a?",
      options: ["Planet", "Star", "Moon", "Comet"],
      answer: "Star"
    }
  ]
};

// Elements
const container = document.getElementById("quiz-container");
const categorySelect = document.getElementById("category");

// Load Quiz
function loadQuiz() {
  const category = categorySelect.value;
  const questions = quizData[category];

  container.innerHTML = "";

  questions.forEach((q, index) => {
    // Shuffle options
    let shuffled = [...q.options].sort(() => Math.random() - 0.5);

    const div = document.createElement("div");
    div.classList.add("question");

    let optionsHTML = "";

    shuffled.forEach(opt => {
      optionsHTML += `
        <label>
          <input type="radio" name="q${index}" value="${opt}">
          ${opt}
        </label><br>
      `;
    });

    div.innerHTML = `
      <p>${index + 1}. ${q.question}</p>
      <div class="options">${optionsHTML}</div>
    `;

    container.appendChild(div);

    // Save shuffled options for checking
    q.shuffled = shuffled;
  });
}

// Submit Quiz
function submitQuiz() {
  const category = categorySelect.value;
  const questions = quizData[category];

  let score = 0;

  questions.forEach((q, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);

    if (selected && selected.value === q.answer) {
      score++;
    }
  });

  document.getElementById("result").innerText =
    `You scored ${score}/${questions.length}`;
}

// Events
categorySelect.addEventListener("change", loadQuiz);
window.onload = loadQuiz;
