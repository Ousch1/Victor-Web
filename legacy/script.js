// Mobile navigation toggle for small screens.
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    siteNav.classList.toggle('open');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => siteNav.classList.remove('open'));
  });
}

// Intersection Observer provides smooth scroll reveal animations.
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => revealObserver.observe(element));

// Playlist filtering logic (simulated app-like behavior).
const filterButtons = document.querySelectorAll('.chip');
const playlistCards = document.querySelectorAll('.playlist-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    playlistCards.forEach((card) => {
      const genre = card.dataset.genre;
      const visible = filter === 'all' || filter === genre;
      card.style.display = visible ? 'grid' : 'none';
    });
  });
});

// Simulated player state for preview and playlist controls.
const nowPlaying = document.getElementById('nowPlaying');
const allPlayButtons = document.querySelectorAll('.mini-play, .btn-play');

allPlayButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const track = button.dataset.track || 'Seleccion no disponible';
    nowPlaying.textContent = `Reproduciendo: ${track}`;

    allPlayButtons.forEach((btn) => {
      btn.textContent = btn.classList.contains('mini-play') ? 'Play' : 'Reproducir';
    });

    button.textContent = button.classList.contains('mini-play') ? 'Pause' : 'Pausar';
  });
});

// Contact form feedback simulation (no backend attached).
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = (formData.get('name') || '').toString().trim();

    formStatus.textContent = `Gracias, ${name}. Tu solicitud fue enviada. Te responderemos pronto.`;
    contactForm.reset();
  });
}
