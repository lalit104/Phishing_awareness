# Phishing Awareness Training

A responsive, multi-page phishing awareness web application built with HTML5, CSS3, JavaScript (ES6), and Bootstrap 5.

## Features

- Cybersecurity themed home page with hero section and navigation
- Phishing education, attack types, and recognition tips
- Interactive phishing email simulator
- Fake website detector and banking login warning demo
- 10-question quiz with scoring, timer, review, certificate, and leaderboard
- Phishing report form with local storage persistence
- Dashboard with training stats
- Dark mode / light mode toggle
- Responsive design for desktop, tablet, and mobile
- Animations using Bootstrap Icons, Font Awesome, and AOS

## Folder Structure

```text
Phishing-Awareness/
├── index.html
├── learn.html
├── simulator.html
├── quiz.html
├── report.html
├── dashboard.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── quiz.js
│   ├── simulator.js
│   └── dashboard.js
└── images/
```

## Run Locally

1. Open the project folder in VS Code or any file browser.
2. Open `index.html` directly in a browser, or use a local server for best results.
3. Recommended local server options:
   - VS Code Live Server extension
   - Python: `python3 -m http.server 5500`
   - Node.js: `npx serve .`
4. Visit `http://localhost:5500` if you use a local server.

## Notes

- Quiz results, reports, and leaderboard entries are saved in Local Storage.
- Certificate PDF export uses the jsPDF CDN when the passed quiz certificate is downloaded.
- AOS, Bootstrap, Bootstrap Icons, and Font Awesome are loaded from CDNs.
