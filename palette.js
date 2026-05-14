const seedInput = document.getElementById("seed");
const stepsInput = document.getElementById("steps");
const stepsOut = document.getElementById("stepsOut");
const spaceInput = document.getElementById("space");

const tintsEl = document.getElementById("tints");
const shadesEl = document.getElementById("shades");
const tonesEl = document.getElementById("tones");
const compEl = document.getElementById("comp");
const harmonyEl = document.getElementById("harmony");

function hexToHsl(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) * 60; break;
      case g: h = ((b - r) / d + 2) * 60; break;
      case b: h = ((r - g) / d + 4) * 60; break;
    }
  }
  return { h, s: s * 100, l: l * 100 };
}

function hsl(h, s, l) {
  return `hsl(${((h % 360) + 360) % 360} ${s.toFixed(1)}% ${l.toFixed(1)}%)`;
}

function isLight(hex) {
  const { l } = hexToHsl(hex);
  return l > 60;
}

function showToast(text) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove("show"), 1400);
}

function buildRamp(el, seed, anchor, space, steps) {
  el.innerHTML = "";
  for (let i = 0; i < steps; i++) {
    const pct = Math.round((i / (steps - 1)) * 100);
    const css = `color-mix(in ${space}, ${seed} ${100 - pct}%, ${anchor})`;
    const step = document.createElement("div");
    step.className = "step";
    step.style.background = css;
    step.title = css;
    const label = document.createElement("span");
    label.textContent = `${100 - pct}/${pct}`;
    step.appendChild(label);

    // pick label color based on the anchor side
    if ((anchor === "black" && pct > 50) || (anchor === "white" && pct < 30)) {
      step.classList.add("dark");
    }

    step.addEventListener("click", () => {
      navigator.clipboard?.writeText(css);
      showToast(`copied ${css}`);
    });
    el.appendChild(step);
  }
}

function buildHarmony(seed) {
  const { h, s, l } = hexToHsl(seed);
  const recipes = [
    { name: "base",          color: seed },
    { name: "complement",    color: hsl(h + 180, s, l) },
    { name: "analogous +",   color: hsl(h + 30, s, l) },
    { name: "analogous −",   color: hsl(h - 30, s, l) },
    { name: "triad A",       color: hsl(h + 120, s, l) },
    { name: "triad B",       color: hsl(h + 240, s, l) },
    { name: "split A",       color: hsl(h + 150, s, l) },
    { name: "split B",       color: hsl(h + 210, s, l) },
  ];

  harmonyEl.innerHTML = "";
  recipes.forEach(({ name, color }) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="chip" style="background:${color}"></div>
      <div class="label"><b>${name}</b><code>${color}</code></div>
    `;
    card.addEventListener("click", () => {
      navigator.clipboard?.writeText(color);
      showToast(`copied ${color}`);
    });
    harmonyEl.appendChild(card);
  });
}

function render() {
  const seed = seedInput.value;
  const steps = Number(stepsInput.value);
  const space = spaceInput.value;
  stepsOut.textContent = steps;

  document.documentElement.style.setProperty("--color1", seed);
  document.documentElement.style.setProperty(
    "--color2",
    `color-mix(in oklch, ${seed}, white 50%)`
  );

  buildRamp(tintsEl, seed, "white", space, steps);
  buildRamp(shadesEl, seed, "black", space, steps);
  buildRamp(tonesEl, seed, "grey", space, steps);

  // complementary blend
  const { h, s, l } = hexToHsl(seed);
  const comp = hsl(h + 180, s, l);
  buildRamp(compEl, seed, comp, space, steps);

  buildHarmony(seed);
}

[seedInput, stepsInput, spaceInput].forEach((el) =>
  el.addEventListener("input", render)
);
render();
