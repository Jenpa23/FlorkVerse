const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach((el) => observer.observe(el));

const voteOptions = document.querySelectorAll('.vote-option');
voteOptions.forEach((option) => {
  option.addEventListener('click', () => {
    voteOptions.forEach((other) => other.classList.remove('selected'));
    option.classList.add('selected');
  });
});

function formatCountdown(ms) {
  if (ms <= 0) return 'Unlocked';
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

function updateCountdowns() {
  document.querySelectorAll('.countdown[data-unlock]').forEach((box) => {
    const target = new Date(box.dataset.unlock).getTime();
    const output = box.querySelector('.countdown-value') || box.querySelector('#countdown-value');
    if (!output || Number.isNaN(target)) return;
    output.textContent = formatCountdown(target - Date.now());
  });
}
updateCountdowns();
setInterval(updateCountdowns, 1000);
