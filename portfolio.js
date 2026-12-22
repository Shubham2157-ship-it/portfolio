const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeLabel = document.querySelector(".theme-label");

function updateThemeControl() {
  const isDark = root.dataset.theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
}

themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  updateThemeControl();

  try {
    localStorage.setItem("portfolio-theme", root.dataset.theme);
  } catch (error) {
    console.warn("Could not save the theme preference.", error);
  }
});

updateThemeControl();

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const backToTop = document.querySelector(".back-to-top");
function updateBackToTop() {
  backToTop.classList.toggle("is-visible", window.scrollY > 500);
}

window.addEventListener("scroll", updateBackToTop, { passive: true });
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
updateBackToTop();

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const charlieForm = document.querySelector("#charlie-form");
const charlieQuestion = document.querySelector("#charlie-question");
const gameLog = document.querySelector("#game-log");
const gameRestart = document.querySelector("#game-restart");
const boardPencil = document.querySelector(".board-pencil");
const boardResult = document.querySelector("#board-result");
const charlieCSource = document.querySelector("#charlie-c-source");
const copySourceButton = document.querySelector("#copy-charlie-source");
const copySourceStatus = document.querySelector("#copy-source-status");

function addGameEntry(question, answer) {
  const entry = document.createElement("p");
  entry.className = "game-entry";

  const questionText = document.createElement("span");
  questionText.className = "game-question";
  questionText.textContent = `You asked: ${question}`;

  const answerText = document.createElement("span");
  answerText.className = "game-answer";
  answerText.textContent = answer;

  entry.append(questionText, answerText);
  gameLog.querySelector(".game-log-empty")?.remove();
  gameLog.append(entry);
}

charlieForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = charlieQuestion.value.trim();
  if (!question) {
    charlieQuestion.focus();
    return;
  }

  const isExit = /^quit$/i.test(question) || /\bstop\b/i.test(question);
  if (isExit) {
    boardPencil.classList.remove("leans-no");
    boardPencil.classList.add("leans-yes");
    boardResult.textContent = "Charlie says: YES (Goodbye!)";
    addGameEntry(question, "Charlie says: YES (Goodbye!)");
    charlieQuestion.disabled = true;
    charlieForm.querySelector("button[type='submit']").disabled = true;
    gameRestart.hidden = false;
    return;
  }

  const answer = Math.random() < 0.5 ? "NO" : "YES";
  boardPencil.classList.toggle("leans-yes", answer === "YES");
  boardPencil.classList.toggle("leans-no", answer === "NO");
  boardResult.textContent = `Charlie moved to: ${answer}`;
  addGameEntry(question, `Charlie moved to: ${answer}`);
  charlieQuestion.value = "";
  charlieQuestion.focus();
});

gameRestart.addEventListener("click", () => {
  charlieForm.reset();
  charlieQuestion.disabled = false;
  charlieForm.querySelector("button[type='submit']").disabled = false;
  boardPencil.classList.remove("leans-yes", "leans-no");
  boardResult.textContent = "The pencils are still.";
  gameLog.replaceChildren();

  const emptyMessage = document.createElement("p");
  emptyMessage.className = "game-log-empty";
  emptyMessage.textContent = "Your questions and Charlie’s answers will appear here.";
  gameLog.append(emptyMessage);

  gameRestart.hidden = true;
  charlieQuestion.focus();
});

copySourceButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(charlieCSource.textContent);
    copySourceStatus.textContent = "C code copied. Paste it into your compiler.";
  } catch (error) {
    console.warn("Could not copy the C source to the clipboard.", error);
    copySourceStatus.textContent = "Copy is unavailable here. Select the code above and copy it manually.";
  }
});

