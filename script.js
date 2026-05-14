const root = document.documentElement;
const colorA = document.getElementById("colorA");
const colorB = document.getElementById("colorB");
const ratio = document.getElementById("ratio");
const ratioOut = document.getElementById("ratioOut");
const space = document.getElementById("space");
const recipe = document.getElementById("recipe");
const resultLabel = document.getElementById("resultLabel");

function updateMix() {
  const a = colorA.value;
  const b = colorB.value;
  const r = Number(ratio.value);
  const s = space.value;

  root.style.setProperty("--color1", a);
  root.style.setProperty("--color2", b);
  root.style.setProperty("--ratio", `${r}%`);
  root.style.setProperty("--space", s);

  ratioOut.textContent = r;
  recipe.textContent = `color-mix(in ${s}, ${a} ${100 - r}%, ${b} ${r}%)`;
  resultLabel.textContent = r === 0 ? "= A" : r === 100 ? "= B" : "mix";
}

[colorA, colorB, ratio, space].forEach((el) =>
  el.addEventListener("input", updateMix)
);
updateMix();

// blend mode buttons
const stage = document.getElementById("stage");
const orbs = stage.querySelectorAll(".orb");
const modeButtons = document.querySelectorAll(".mode");

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    modeButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const mode = btn.dataset.mode;
    orbs.forEach((orb) => (orb.style.mixBlendMode = mode));
  });
});
