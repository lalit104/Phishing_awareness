/* Phishing simulators for email and website detection. */
const emailFindings = {
  sender: 'This sender domain is misspelled and does not match the real company.',
  grammar: 'The message contains awkward wording and grammar errors that are common in mass phishing campaigns.',
  urgency: 'Urgent wording pressures you into acting before verifying the message.',
  link: 'The link destination is hidden and can lead to a malicious lookalike site.',
  attachment: 'Unexpected attachments may carry malware or credential-stealing payloads.',
  login: 'A login request from an email link is suspicious when you did not request account access.',
};

function setupEmailSimulator() {
  const email = document.getElementById('phishing-email');
  const note = document.getElementById('email-note');
  if (!email || !note) return;

  email.addEventListener('click', (event) => {
    const target = event.target.closest('[data-suspicious]');
    if (!target) return;
    event.preventDefault();
    document.querySelectorAll('[data-suspicious]').forEach((item) => item.classList.remove('highlight-hit'));
    target.classList.add('highlight-hit');
    const key = target.dataset.suspicious;
    note.innerHTML = `<strong>${target.dataset.label}:</strong> ${emailFindings[key]}`;
  });
}

function setupWebsiteSimulator() {
  const loginForm = document.getElementById('fake-bank-login');
  const warning = document.getElementById('website-warning');
  if (!loginForm || !warning) return;

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    warning.classList.remove('d-none');
    warning.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.appState.playTone('wrong');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupEmailSimulator();
  setupWebsiteSimulator();
});
