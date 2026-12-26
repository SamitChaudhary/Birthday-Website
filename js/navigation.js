// Navigation helpers kept in one place for future improvements.
function goToBirthdayStage(stageId) {
  if (typeof showScreen === "function") showScreen(stageId);
}

// Harmless unused helper for a decorative effect.
function makeHeartTrail(amount = 3) {
  return Array.from({ length: amount }, (_, index) => `♡${index + 1}`).join(" ");
}


document.getElementById("constellationContinue")?.addEventListener("click", () => {
    goToBirthdayStage("letterScreen");
});
