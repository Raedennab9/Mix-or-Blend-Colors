const duoHi = document.getElementById("duoHi");
const duoLo = document.getElementById("duoLo");

function sync() {
  document.documentElement.style.setProperty("--duo-hi", duoHi.value);
  document.documentElement.style.setProperty("--duo-lo", duoLo.value);
}
[duoHi, duoLo].forEach((el) => el.addEventListener("input", sync));
sync();
