const root = document.documentElement;
const themeButtons = document.querySelectorAll("[data-theme-toggle]");

const savedTheme = localStorage.getItem("portfolio-theme");
root.dataset.theme = savedTheme === "night" ? "night" : "scroll";

function updateThemeButtons() {
  const isNight = root.dataset.theme === "night";
  const themeColor = document.querySelector('meta[name="theme-color"]');
  themeButtons.forEach((button) => {
    const label = button.querySelector("[data-theme-label]");
    button.setAttribute("aria-label", isNight ? "Switch to Scroll Mode" : "Switch to Shinobi Night Mode");
    button.setAttribute("aria-pressed", String(isNight));
    if (label) label.textContent = isNight ? "Scroll mode" : "Night mode";
  });
  if (themeColor) themeColor.content = isNight ? "#141824" : "#f9f5eb";
}

updateThemeButtons();

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "night" ? "scroll" : "night";
    localStorage.setItem("portfolio-theme", root.dataset.theme);
    updateThemeButtons();
  });
});

const missionButtons = [...document.querySelectorAll("[data-mission]")];

if (missionButtons.length) {
  const startingXp = 320;
  const rankLevels = [
    { name: "Academy student", threshold: 0 },
    { name: "Genin", threshold: 500 },
    { name: "Chunin", threshold: 850 },
    { name: "Jonin", threshold: 1250 },
  ];
  const xpValue = document.querySelector("[data-xp]");
  const xpNext = document.querySelector("[data-xp-next]");
  const xpBar = document.querySelector("[data-xp-bar]");
  const xpTrack = document.querySelector("[data-xp-progress]");
  const rankLabel = document.querySelector("[data-rank]");
  const xpMessage = document.querySelector("[data-xp-message]");
  const missionsDone = document.querySelector("[data-missions-done]");

  function updateProfile() {
    const completed = missionButtons.filter((button) => button.getAttribute("aria-pressed") === "true");
    const xp = startingXp + completed.reduce((total, button) => total + Number(button.dataset.points), 0);
    let rankIndex = rankLevels.findIndex((rank, index) => xp >= rank.threshold && (!rankLevels[index + 1] || xp < rankLevels[index + 1].threshold));
    if (rankIndex < 0) rankIndex = rankLevels.length - 1;
    const currentRank = rankLevels[rankIndex];
    const nextRank = rankLevels[rankIndex + 1];
    const rangeStart = currentRank.threshold;
    const rangeEnd = nextRank ? nextRank.threshold : currentRank.threshold + 500;
    const progress = nextRank ? ((xp - rangeStart) / (rangeEnd - rangeStart)) * 100 : 100;

    xpValue.textContent = String(xp);
    xpNext.textContent = nextRank ? String(nextRank.threshold) : "MAX";
    xpBar.style.width = `${progress}%`;
    xpTrack.setAttribute("aria-valuemax", String(rangeEnd));
    xpTrack.setAttribute("aria-valuenow", String(xp));
    xpTrack.setAttribute("aria-valuetext", `${xp} learning XP${nextRank ? `; ${rangeEnd - xp} until ${nextRank.name}` : "; highest rank reached"}`);
    rankLabel.textContent = currentRank.name;
    missionsDone.textContent = String(completed.length);
    xpMessage.textContent = nextRank ? `${rangeEnd - xp} XP until ${nextRank.name}.` : "Highest rank reached. Keep learning!";
  }

  missionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const isComplete = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-pressed", String(!isComplete));
      button.setAttribute("aria-label", `${isComplete ? "Complete" : "Undo"} mission: ${button.closest(".mission-card").querySelector("h3").textContent}`);
      button.querySelector("span").textContent = isComplete ? "＋" : "✓";
      button.closest(".mission-card").classList.toggle("is-complete", !isComplete);
      updateProfile();
    });
  });

  updateProfile();
}

const sealButtons = [...document.querySelectorAll("[data-seal]")];
const secretScroll = document.querySelector("[data-secret-scroll]");

if (sealButtons.length && secretScroll) {
  const sealSequence = ["spiral", "leaf", "spark"];
  const sealStatus = document.querySelector("[data-seal-status]");
  const secretHeading = document.querySelector("[data-secret-heading]");
  let sequenceIndex = 0;

  sealButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.seal !== sealSequence[sequenceIndex]) {
        sequenceIndex = 0;
        sealStatus.textContent = "The seal did not hold. Start again with Spiral.";
        return;
      }

      sequenceIndex += 1;
      if (sequenceIndex < sealSequence.length) {
        sealStatus.textContent = `${sequenceIndex} of ${sealSequence.length} seals set. Keep going.`;
        return;
      }

      secretScroll.hidden = false;
      sealStatus.textContent = "All three seals align. The scroll is unlocked.";
      sealButtons.forEach((sealButton) => {
        sealButton.disabled = true;
      });
      secretHeading.focus();
    });
  });
}
