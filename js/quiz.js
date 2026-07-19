/* Dynamic phishing awareness quiz with timer, scoring, certificate, and leaderboard. */
const quizQuestions = [
  {
    question: 'Which detail is the strongest sign of a phishing email?',
    options: ['Clear company branding', 'Sender domain mismatch', 'Professional layout', 'Signed attachment'],
    correct: 1,
    explanation: 'A domain mismatch is one of the fastest ways to detect spoofing.'
  },
  {
    question: 'What should you do before clicking a link in an email?',
    options: ['Open it quickly to avoid missing the offer', 'Hover over the link and inspect the URL', 'Forward it to everyone', 'Reply with your password'],
    correct: 1,
    explanation: 'Hovering reveals the real destination before you open it.'
  },
  {
    question: 'What does MFA help protect against?',
    options: ['Poor spelling', 'Reused passwords', 'Traffic jams', 'Increased screen brightness'],
    correct: 1,
    explanation: 'Multi-factor authentication makes stolen passwords less useful.'
  },
  {
    question: 'Which message is most likely to be phishing?',
    options: ['Your invoice has been processed', 'You have 24 hours to verify your account', 'Monthly newsletter', 'Policy update from HR portal'],
    correct: 1,
    explanation: 'Urgency is a common manipulation tactic in phishing campaigns.'
  },
  {
    question: 'What is smishing?',
    options: ['Phishing through SMS text messages', 'Phishing through video calls', 'Phishing through calendar invites', 'A password reset feature'],
    correct: 0,
    explanation: 'Smishing uses text messages to trick victims into clicking malicious links.'
  },
  {
    question: 'Which password practice is safest?',
    options: ['Using one password everywhere', 'Changing one character each month', 'Using a password manager with unique passwords', 'Sharing passwords with coworkers'],
    correct: 2,
    explanation: 'Unique credentials stored in a password manager reduce risk across accounts.'
  },
  {
    question: 'What should you check in a suspicious website address?',
    options: ['Domain spelling and subdomain tricks', 'Only the logo', 'The number of images', 'The page font size'],
    correct: 0,
    explanation: 'Attackers often use lookalike domains, hyphens, and misleading subdomains.'
  },
  {
    question: 'Which attachment is most suspicious?',
    options: ['Monthly report.pdf', 'Invoice.pdf', 'Picture.jpg', 'Password_Reset.zip'],
    correct: 3,
    explanation: 'Unexpected compressed files can hide malware or credential theft tools.'
  },
  {
    question: 'What is spear phishing?',
    options: ['Random spam sent to everyone', 'Targeted phishing aimed at a specific person or role', 'A secure email service', 'A browser warning'],
    correct: 1,
    explanation: 'Spear phishing is highly personalized and often more convincing.'
  },
  {
    question: 'What is the best response to a suspected phishing email?',
    options: ['Delete it after forwarding to friends', 'Ignore all future alerts', 'Report it through the official security channel', 'Reply with a warning'],
    correct: 2,
    explanation: 'Reporting helps the security team protect others and block the campaign.'
  }
];

const quizState = {
  currentIndex: 0,
  answers: Array(quizQuestions.length).fill(null),
  remainingSeconds: 600,
  timerId: null,
  completed: false,
};

function getQuizContainer() {
  return document.getElementById('quiz-app');
}

function saveAttempt(score, percentage, passed) {
  const nameInput = document.getElementById('quiz-user-name');
  const name = (nameInput?.value || 'Anonymous').trim() || 'Anonymous';
  const attempt = {
    name,
    score,
    percentage,
    passed,
    date: new Date().toLocaleString(),
  };
  window.appState.saveQuizAttempt(attempt);
  return attempt;
}

function startTimer() {
  clearInterval(quizState.timerId);
  quizState.timerId = setInterval(() => {
    if (quizState.completed) {
      clearInterval(quizState.timerId);
      return;
    }
    quizState.remainingSeconds -= 1;
    renderTimer();
    if (quizState.remainingSeconds <= 0) {
      finishQuiz(true);
    }
  }, 1000);
}

function renderTimer() {
  const timer = document.getElementById('quiz-timer');
  if (!timer) return;
  const minutes = String(Math.floor(quizState.remainingSeconds / 60)).padStart(2, '0');
  const seconds = String(quizState.remainingSeconds % 60).padStart(2, '0');
  timer.textContent = `${minutes}:${seconds}`;
}

