/* Shared app behavior for navigation, theme, reporting and dashboard state. */
const STORAGE_KEYS = {
  theme: 'phishing-theme',
  reports: 'phishing-reports',
  quizHistory: 'phishing-quiz-history',
  leaderboard: 'phishing-leaderboard',
  completion: 'phishing-completion',
};

const trainingMilestones = ['visited-home', 'visited-learn', 'visited-simulator', 'visited-quiz', 'visited-report', 'visited-dashboard'];

const appState = {
  markVisited(page) {
    const visited = JSON.parse(localStorage.getItem(STORAGE_KEYS.completion) || '{}');
    visited[page] = true;
    localStorage.setItem(STORAGE_KEYS.completion, JSON.stringify(visited));
  },
  getVisitedCount() {
    const visited = JSON.parse(localStorage.getItem(STORAGE_KEYS.completion) || '{}');
    return trainingMilestones.filter((milestone) => visited[milestone]).length;
  },
  updateTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    const toggle = document.querySelector('[data-theme-toggle]');
    if (toggle) {
      toggle.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun me-1"></i> Light Mode' : '<i class="fa-solid fa-moon me-1"></i> Dark Mode';
    }
  },
  getTheme() {
    return localStorage.getItem(STORAGE_KEYS.theme) || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  },
  getReports() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.reports) || '[]');
  },
  saveReport(report) {
    const reports = this.getReports();
    reports.unshift(report);
    localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(reports));
  },
  getQuizHistory() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.quizHistory) || '[]');
  },
  saveQuizAttempt(attempt) {
    const history = this.getQuizHistory();
    history.unshift(attempt);
    localStorage.setItem(STORAGE_KEYS.quizHistory, JSON.stringify(history.slice(0, 25)));

    const leaderboard = JSON.parse(localStorage.getItem(STORAGE_KEYS.leaderboard) || '[]');
    leaderboard.push({ name: attempt.name, score: attempt.score, percentage: attempt.percentage, date: attempt.date });
    leaderboard.sort((a, b) => b.percentage - a.percentage || b.score - a.score);
    localStorage.setItem(STORAGE_KEYS.leaderboard, JSON.stringify(leaderboard.slice(0, 10)));
  },
  getLeaderboard() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.leaderboard) || '[]');
  },
  playTone(type = 'correct') {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      const context = new AudioContextClass();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = type === 'correct' ? 880 : 220;
      gain.gain.value = 0.05;
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.15);
      oscillator.onended = () => context.close();
    } catch (error) {
      console.warn('Audio feedback unavailable', error);
    }
  },
};

window.appState = appState;
window.STORAGE_KEYS = STORAGE_KEYS;

document.addEventListener('DOMContentLoaded', () => {
  appState.updateTheme(appState.getTheme());
  const toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      appState.updateTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  document.querySelectorAll('[data-mark-visited]').forEach((el) => {
    appState.markVisited(el.dataset.markVisited);
  });

  document.querySelectorAll('.navbar .nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      const navbar = document.querySelector('.navbar-collapse');
      if (navbar && navbar.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navbar).hide();
      }
    });
  });
});
