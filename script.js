// ----------------- Question Bank -----------------
const questionBank = {
  "Percentages": [
    {
      question: "What is 25% of 200?",
      options: ["25", "50", "75", "100"],
      answer: "50",
      explanation: "25% of 200 = (25/100) × 200 = 50."
    },
    {
      question: "If a number increases from 200 to 250, what is the percentage increase?",
      options: ["20%", "22.5%", "25%", "30%"],
      answer: "25%",
      explanation: "Increase = 50. Percentage = (50/200) × 100 = 25%."
    },
    {
      question: "A student scored 180 marks out of 240. What is the percentage?",
      options: ["70%", "72.5%", "75%", "80%"],
      answer: "75%",
      explanation: "Percentage = (180/240) × 100 = 75%."
    }
  ],
  "Time & Work": [
    {
      question: "If A can do a job in 5 days, how many days will A and B take together if B does it in 10 days?",
      options: ["2.5", "3.33", "5", "7.5"],
      answer: "3.33",
      explanation: "A's 1-day work = 1/5, B's = 1/10. Together = 3/10 per day ⇒ 10/3 ≈ 3.33 days."
    },
    {
      question: "If 12 men can finish a work in 8 days, how many days will 6 men take?",
      options: ["8", "12", "14", "16"],
      answer: "16",
      explanation: "Work = 12 × 8 = 96 man-days. With 6 men: 96 ÷ 6 = 16 days."
    },
    {
      question: "A can complete a job in 10 days, B in 15 days. Together in how many days?",
      options: ["5", "6", "8", "10"],
      answer: "6",
      explanation: "A's 1-day work = 1/10, B's = 1/15 ⇒ Together = 1/6 ⇒ 6 days."
    }
  ],
  "Profit & Loss": [
    {
      question: "If an item is bought for ₹100 and sold for ₹120, what is the profit percentage?",
      options: ["10%", "15%", "20%", "25%"],
      answer: "20%",
      explanation: "Profit = 20. % = (20/100)×100 = 20%."
    },
    {
      question: "If cost price is ₹250 and selling price is ₹200, what is the loss %?",
      options: ["15%", "18%", "20%", "25%"],
      answer: "20%",
      explanation: "Loss = 50. % = (50/250)×100 = 20%."
    },
    {
      question: "A shopkeeper bought an article for ₹400 and sold it for ₹500. Profit %?",
      options: ["20%", "22.5%", "24%", "25%"],
      answer: "25%",
      explanation: "Profit = 100. % = (100/400)×100 = 25%."
    }
  ],
  "Number Series": [
    {
      question: "Find the missing number: 2, 4, 8, 16, ?",
      options: ["24", "30", "32", "36"],
      answer: "32",
      explanation: "Each number is multiplied by 2."
    },
    {
      question: "Find the missing number: 5, 10, 20, 40, ?",
      options: ["60", "70", "80", "100"],
      answer: "80",
      explanation: "Each term is doubled."
    },
    {
      question: "Find the missing number: 1, 4, 9, 16, ?",
      options: ["20", "24", "25", "36"],
      answer: "25",
      explanation: "These are perfect squares: 1², 2², 3², 4², 5²."
    }
  ],
  "Logical Reasoning": [
    {
      question: "Which number is odd one out: 2, 3, 5, 7, 9, 11?",
      options: ["3", "5", "9", "11"],
      answer: "9",
      explanation: "All are prime numbers except 9."
    },
    {
      question: "If CAT = 3120, then BAT = ?",
      options: ["2119", "2120", "2130", "2140"],
      answer: "2120",
      explanation: "C=3, A=1, T=20 ⇒ CAT=3120. B=2 ⇒ BAT=2120."
    },
    {
      question: "Find the next term: A, C, F, J, O, ?",
      options: ["P", "Q", "R", "U"],
      answer: "U",
      explanation: "Gap sequence: +2, +3, +4, +5 ⇒ Next +6 ⇒ U."
    }
  ]
};

// ----------------- Quiz Logic -----------------
let questions = [];
let currentQuestion = 0;
let score = 0;

function startQuiz() {
  score = 0;
  currentQuestion = 0;

  // gather selected topics
  const selectedTopics = Object.keys(questionBank);

  let pool = [];
  selectedTopics.forEach(topic => {
    if (questionBank[topic]) pool.push(...questionBank[topic]);
  });

  // 🎯 Pick 15 fresh random questions
  questions = getRandomQuestions(pool, 15);

  showQuestion();
  document.getElementById("score").innerText = "";
}

function getRandomQuestions(arr, n) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, n);
}

function showQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").innerText = `Q${currentQuestion + 1}: ${q.question}`;
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "btn btn-outline-secondary m-1";
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(opt, q);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selected, q) {
  const feedback = document.createElement("p");
  if (selected === q.answer) {
    score++;
    feedback.innerText = `✅ Correct! ${q.explanation}`;
    feedback.className = "text-success";
  } else {
    feedback.innerText = `❌ Wrong! Correct answer: ${q.answer}. ${q.explanation}`;
    feedback.className = "text-danger";
  }
  document.getElementById("options").appendChild(feedback);

  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      showQuestion();
    } else {
      document.getElementById("question").innerText = "🎉 Quiz Completed!";
      document.getElementById("options").innerHTML = "";
      document.getElementById("score").innerText = `✅ Your Score: ${score}/${questions.length}`;
      document.getElementById("score").innerHTML += `<br><button class="btn btn-primary mt-2" onclick="startQuiz()">Restart Quiz</button>`;
    }
  }, 7000);
}

// ----------------- Progress Tracker -----------------
function updateProgress() {
  const checkboxes = document.querySelectorAll("#topicList input[type='checkbox']");
  const total = checkboxes.length;
  const checked = Array.from(checkboxes).filter(cb => cb.checked).length;
  const percent = Math.round((checked / total) * 100);
  const progressBar = document.getElementById("progressBar");
  progressBar.style.width = percent + "%";
  progressBar.innerText = percent + "%";
}

function addTopic() {
  const input = document.getElementById("newTopicInput");
  const topicText = input.value.trim();
  if (topicText === "") return;

  const li = document.createElement("li");
  li.className = "list-group-item";
  li.innerHTML = `<input type="checkbox" onchange="updateProgress()"> ${topicText}`;
  document.getElementById("topicList").appendChild(li);

  input.value = "";
  updateProgress();
}
