let currentQ = 0;
let answers = {};

// QUESTIONS
const questions = [
  {
    q: "Who am I to you? 💭",
    key: "relation",
    options: ["Girlfriend", "Friend", "Family"]
  },
  {
    q: "My go-to place?",
    key: "place",
    options: ["Library", "Temple", "Home"]
  },
  {
    q: "Favourite God?",
    key: "god",
    options: ["Muruga", "Shiv", "Ganesh"]
  }
];

// 🚀 START QUIZ
function startQuiz() {
  let name = document.getElementById("name").value;

  if (name === "") {
    alert("Enter your name!");
    return;
  }

  // store current user temporarily
  localStorage.setItem("username", name);

  window.location.href = "quiz.html";
}

// 📥 LOAD QUESTION
function loadQuestion() {
  let q = questions[currentQ];
  document.getElementById("questionText").innerText = q.q;

  let html = "";

  q.options.forEach(opt => {
    html += `
      <div class="card" onclick="selectOption('${q.key}','${opt}',this)">
        
        <p>${opt}</p>
      </div>
    `;
  });

  document.getElementById("options").innerHTML = html;
}

// ✅ SELECT OPTION
function selectOption(key, val, el) {
  answers[key] = val;

  document.querySelectorAll(".card").forEach(c => c.classList.remove("selected"));
  el.classList.add("selected");
}

// ➡️ NEXT QUESTION
function nextQuestion() {
  if (!answers[questions[currentQ].key]) {
    alert("Select an option!");
    return;
  }

  currentQ++;

  if (currentQ < questions.length) {
    loadQuestion();
  } else {
    finishQuiz();
  }
}

// 🎆 FINISH QUIZ (STORE ALL USERS)
function finishQuiz() {
  let name = localStorage.getItem("username");

  let newUser = {
    name: name,
    answers: answers,
    time: new Date().toLocaleString()
  };

  // 🔥 GET OLD USERS
  let allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];

  // ➕ ADD NEW USER
  allUsers.push(newUser);

  // 💾 SAVE BACK
  localStorage.setItem("allUsers", JSON.stringify(allUsers));

  // 🎬 SHOW THANK YOU
  document.getElementById("quizBox").innerHTML = `
    <h1 class="thank">🎆 THANK YOU 🎆</h1>
    
  `;

  firework();

  console.log("All Users Data:", allUsers);
}

// 🎇 FIREWORK ANIMATION
function firework() {
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particles = [];

  setInterval(() => {
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        dx: (Math.random() - 0.5) * 6,
        dy: (Math.random() - 0.5) * 6,
        life: 100
      });
    }
  }, 700);

  function animate() {
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = "gold";
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;
      p.life--;
    });

    particles = particles.filter(p => p.life > 0);

    requestAnimationFrame(animate);
  }

  animate();
}

// 🔄 AUTO LOAD QUESTION
if (document.getElementById("questionText")) {
  loadQuestion();
}