function renderQuestion() {
  const container = getQuizContainer();
  if (!container) return;
  const question = quizQuestions[quizState.currentIndex];
  const selected = quizState.answers[quizState.currentIndex];
  const progress = ((quizState.currentIndex + 1) / quizQuestions.length) * 100;

  container.innerHTML = `
    <div class="d-flex justify-content-between align-items-center gap-3 mb-3">
      <span class="badge badge-soft rounded-pill px-3 py-2">Question ${quizState.currentIndex + 1} of ${quizQuestions.length}</span>
      <span class="badge text-bg-dark rounded-pill px-3 py-2">Time Left: <span id="quiz-timer"></span></span>
    </div>
    <div class="progress mb-4"><div class="progress-bar" style="width:${progress}%"></div></div>
    <h4 class="mb-4">${question.question}</h4>
    <div class="row g-3" id="question-options">
      ${question.options.map((option, index) => `
        <div class="col-12">
          <label class="quiz-option d-flex align-items-start gap-3 ${selected === index ? 'border border-primary' : ''}" data-option="${index}">
            <input class="form-check-input mt-1" type="radio" name="quiz-option" ${selected === index ? 'checked' : ''}>
            <div>
              <div class="fw-semibold">${option}</div>
            </div>
          </label>
        </div>
      `).join('')}
    </div>
    <div class="d-flex flex-wrap gap-2 justify-content-between mt-4">
      <button class="btn btn-outline-light" id="prev-question" ${quizState.currentIndex === 0 ? 'disabled' : ''}><i class="fa-solid fa-arrow-left me-1"></i>Previous Question</button>
      <div class="d-flex gap-2">
        <button class="btn glow-btn" id="next-question">${quizState.currentIndex === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'} <i class="fa-solid fa-arrow-right ms-1"></i></button>
      </div>
    </div>
  `;

  renderTimer();
  bindQuestionEvents();
}

function bindQuestionEvents() {
  const options = document.querySelectorAll('[data-option]');
  options.forEach((option) => {
    option.addEventListener('click', () => {
      const index = Number(option.dataset.option);
      quizState.answers[quizState.currentIndex] = index;
      window.appState.playTone('correct');
      renderQuestion();
    });
  });

  document.getElementById('prev-question')?.addEventListener('click', () => {
    quizState.currentIndex = Math.max(0, quizState.currentIndex - 1);
    renderQuestion();
  });

  document.getElementById('next-question')?.addEventListener('click', () => {
    if (quizState.currentIndex === quizQuestions.length - 1) {
      finishQuiz(false);
    } else {
      quizState.currentIndex += 1;
      renderQuestion();
    }
  });
}

function calculateScore() {
  let score = 0;
  quizQuestions.forEach((question, index) => {
    if (quizState.answers[index] === question.correct) {
      score += 1;
    }
  });
  const percentage = Math.round((score / quizQuestions.length) * 100);
  return { score, percentage };
}

