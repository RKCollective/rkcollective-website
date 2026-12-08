const menu = document.querySelector('details');
const summary = menu.querySelector('summary');
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target) || event.target.closest('.dropdown a')) menu.open = false;
});
menu.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu.open) return;
  menu.open = false;
  summary.focus();
});

const slides = [...document.querySelectorAll('.photo')];
const controls = [...document.querySelectorAll('.controls [aria-pressed]')];
const play = document.querySelector('.play');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let index = 0;
let playing = !motion.matches;
let timer;

function showSlide(next) {
  slides[index].classList.remove('active');
  controls[index].setAttribute('aria-pressed', 'false');
  index = next;
  slides[index].classList.add('active');
  controls[index].setAttribute('aria-pressed', 'true');
}

function updatePlayback() {
  clearInterval(timer);
  play.textContent = playing ? 'Ⅱ' : '▶';
  play.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
  if (playing && !document.hidden) {
    timer = setInterval(() => showSlide((index + 1) % slides.length), 6000);
  }
}

controls.forEach((button, slide) => button.addEventListener('click', () => {
  showSlide(slide);
  updatePlayback();
}));
play.addEventListener('click', () => {
  playing = !playing;
  updatePlayback();
});
motion.addEventListener('change', (event) => {
  playing = !event.matches;
  updatePlayback();
});
document.addEventListener('visibilitychange', updatePlayback);
updatePlayback();
