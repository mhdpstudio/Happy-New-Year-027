const progressBar = document.getElementById('progressBar');
const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = [...document.querySelectorAll('main section[id]')];

function updatePageState() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;
  const current = sections.reduce((active, section) => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.38) return section.id;
    return active;
  }, 'home');
  navLinks.forEach(link => {
    const selected = link.getAttribute('href') === `#${current}`;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(item => revealObserver.observe(item));
window.addEventListener('scroll', updatePageState, { passive: true });
window.addEventListener('resize', updatePageState);
updatePageState();

const giftButton = document.getElementById('giftButton');
const giftDialog = document.getElementById('giftDialog');
const giftClose = giftDialog.querySelector('.gift-close');

function heartBurst(source, amount = 7) {
  const bounds = source.getBoundingClientRect();
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;
  const symbols = ['♥', '♡', '✦'];

  for (let i = 0; i < amount; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'heart-particle';
    particle.textContent = symbols[i % symbols.length];
    particle.style.left = `${centerX + (Math.random() - 0.5) * 44}px`;
    particle.style.top = `${centerY + (Math.random() - 0.5) * 20}px`;
    particle.style.setProperty('--drift', `${(Math.random() - 0.5) * 130}px`);
    document.body.append(particle);
    particle.addEventListener('animationend', () => particle.remove(), { once: true });
  }
}

giftButton.addEventListener('click', () => {
  giftDialog.showModal();
  heartBurst(giftButton, 12);
});

giftClose.addEventListener('click', () => giftDialog.close());
giftDialog.addEventListener('click', event => {
  if (event.target === giftDialog) giftDialog.close();
});

document.querySelectorAll('.story-heart').forEach(button => {
  button.addEventListener('click', () => {
    const isFavorite = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(isFavorite));
    button.setAttribute('aria-label', isFavorite ? 'إزالة الذكرى من المفضلة' : 'ضيفي الذكرى للمفضلة');
    button.textContent = isFavorite ? '♥' : '♡';
    heartBurst(button, isFavorite ? 6 : 3);
  });
});
