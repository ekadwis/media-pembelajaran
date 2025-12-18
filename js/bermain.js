const questions = [
  {
    question: "Apa saja faktor yang memengaruhi perubahan wujud benda?",
    options: ["Panas dan suhu", "Hanya kelembapan", "Waktu dan tekanan"],
    correct: 0,
  },
  {
    question: "Apa sifat utama benda padat?",
    options: [
      "Bisa berubah bentuk sesuai wadah",
      "Volumenya tetap dan bentuknya tetap",
      "Tidak dapat dipegang tetapi bisa dirasakan",
    ],
    correct: 1,
  },
  {
    question: "Apa contoh benda yang termasuk sifat benda padat?",
    options: ["Air, bensin, minyak", "Pohon, udara, awan", "Meja, buku, tas"],
    correct: 2,
  },
  {
    question: "Mengapa benda cair mudah berubah bentuk?",
    options: [
      "Karena volumenya tidak tetap",
      "Karena mengikuti wadahnya",
      "Karena menguap di udara",
    ],
    correct: 1,
  },
  {
    question: "Apa contoh benda yang memiliki sifat benda cair?",
    options: ["Buku, meja, kursi", "Minyak tanah, air, bensin", "Udara, uap air"],
    correct: 1,
  },
  {
    question: "Apa sifat utama benda gas?",
    options: [
      "Dapat dipegang secara langsung",
      "Volume dan bentuk tetap",
      "Menekan ke segala arah",
    ],
    correct: 2,
  },
  {
    question: "Apa proses yang mengubah benda cair menjadi benda padat?",
    options: ["Mencair", "Membeku", "Menyublim"],
    correct: 1,
  },
  {
    question: "Proses apa yang terjadi ketika benda gas menjadi benda cair?",
    options: ["Mencair", "Mengembun", "Menyublim"],
    correct: 1,
  },
  {
    question: "Proses perubahan wujud benda padat menjadi gas disebut?",
    options: ["Menguap", "Mengembun", "Menyublim"],
    correct: 2,
  },
  {
    question: "Proses perubahan wujud benda gas menjadi padat disebut?",
    options: ["Mengkristal", "Menguap", "Mengembun"],
    correct: 0,
  },
];
  
  let currentQuestion = 0;
  let score = 0;
  let timeLeft = 90; // 1 menit 30 detik
  
  const timerElement = document.getElementById("timer");
  const questionElement = document.getElementById("question");
  const optionsElement = document.getElementById("options");
  
  function loadQuestion() {
    const q = questions[currentQuestion];
    questionElement.textContent = q.question;
  
    // Load options
    optionsElement.innerHTML = "";
    q.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.textContent = option;
      button.onclick = () => handleAnswer(index);
      optionsElement.appendChild(button);
    });
  }
  
  function handleAnswer(selected) {
    if (selected === questions[currentQuestion].correct) {
      score += 10; // Atur nilai per pertanyaan
    }
    currentQuestion++;
    if (currentQuestion < questions.length) {
      loadQuestion();
    } else {
      endQuiz();
    }
  }
  
  function startTimer() {
    const timerInterval = setInterval(() => {
      timeLeft--;
      timerElement.textContent = `Sisa Waktu: ${Math.floor(timeLeft / 60)}:${timeLeft % 60}`;
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        endQuiz();
      }
    }, 1000);
  }
  
  function endQuiz() {
    location.href = `selesai.html?score=${score}`;
  }
  
  // Load pertanyaan pertama dan mulai timer
  loadQuestion();
  startTimer();