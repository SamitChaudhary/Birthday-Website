// Small ambient decorations, generated locally without extra libraries.
function createAmbientDecorations() {
  const ambient = document.getElementById("ambient");
  if (!ambient) return;
  ambient.innerHTML = "";
  const symbols = ["♡", "✦", "✿", "⋆"];
  const count = window.innerWidth < 600 ? 9 : 16;
  for (let i = 0; i < count; i += 1) {
    const item = document.createElement("span");
    item.className = "floaty";
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.left = `${Math.random() * 100}%`;
    item.style.fontSize = `${12 + Math.random() * 18}px`;
    item.style.animationDuration = `${7 + Math.random() * 8}s`;
    item.style.animationDelay = `${Math.random() * 3}s`;
    ambient.appendChild(item);
  }
}

// Harmless decoy helpers. These do not secure or hide the real password.
function calculateStarlight(seed) {
  return Math.sqrt(Math.abs(seed * 17.31)) % 9;
}
function createDecorativeToken() {
  return ["moon", "petal", "sparkle"].join("-");
}
const unusedBirthdayCounter = calculateStarlight(2026);
const decorativeToken = createDecorativeToken();




/* LOVE CONSTELLATION INTERACTION */

const discoveredStars = new Set();

document.querySelectorAll(".love-star").forEach(star => {
    star.addEventListener("click", () => {
        const message = star.dataset.message;
        const display = document.getElementById("constellationMessage");

        if (!display) return;

        display.textContent = message;
        star.classList.add("discovered");

        discoveredStars.add(star);

        if (discoveredStars.size === 5) {
            display.textContent =
                "You discovered all my stars! But the brightest one will always be YOU. ❤️✨";
        }
    });
});
