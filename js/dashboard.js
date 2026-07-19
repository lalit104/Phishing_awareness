/* Dashboard summary built from localStorage data. */
function calculateCompletion() {
  const visited = JSON.parse(localStorage.getItem(window.STORAGE_KEYS.completion) || '{}');
  const total = 6;
  const score = Object.values(visited).filter(Boolean).length;
  return Math.round((score / total) * 100);
}

function renderDashboard() {
  const attempts = window.appState.getQuizHistory();
  const reports = window.appState.getReports();
  const leaderboard = window.appState.getLeaderboard();
  const highestScore = attempts.length ? Math.max(...attempts.map((item) => item.percentage)) : 0;
  const attemptsCount = attempts.length;
  const completion = calculateCompletion();

  const stats = {
    attempts: attemptsCount,
    highestScore,
    reports: reports.length,
    completion,
  };

  document.getElementById('dashboard-attempts').textContent = stats.attempts;
  document.getElementById('dashboard-highest').textContent = `${stats.highestScore}%`;
  document.getElementById('dashboard-reports').textContent = stats.reports;
  document.getElementById('dashboard-completion').textContent = `${stats.completion}%`;

  const attemptsList = document.getElementById('recent-attempts');
  if (attemptsList) {
    attemptsList.innerHTML = attempts.length
      ? attempts.slice(0, 5).map((attempt) => `<li class="list-group-item d-flex justify-content-between align-items-center"><span>${attempt.name}</span><span class="badge badge-score rounded-pill">${attempt.percentage}%</span></li>`).join('')
      : '<li class="list-group-item text-muted">No quiz attempts yet.</li>';
  }

  const reportList = document.getElementById('recent-reports');
  if (reportList) {
    reportList.innerHTML = reports.length
      ? reports.slice(0, 5).map((report) => `<li class="list-group-item"><strong>${report.name}</strong> - ${report.description.slice(0, 80)}${report.description.length > 80 ? '...' : ''}</li>`).join('')
      : '<li class="list-group-item text-muted">No phishing reports submitted yet.</li>';
  }

  const leaderboardList = document.getElementById('leaderboard');
  if (leaderboardList) {
    leaderboardList.innerHTML = leaderboard.length
      ? leaderboard.map((entry, index) => `<div class="leaderboard-entry mb-2"><span>#${index + 1} ${entry.name}</span><span class="badge badge-score rounded-pill">${entry.percentage}%</span></div>`).join('')
      : '<p class="text-muted mb-0">Leaderboard will appear after quiz attempts are recorded.</p>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('dashboard-page')) {
    renderDashboard();
  }
});
