
const music = document.querySelector("#Music");
const button = document.querySelector("#music-toggle");
const label = document.querySelector(".music-label");
button.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      label.textContent = "Music on";
      button.setAttribute("aria-pressed", "true");
    } catch (error) {
      console.error("Không phát được nhạc:", error);
    }
  } else {
    music.pause();
    label.textContent = "Music off";
    button.setAttribute("aria-pressed", "false");
  }
});


const curtain = document.getElementById('curtain');
const curtainTrigger = document.getElementById('curtainTrigger');

const BRAND_FADE_MS = 250;
let openTimer = null;

function showBrandWhenFontReady() {
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      curtainTrigger.classList.add('is-ready');
    });
  } else {
    curtainTrigger.classList.add('is-ready');
  }
}

showBrandWhenFontReady();

curtainTrigger.addEventListener('click', () => {
  curtainTrigger.classList.remove('is-ready');
  curtainTrigger.classList.add('is-hidden');

  clearTimeout(openTimer);
  openTimer = setTimeout(() => {
    curtain.classList.add('is-open');
    curtain.setAttribute('aria-hidden', 'true');
  }, BRAND_FADE_MS);
});