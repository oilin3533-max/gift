const scene = document.getElementById("scene");
const openButton = document.getElementById("openButton");
const restartButton = document.getElementById("restartButton");

let hasOpened = false;

openButton.addEventListener("click", () => {
  if (hasOpened) return;
  hasOpened = true;
  scene.classList.add("is-opening");

  // A carta sai do envelope primeiro; depois a cena revela o cartão.
  window.setTimeout(() => {
    scene.classList.add("show-greeting");
    scene.classList.remove("is-opening");
    document.getElementById("greeting").setAttribute("aria-hidden", "false");
  }, 2700);
});

restartButton.addEventListener("click", () => {
  scene.classList.remove("show-greeting", "is-opening");
  document.getElementById("greeting").setAttribute("aria-hidden", "true");
  hasOpened = false;
});
document.getElementById("envelopeWrap").addEventListener("click", () => openButton.click());