function showReview(scoreData, passed, attempt) {
  const container = getQuizContainer();
  if (!container) return;

  const reviewCards = quizQuestions.map((question, index) => {
    const selected = quizState.answers[index];
    const correct = question.correct;
    const isCorrect = selected === correct;
    return `
      <div class="card mb-3">
        <div class="card-body">
          <div class="d-flex justify-content-between gap-3 flex-wrap">
            <h6 class="mb-2">Q${index + 1}. ${question.question}</h6>
            <span class="badge ${isCorrect ? 'text-bg-success' : 'text-bg-danger'}">${isCorrect ? 'Correct' : 'Incorrect'}</span>
          </div>
          <p class="mb-1"><strong>Your answer:</strong> ${question.options[selected] || 'Not answered'}</p>
          <p class="mb-1"><strong>Correct answer:</strong> ${question.options[correct]}</p>
          <p class="mb-0 text-muted">${question.explanation}</p>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="text-center mb-4">
      <div class="display-5 fw-bold mb-2">${scoreData.percentage}%</div>
      <p class="lead mb-2">You scored ${scoreData.score} out of ${quizQuestions.length}. ${passed ? 'You passed the quiz.' : 'You did not reach the passing threshold.'}</p>
      <div class="d-flex justify-content-center gap-2 flex-wrap">
        <span class="badge ${passed ? 'badge-score' : 'text-bg-danger'} px-3 py-2">${passed ? 'Pass' : 'Fail'}</span>
        <span class="badge text-bg-secondary px-3 py-2">Attempted by ${attempt.name}</span>
      </div>
    </div>
    <div class="row g-3 mb-4">
      <div class="col-12 col-md-4"><div class="card"><div class="card-body text-center"><h5>${scoreData.score}</h5><p class="mb-0 text-muted">Correct Answers</p></div></div></div>
      <div class="col-12 col-md-4"><div class="card"><div class="card-body text-center"><h5>${scoreData.percentage}%</h5><p class="mb-0 text-muted">Percentage</p></div></div></div>
      <div class="col-12 col-md-4"><div class="card"><div class="card-body text-center"><h5>${passed ? 'Yes' : 'No'}</h5><p class="mb-0 text-muted">Pass Status</p></div></div></div>
    </div>
    ${passed ? `<div id="certificate-area" class="certificate-preview rounded-4 p-4 p-md-5 mb-4 text-center">
      <p class="text-uppercase fw-bold mb-2">Certificate of Completion</p>
      <h2 class="fw-bold">Phishing Awareness Training</h2>
      <p class="mb-1">Presented to</p>
      <h3 class="fw-bold mb-3">${attempt.name}</h3>
      <p class="mb-1">for successfully completing the phishing awareness quiz with a score of ${scoreData.percentage}%.</p>
      <p class="small mb-0">Issued on ${attempt.date}</p>
    </div>` : ''}
    <div class="d-flex flex-wrap gap-2 mb-4 justify-content-center">
      ${passed ? '<button class="btn glow-btn" id="download-certificate"><i class="fa-solid fa-file-pdf me-1"></i>Download Certificate as PDF</button>' : ''}
      <button class="btn btn-outline-light" id="restart-quiz">Restart Quiz</button>
    </div>
    <h4 class="mb-3">Answer Review</h4>
    ${reviewCards}
  `;

  document.getElementById('restart-quiz')?.addEventListener('click', resetQuiz);
  document.getElementById('download-certificate')?.addEventListener('click', downloadCertificate);
}

function downloadCertificate() {
  const certificate = document.getElementById('certificate-area');
  if (!certificate) return;
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
  script.onload = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('landscape');
    doc.setFillColor(255, 249, 238);
    doc.rect(0, 0, 297, 210, 'F');
    doc.setFontSize(24);
    doc.text('Certificate of Completion', 148, 45, { align: 'center' });
    doc.setFontSize(18);
    doc.text('Phishing Awareness Training', 148, 62, { align: 'center' });
    doc.setFontSize(16);
    doc.text(`Awarded to ${document.getElementById('quiz-user-name')?.value || 'Anonymous'}`, 148, 92, { align: 'center' });
    doc.setFontSize(14);
    doc.text('For successfully completing the phishing awareness quiz', 148, 108, { align: 'center' });
    doc.text(`Score: ${calculateScore().percentage}%`, 148, 124, { align: 'center' });
    doc.save('phishing-awareness-certificate.pdf');
  };
  document.body.appendChild(script);
}

function finishQuiz(autoFinish) {
  if (quizState.completed) return;
  quizState.completed = true;
  clearInterval(quizState.timerId);
  const scoreData = calculateScore();
  const passed = scoreData.percentage >= 70;
  const attempt = saveAttempt(scoreData.score, scoreData.percentage, passed);
  if (passed) {
    window.appState.playTone('correct');
    window.appState.markVisited('visited-quiz');
  } else {
    window.appState.playTone('wrong');
  }
  showReview(scoreData, passed, attempt);
  const summary = document.getElementById('quiz-summary');
  if (summary) {
    summary.textContent = autoFinish ? 'Time expired. Review your answers below.' : 'Quiz completed. Review your answers below.';
  }
}

function resetQuiz() {
  quizState.currentIndex = 0;
  quizState.answers = Array(quizQuestions.length).fill(null);
  quizState.remainingSeconds = 600;
  quizState.completed = false;
  document.getElementById('quiz-summary')?.removeAttribute('class');
  renderQuestion();
  startTimer();
}

document.addEventListener('DOMContentLoaded', () => {
  const host = document.getElementById('quiz-app');
  if (!host) return;
  resetQuiz();
});
