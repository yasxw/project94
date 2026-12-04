const root = document.documentElement;
const themeButtons = document.querySelectorAll("[data-theme-toggle]");

const savedTheme = localStorage.getItem("portfolio-theme");
root.dataset.theme = savedTheme === "night" ? "night" : "scroll";

function updateThemeButtons() {
  const isNight = root.dataset.theme === "night";
  const themeColor = document.querySelector('meta[name="theme-color"]');

  themeButtons.forEach((button) => {
    const label = button.querySelector("[data-theme-label]");
    button.setAttribute("aria-label", isNight
      ? "Switch to Light Mode"
      : "Switch to Dark Mode");
    button.setAttribute("aria-pressed", String(isNight));
    if (label) label.textContent = isNight ? "Light Mode" : "Dark Mode";
  });

  if (themeColor) themeColor.content = isNight ? "#0d0d0f" : "#f7eed3";
}

updateThemeButtons();

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "night" ? "scroll" : "night";
    localStorage.setItem("portfolio-theme", root.dataset.theme);
    updateThemeButtons();
  });
});

const trial = document.querySelector("[data-chakra-trial]");

if (trial) {
  const natureButtons = [...trial.querySelectorAll("[data-nature]")];
  const natureCards = [...trial.querySelectorAll("[data-nature-card]")];
  const quizQuestions = [...trial.querySelectorAll("[data-quiz-question]")];
  const progress = trial.querySelector("[data-chakra-progress]");
  const fill = trial.querySelector("[data-chakra-fill]");
  const status = trial.querySelector("[data-trial-status]");
  const rankLabels = document.querySelectorAll("[data-trial-rank]");
  const secretStage = trial.querySelector("[data-secret-stage]");
  const earnedNatures = new Set();
  let chakra = 0;
  let quizRewarded = false;
  let secretUnlocked = false;

  function currentRank(value) {
    if (value >= 75) return "Kage";
    if (value >= 50) return "Jonin";
    if (value >= 25) return "Chunin";
    return "Academy Student";
  }

  function updateTrial(message) {
    const rank = currentRank(chakra);
    fill.style.width = `${chakra}%`;
    progress.setAttribute("aria-valuenow", String(chakra));
    progress.setAttribute("aria-valuetext", `${chakra}% chakra; ${rank} rank`);
    rankLabels.forEach((label) => {
      label.textContent = rank;
    });

    if (message) status.textContent = message;

    if (chakra >= 100 && !secretUnlocked) {
      secretUnlocked = true;
      secretStage.hidden = false;
      requestAnimationFrame(() => secretStage.classList.add("is-breaking"));
      window.setTimeout(() => secretStage.classList.add("is-unlocked"), 320);
      status.textContent = "Chakra fully charged. The Future Mission Scroll is unlocked.";
    }
  }

  function addChakra(amount, message) {
    const previousChakra = chakra;
    chakra = Math.min(100, chakra + amount);
    updateTrial(chakra === previousChakra && amount > 0
      ? "Your chakra is fully charged. The new story is still revealed."
      : message);
  }

  natureButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nature = button.dataset.nature;
      natureButtons.forEach((natureButton) => {
        natureButton.setAttribute("aria-pressed", String(natureButton === button));
      });
      natureCards.forEach((card) => {
        card.hidden = card.dataset.natureCard !== nature;
      });

      if (earnedNatures.has(nature)) {
        updateTrial("You’ve already charged this chakra nature. Choose another seal to continue.");
        return;
      }

      earnedNatures.add(nature);
      addChakra(25, `${button.querySelector(".nature-name").textContent.replace(/\s+/g, " ").trim()} revealed · +25% chakra.`);
    });
  });

  quizQuestions.forEach((question) => {
    const answers = [...question.querySelectorAll("[data-quiz-answer]")];
    const feedback = question.querySelector(".quiz-feedback");

    answers.forEach((answer) => {
      answer.addEventListener("click", () => {
        if (question.dataset.complete === "true") return;

        if (answer.dataset.quizAnswer !== "correct") {
          feedback.textContent = "Not quite. Give it another try.";
          question.classList.remove("is-correct");
          return;
        }

        question.dataset.complete = "true";
        question.classList.add("is-correct");
        feedback.textContent = "Correct seal.";
        answers.forEach((option) => {
          option.disabled = true;
          option.setAttribute("aria-pressed", String(option === answer));
        });

        const allCorrect = quizQuestions.every((quizQuestion) => quizQuestion.dataset.complete === "true");
        if (allCorrect && !quizRewarded) {
          quizRewarded = true;
          addChakra(25, "Both answers are correct. Quiz complete · +25% chakra.");
        }
      });
    });
  });

  updateTrial("Select a chakra nature or complete the two-question quiz to advance the trial.");
}
