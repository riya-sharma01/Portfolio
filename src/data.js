// Edit every link, path and number here.
export const LINKS = {
  github: "https://github.com/riya-sharma01",
  linkedin: "https://linkedin.com/in/riyasharma04",
  email: "mailto:riyasharma1442@gmail.com",
  resume: "/resume.pdf",
};
export const NAV = ["Home", "About", "Projects", "Experience", "Achievements", "Contact"];
export const METRICS = [
  { n: 2395, label: "LeetCode contest rating" },
  { n: 0.34, prefix: "Top ", suffix: "%", dec: 2, label: "Global ranking" },
  { n: 700, suffix: "+", label: "Problems solved" },
];
export const SKILLS = [
  ["Languages", ["Java", "C++", "Python", "JavaScript", "SQL"]],
  ["Frameworks", ["Spring Boot", "React", "Node.js", "Express.js"]],
  ["Databases", ["MySQL", "SQLite"]],
  ["Tools", ["Git", "GitHub", "Postman", "Linux", "VS Code"]],
  ["Core", ["DSA", "OOP", "DBMS", "OS", "Computer Networks", "REST APIs", "Test Automation"]],
];
export const PROJECTS = [
  { id: "calculon", kind: "Gamified mathematics learning", name: "Calculon",
    blurb: "A math platform with six domains, five levels, XP, streaks and leaderboards.",
    tags: ["946+ questions", "JWT auth", "D3.js visuals", "XP & streaks"],
    stack: ["Java", "Spring Boot", "React", "MySQL", "D3.js"], cta: "Live Demo",
    demo: "https://calculon-azfa.onrender.com/", repo: "https://github.com/riya-sharma01/Calculon" },
  { id: "job", kind: "AI-assisted job search", name: "JobApplyAgent",
    blurb: "Resume scoring, job discovery and application tracking in one workspace.",
    tags: ["PDF · DOCX · TXT", "Match score", "Tracker", "Interview prep"],
    stack: ["JavaScript", "Anthropic API"], cta: "Live Demo",
    demo: "https://riya-sharma01.github.io/JobApplyAgent/", repo: "https://github.com/riya-sharma01/JobApplyAgent" },
  { id: "typefight", kind: "Typing combat game", name: "TypeFight",
    blurb: "A typing game where speed and accuracy drive the fight.",
    tags: ["WPM", "Accuracy", "HP & stamina", "Combos"], stack: ["JavaScript", "HTML", "CSS"], cta: "Play Game",
    demo: "https://riya-sharma01.github.io/TypeFight/", repo: "https://github.com/riya-sharma01/TypeFight" },
  { id: "focus", kind: "Deep work tracker", name: "FocusFlow",
    blurb: "A focus-session timer with history and productivity analytics.",
    tags: ["Focus timer", "4 Chart.js charts", "History", "Streaks"], stack: ["React", "Chart.js", "Vite", "LocalStorage"], cta: "Live Demo",
    demo: "https://focus-flow-one-zeta.vercel.app/", repo: "https://github.com/riya-sharma01/FocusFlow" },
];
