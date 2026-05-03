/* ════════════════════════════════════════════════════════
   DJS.PLUS — Main JavaScript
   ════════════════════════════════════════════════════════ */

'use strict';

/* ── Configuración / Links ───────────────────────────── */
const CONFIG = {
  instagram:   'https://www.instagram.com/djs.plus?igsh=OGJkMDA5M3F6YmN3&utm_source=qr',
  soundcloud:  'https://on.soundcloud.com/WQJTOidDteKBfb9XSy',
  whatsapp:    'https://wa.me/34664425988?text=Hola%20DJS.PLUS!%20Quiero%20información%20sobre%20un%20evento.',
  email:       'djplustalavera@gmail.com',
  phone:       '664 425 988',
};

/* ── Data: Playlists ─────────────────────────────────── */
const PLAYLISTS = [
  { id:1, title:'DARK ROOM',      genre:'Techno', tracks:24, duration:'1h 42min', bpm:'135–145', gradient:'linear-gradient(160deg,#CC0000 0%,#1a0000 100%)' },
  { id:2, title:'VOLTAGE',        genre:'Techno', tracks:30, duration:'2h 10min', bpm:'140–150', gradient:'linear-gradient(160deg,#FF0000 0%,#6A0DAD 100%)' },
  { id:3, title:'DEEP INSIDE',    genre:'House',  tracks:20, duration:'1h 25min', bpm:'120–128', gradient:'linear-gradient(160deg,#6A0DAD 0%,#1a003a 100%)' },
  { id:4, title:'COSMIC WAVES',   genre:'House',  tracks:15, duration:'1h 10min', bpm:'122–130', gradient:'linear-gradient(160deg,#8B1FC8 0%,#200060 100%)' },
  { id:5, title:'AMBIENT SPACE',  genre:'Ambient',tracks:12, duration:'55min',    bpm:'90–100',  gradient:'linear-gradient(160deg,#0f3460 0%,#000 100%)' },
  { id:6, title:'LATIN FIRE',     genre:'Latin',  tracks:22, duration:'1h 35min', bpm:'125–135', gradient:'linear-gradient(160deg,#FF6B35 0%,#CC0000 100%)' },
  { id:7, title:'UNDERGROUND',    genre:'Techno', tracks:18, duration:'1h 18min', bpm:'130–140', gradient:'linear-gradient(160deg,#330000 0%,#660000 100%)' },
  { id:8, title:'FLUID',          genre:'House',  tracks:25, duration:'1h 50min', bpm:'118–126', gradient:'linear-gradient(160deg,#4A0080 0%,#000 100%)' },
];

/* ── Data: Eventos ───────────────────────────────────── */
const EVENTS = [
  { id:1,  title:'VOLTAGE NIGHT',    month:'ABR', day:'25', year:2026, venue:'Club Apolo',     city:'Talavera', status:'upcoming', price:'15€', lineup:['DJS.PLUS','MXLVN','DARKWAVE'],   desc:'Noche de techno puro en uno de los clubs más icónicos de la ciudad.' },
  { id:2,  title:'RED ROOM SESSION', month:'MAY', day:'10', year:2026, venue:'Sala La Noche',  city:'Madrid',   status:'upcoming', price:'20€', lineup:['DJS.PLUS','K4RL','NOIRE'],        desc:'Sesión especial en la capital. Techno e industrial en estado puro.' },
  { id:3,  title:'DARK FREQUENCIES', month:'MAY', day:'24', year:2026, venue:'Sala Siroco',    city:'Madrid',   status:'upcoming', price:'12€', lineup:['DJS.PLUS','PULSE.EXE'],           desc:'Techno oscuro e industrial para los puristas del género.' },
  { id:4,  title:'COSMIC HOUSE',     month:'JUN', day:'07', year:2026, venue:'Café Berlín',    city:'Toledo',   status:'upcoming', price:'18€', lineup:['DJS.PLUS','FLUID THEORY'],        desc:'Una odisea sonora con los mejores exponentes del house melódico.' },
  { id:5,  title:'PURPLE HAZE',      month:'MAR', day:'15', year:2026, venue:'Nitsa Club',     city:'Barcelona',status:'past',     price:'15€', lineup:['DJS.PLUS','SYNTH GHOST'],         desc:'Sesión épica que dejó al público sin palabras.' },
  { id:6,  title:'UNDERGROUND RAVE', month:'FEB', day:'28', year:2026, venue:'Moog Club',      city:'Barcelona',status:'past',     price:'10€', lineup:['DJS.PLUS','DARKWAVE','CIRCUIT'],   desc:'La noche más salvaje del año.' },
  { id:7,  title:'NEON FESTIVAL',    month:'ENE', day:'18', year:2026, venue:'Parc del Fòrum', city:'Barcelona',status:'past',     price:'35€', lineup:['DJS.PLUS','K4RL','NOIRE','MXLVN'], desc:'El festival que marcó el inicio del año con 3000 asistentes.' },
  { id:8,  title:'SOLSTICE',         month:'DIC', day:'21', year:2025, venue:'Club Input',     city:'Barcelona',status:'past',     price:'15€', lineup:['DJS.PLUS','PULSE.EXE'],           desc:'Celebrando el solsticio de invierno con techno de otro mundo.' },
  { id:9,  title:'SOLD OUT NIGHT',   month:'JUN', day:'28', year:2026, venue:'Primavera Sound','city':'Barcelona',status:'soldout', price:'45€', lineup:['DJS.PLUS','FULL LINEUP TBA'],     desc:'¡Entradas agotadas! Edición especial en el festival más grande.' },
];

/* ── Data: Equipo ────────────────────────────────────── */
const TEAM = [
  { id:1, alias:'DJS+', name:'DJS.PLUS',    specialty:'Techno · House · Eventos', sets:342, bio:'El alma de DJS.PLUS. Más de 10 años creando experiencias sonoras únicas en Talavera de la Reina y toda España.', ig:'@djs.plus', gradient:'linear-gradient(135deg,#FF0000,#6A0DAD)' },
  { id:2, alias:'MXL',  name:'MXLVN',       specialty:'Techno · Rave · EBM',      sets:218, bio:'Especialista en sets de alta energía. Su estilo brutal y preciso ha conquistado los festivales más exigentes.', ig:'@mxlvn_dj', gradient:'linear-gradient(135deg,#CC0000,#330000)' },
  { id:3, alias:'NOI',  name:'NOIRE',        specialty:'House · Melodic · Deep',   sets:195, bio:'La voz femenina del house melódico. Conocida por crear atmósferas únicas que trascienden el tiempo.', ig:'@noire_dj', gradient:'linear-gradient(135deg,#6A0DAD,#1a003a)' },
  { id:4, alias:'K4R',  name:'K4RL',         specialty:'House · Minimal · Tech',   sets:167, bio:'Minimalismo elevado al máximo exponente. Sus sets son una masterclass de construcción y tensión sonora.', ig:'@k4rl_official', gradient:'linear-gradient(135deg,#8B1FC8,#200060)' },
  { id:5, alias:'DKW',  name:'DARKWAVE',     specialty:'Techno · Industrial',      sets:142, bio:'El lado más oscuro del techno industrial. Referente de la escena underground desde 2019.', ig:'@darkwave_bcn', gradient:'linear-gradient(135deg,#440000,#000)' },
  { id:6, alias:'PLS',  name:'PULSE.EXE',    specialty:'Techno · Acid · Trance',   sets:98,  bio:'La fusión perfecta entre el acid techno y el trance hipnótico. Un viaje sonoro sin igual.', ig:'@pulse_exe_dj', gradient:'linear-gradient(135deg,#FF0000,#330000)' },
];

/* ── Data: Instagram ─────────────────────────────────── */
const INSTAGRAM = [
  { id:1, gradient:'linear-gradient(135deg,#FF0000,#6A0DAD)',  likes:'1.2K', comments:'48'  },
  { id:2, gradient:'linear-gradient(135deg,#000,#CC0000)',      likes:'876',  comments:'32'  },
  { id:3, gradient:'linear-gradient(135deg,#6A0DAD,#000)',      likes:'2.1K', comments:'91'  },
  { id:4, gradient:'linear-gradient(135deg,#330000,#FF0000)',   likes:'654',  comments:'27'  },
  { id:5, gradient:'linear-gradient(135deg,#1a003a,#8B1FC8)',   likes:'1.5K', comments:'63'  },
  { id:6, gradient:'linear-gradient(135deg,#0f0f0f,#6A0DAD)',   likes:'988',  comments:'44'  },
  { id:7, gradient:'linear-gradient(135deg,#FF6B35,#CC0000)',   likes:'1.8K', comments:'77'  },
  { id:8, gradient:'linear-gradient(135deg,#CC0000,#8B1FC8)',   likes:'742',  comments:'29'  },
  { id:9, gradient:'linear-gradient(135deg,#000,#FF0000)',      likes:'3.2K', comments:'114' },
];

/* ── Data: Redes sociales ────────────────────────────── */
const SOCIALS = [
  {
    name:'Instagram', handle:'@djs.plus', url: CONFIG.instagram,
    icon:'<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>',
  },
  {
    name:'SoundCloud', handle:'DJS.PLUS en SoundCloud', url: CONFIG.soundcloud,
    icon:'<path d="M11.56 8.87V17h8.76c1.53 0 2.68-1.21 2.68-2.74 0-1.56-1.15-2.74-2.68-2.74-.06 0-.13 0-.19.01C19.82 9.54 18.31 8.5 16.56 8.5c-.56 0-1.09.13-1.56.36-.42-2.24-2.37-3.93-4.73-3.93-2.67 0-4.83 2.16-4.83 4.83 0 .08 0 .16.01.24C3.86 10.37 3 11.47 3 12.75c0 1.53 1.24 2.75 2.75 2.75h1.5V8.87c0-.56.45-1.01 1.01-1.01.55 0 1 .45 1 1.01z"/>',
  },
  {
    name:'TikTok', handle:'@djs.plus', url:'#',
    icon:'<path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.77a4.85 4.85 0 01-1.01-.08z"/>',
  },
  {
    name:'YouTube', handle:'DJS.PLUS', url:'#',
    icon:'<path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>',
  },
];

/* ── Particle System ─────────────────────────────────── */
class Particle {
  constructor(canvas) { this.canvas = canvas; this.reset(); }
  reset() {
    this.x  = Math.random() * this.canvas.width;
    this.y  = Math.random() * this.canvas.height;
    this.vx = (Math.random() - 0.5) * 0.55;
    this.vy = (Math.random() - 0.5) * 0.55;
    this.size  = Math.random() * 2 + 0.5;
    this.alpha = Math.random() * 0.5 + 0.2;
    this.isRed = Math.random() > 0.5;
    this.pulse = Math.random() * Math.PI * 2;
  }
  update(mouse) {
    this.pulse += 0.02;
    this.x += this.vx;
    this.y += this.vy;
    if (mouse.x !== null) {
      const dx = this.x - mouse.x, dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const f = (120 - dist) / 120;
        this.x += (dx / dist) * f * 2;
        this.y += (dy / dist) * f * 2;
      }
    }
    if (this.x < -10) this.x = this.canvas.width + 10;
    if (this.x > this.canvas.width + 10) this.x = -10;
    if (this.y < -10) this.y = this.canvas.height + 10;
    if (this.y > this.canvas.height + 10) this.y = -10;
  }
  draw(ctx) {
    const a = this.alpha * (0.7 + 0.3 * Math.sin(this.pulse));
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.isRed ? `rgba(255,0,0,${a})` : `rgba(106,13,173,${a})`;
    ctx.fill();
  }
}

class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx    = canvas.getContext('2d');
    this.mouse  = { x: null, y: null };
    this.count  = window.innerWidth < 768 ? 60 : 110;
    this._onResize = () => { this.canvas.width = window.innerWidth; this.canvas.height = window.innerHeight; };
    this._onMouse  = e => { this.mouse.x = e.clientX; this.mouse.y = e.clientY; };
    window.addEventListener('resize', this._onResize);
    window.addEventListener('mousemove', this._onMouse);
    this._onResize();
    this.particles = Array.from({ length: this.count }, () => new Particle(this.canvas));
    this._loop();
  }
  _loop() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.particles.forEach(p => { p.update(this.mouse); p.draw(this.ctx); });
    // Connection lines
    for (let a = 0; a < this.particles.length; a++) {
      for (let b = a + 1; b < this.particles.length; b++) {
        const dx = this.particles[a].x - this.particles[b].x;
        const dy = this.particles[a].y - this.particles[b].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 130) {
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[a].x, this.particles[a].y);
          this.ctx.lineTo(this.particles[b].x, this.particles[b].y);
          this.ctx.strokeStyle = `rgba(106,13,173,${(1 - d / 130) * 0.22})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      }
    }
    requestAnimationFrame(() => this._loop());
  }
}

/* ── Loader ──────────────────────────────────────────── */
function initLoader() {
  const loader = document.getElementById('loader');
  const bar    = document.getElementById('loaderBar');
  if (!loader) return;
  let pct = 0;
  const tick = setInterval(() => {
    pct = Math.min(pct + Math.random() * 18, 100);
    bar.style.width = pct + '%';
    if (pct >= 100) { clearInterval(tick); setTimeout(() => loader.classList.add('hidden'), 200); }
  }, 55);
}

/* ── Custom Cursor ───────────────────────────────────── */
function initCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const ring = document.getElementById('cursorRing');
  const dot  = document.getElementById('cursorDot');
  if (!ring || !dot) return;

  document.addEventListener('mousemove', e => {
    dot.style.left  = e.clientX + 'px';
    dot.style.top   = e.clientY + 'px';
    ring.style.left = e.clientX + 'px';
    ring.style.top  = e.clientY + 'px';
  });

  document.querySelectorAll('a, button, .playlist-card, .event-card, .team-card, .ig-post').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
  });
}

/* ── Navigation ──────────────────────────────────────── */
function initNav() {
  const navbar = document.getElementById('navbar');
  const burger = document.getElementById('navBurger');
  const menu   = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    updateActive();
  }, { passive: true });

  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  document.querySelectorAll('[data-scroll]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      menu.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  function updateActive() {
    const scrollY = window.scrollY + 100;
    document.querySelectorAll('section[id]').forEach(sec => {
      const link = document.querySelector(`.nav__link[href="#${sec.id}"]`);
      if (link) link.classList.toggle('active', scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight);
    });
  }
}

/* ── Counters ────────────────────────────────────────── */
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const start  = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / 1600, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(e * target) + '+';
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* ── Scroll Reveal ───────────────────────────────────── */
function initScrollReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      const delay = parseInt(target.dataset.delay || '0', 10);
      setTimeout(() => target.classList.add('revealed'), delay);
      io.unobserve(target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('[data-anim]').forEach(el => io.observe(el));

  const statsEl = document.querySelector('.hero__stats');
  if (statsEl) {
    const io2 = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { animateCounters(); io2.disconnect(); }
    }, { threshold: 0.4 });
    io2.observe(statsEl);
  }
}

/* ── Helpers ─────────────────────────────────────────── */
function genreClass(g) { return 'genre--' + g.toLowerCase(); }

/* Imagen con fallback a gradiente — el usuario pone sus fotos en /img/ */
function imgWithFallback(src, alt, extraStyle = '') {
  return `<img src="${src}" alt="${alt}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;position:absolute;inset:0;${extraStyle}" loading="lazy" onerror="this.style.display='none'" />`;
}

/* ── Render: Playlist card (visual, sin reproductor) ─── */
function renderPlaylistCard(pl) {
  const card = document.createElement('a');
  card.href    = CONFIG.soundcloud;
  card.target  = '_blank';
  card.rel     = 'noopener noreferrer';
  card.className = 'playlist-card';
  card.innerHTML = `
    <div class="playlist-card__cover" style="background:${pl.gradient}">
      ${imgWithFallback(`/img/playlists/${pl.id}.jpg`, pl.title)}
      <div class="playlist-card__cover-overlay">
        <div class="playlist-card__waveform" aria-hidden="true">
          ${Array.from({length:20}, (_,i) => `<span style="height:${Math.random()*60+20}%"></span>`).join('')}
        </div>
      </div>
      <span class="playlist-card__cover-title">${pl.title}</span>
    </div>
    <div class="playlist-card__body">
      <span class="playlist-card__genre ${genreClass(pl.genre)}">${pl.genre}</span>
      <div class="playlist-card__title">${pl.title}</div>
      <div class="playlist-card__meta">
        <span>🎵 ${pl.tracks} tracks</span>
        <span>⏱ ${pl.duration}</span>
      </div>
      <div class="playlist-card__bpm">BPM ${pl.bpm}</div>
      <div class="playlist-card__sc">
        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M11.56 8.87V17h8.76c1.53 0 2.68-1.21 2.68-2.74 0-1.56-1.15-2.74-2.68-2.74-.06 0-.13 0-.19.01C19.82 9.54 18.31 8.5 16.56 8.5c-.56 0-1.09.13-1.56.36-.42-2.24-2.37-3.93-4.73-3.93-2.67 0-4.83 2.16-4.83 4.83 0 .08 0 .16.01.24C3.86 10.37 3 11.47 3 12.75c0 1.53 1.24 2.75 2.75 2.75h1.5V8.87c0-.56.45-1.01 1.01-1.01.55 0 1 .45 1 1.01z"/></svg>
        Escuchar en SoundCloud
      </div>
    </div>`;
  return card;
}

/* ── Render: Event card ──────────────────────────────── */
function renderEventCard(ev) {
  const statusLabel = { upcoming:'PRÓXIMO', past:'PASADO', soldout:'AGOTADO' }[ev.status];
  const card = document.createElement('div');
  card.className = 'event-card';

  // Event image header (background)
  card.innerHTML = `
    <div class="event-card__img" style="background:linear-gradient(135deg,#1a0000,#3a003a)">
      ${imgWithFallback(`/img/events/${ev.id}.jpg`, ev.title, 'border-radius:0;')}
      <div class="event-card__img-overlay"></div>
      <span class="event-card__status status--${ev.status}">${statusLabel}</span>
    </div>
    <div class="event-card__header">
      <div class="event-card__date">
        <span class="event-card__month">${ev.month} ${ev.year}</span>
        <span class="event-card__day">${ev.day}</span>
      </div>
    </div>
    <div class="event-card__body">
      <div class="event-card__title">${ev.title}</div>
      <div class="event-card__venue">📍 ${ev.venue} · ${ev.city}</div>
      <div class="event-card__lineup">
        ${ev.lineup.map(dj => `<span>${dj}</span>`).join('')}
      </div>
      <p class="event-card__desc">${ev.desc}</p>
    </div>
    <div class="event-card__footer">
      <span class="event-card__price">${ev.status === 'soldout' ? '🔥 AGOTADO' : ev.price}</span>
      <a href="${CONFIG.whatsapp}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">
        ${ev.status === 'upcoming' ? 'Reservar' : 'Más info'}
      </a>
    </div>`;
  return card;
}

/* ── Render: Team card ───────────────────────────────── */
function renderTeamCard(dj) {
  const card = document.createElement('div');
  card.className = 'team-card';
  card.setAttribute('data-anim', 'fade-up');
  card.innerHTML = `
    <div class="team-card__avatar" style="background:${dj.gradient}">
      ${imgWithFallback(`/img/team/${dj.id}.jpg`, dj.name, 'border-radius:50%;')}
      <span class="team-card__alias-txt">${dj.alias}</span>
    </div>
    <div class="team-card__name">${dj.name}</div>
    <div class="team-card__specialty">${dj.specialty}</div>
    <p class="team-card__bio">${dj.bio}</p>
    <div class="team-card__footer">
      <div class="team-card__sets"><strong>${dj.sets}</strong>SETS</div>
      <a href="${dj.id === 1 ? CONFIG.instagram : '#'}" target="_blank" rel="noopener noreferrer" class="team-card__ig">${dj.ig}</a>
    </div>`;
  return card;
}

/* ── Render: Instagram post ──────────────────────────── */
function renderIgPost(post) {
  const el = document.createElement('a');
  el.href      = CONFIG.instagram;
  el.target    = '_blank';
  el.rel       = 'noopener noreferrer';
  el.className = 'ig-post';
  el.innerHTML = `
    <div class="ig-post__inner" style="background:${post.gradient}">
      ${imgWithFallback(`/img/instagram/${post.id}.jpg`, `Post ${post.id}`, 'border-radius:0;')}
    </div>
    <div class="ig-post__overlay">
      <div class="ig-post__meta">
        <span>❤️ ${post.likes}</span>
        <span>💬 ${post.comments}</span>
      </div>
    </div>`;
  return el;
}

/* ── Render socials ──────────────────────────────────── */
function renderSocialLink(s) {
  return `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-link">
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">${s.icon}</svg>${s.handle}</a>`;
}

function renderFooterSocial(s) {
  return `<a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.name}">
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">${s.icon}</svg></a>`;
}

/* ── Render all ──────────────────────────────────────── */
function renderAll() {
  // Playlists preview — primeras 4
  const ppGrid = document.getElementById('playlistsPreview');
  PLAYLISTS.slice(0, 4).forEach(pl => ppGrid.appendChild(renderPlaylistCard(pl)));

  // Events preview — próximos 3
  const epGrid = document.getElementById('eventsPreview');
  EVENTS.filter(e => e.status === 'upcoming').slice(0, 3).forEach(ev => epGrid.appendChild(renderEventCard(ev)));

  // Team
  const teamGrid = document.getElementById('teamGrid');
  TEAM.forEach(dj => teamGrid.appendChild(renderTeamCard(dj)));

  // Events full
  renderEvents('all');

  // Playlists full
  renderPlaylists('all');

  // Instagram
  const igGrid = document.getElementById('igGrid');
  INSTAGRAM.forEach(p => igGrid.appendChild(renderIgPost(p)));

  // Contact socials
  const csl = document.getElementById('contactSocialLinks');
  if (csl) csl.innerHTML = SOCIALS.map(renderSocialLink).join('');

  // Footer socials
  const fs = document.getElementById('footerSocials');
  if (fs) fs.innerHTML = SOCIALS.map(renderFooterSocial).join('');
}

/* ── Events filter ───────────────────────────────────── */
function renderEvents(filter) {
  const grid = document.getElementById('eventsGrid');
  grid.innerHTML = '';
  const list = filter === 'all' ? EVENTS : EVENTS.filter(e => e.status === filter);
  list.forEach((ev, i) => {
    const card = renderEventCard(ev);
    card.setAttribute('data-anim', 'fade-up');
    card.style.transitionDelay = (i % 3 * 80) + 'ms';
    grid.appendChild(card);
  });
  initScrollReveal();
}

function initEventFilters() {
  document.querySelectorAll('#eventos .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#eventos .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderEvents(btn.dataset.filter);
    });
  });
}

/* ── Playlists filter ────────────────────────────────── */
function renderPlaylists(genre) {
  const grid = document.getElementById('playlistsGrid');
  grid.innerHTML = '';
  const list = genre === 'all' ? PLAYLISTS : PLAYLISTS.filter(p => p.genre === genre);
  list.forEach((pl, i) => {
    const card = renderPlaylistCard(pl);
    card.setAttribute('data-anim', 'fade-up');
    card.style.transitionDelay = (i % 4 * 60) + 'ms';
    grid.appendChild(card);
  });
  initScrollReveal();
}

function initPlaylistFilters() {
  document.querySelectorAll('#playlists .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#playlists .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPlaylists(btn.dataset.genre);
    });
  });
}

/* ── Contact form ────────────────────────────────────── */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    let valid = true;

    const fname  = form.querySelector('#fname');
    const femail = form.querySelector('#femail');
    const fmsg   = form.querySelector('#fmsg');

    const err   = (el, id, msg) => { document.getElementById(id).textContent = msg; el.style.borderColor = 'var(--red)'; valid = false; };
    const clear = (el, id)      => { document.getElementById(id).textContent = ''; el.style.borderColor = ''; };

    clear(fname, 'fnameErr'); clear(femail, 'femailErr'); clear(fmsg, 'fmsgErr');
    if (!fname.value.trim())  err(fname,  'fnameErr',  'El nombre es requerido.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(femail.value)) err(femail, 'femailErr', 'Introduce un email válido.');
    if (!fmsg.value.trim())   err(fmsg,   'fmsgErr',   'El mensaje es requerido.');
    if (!valid) return;

    const btn = document.getElementById('submitBtn');
    btn.querySelector('.btn-label').hidden  = true;
    btn.querySelector('.btn-loading').hidden = false;
    btn.disabled = true;

    try {
      const res  = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:      fname.value.trim(),
          email:     femail.value.trim(),
          eventType: form.querySelector('#ftype').value,
          date:      form.querySelector('#fdate').value,
          message:   fmsg.value.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) { form.reset(); success.removeAttribute('hidden'); setTimeout(() => success.setAttribute('hidden',''), 6000); }
    } catch { alert('Error al enviar. Inténtalo de nuevo o escríbenos por WhatsApp.'); }
    finally {
      btn.querySelector('.btn-label').hidden  = false;
      btn.querySelector('.btn-loading').hidden = true;
      btn.disabled = false;
    }
  });
}

/* ── Newsletter ──────────────────────────────────────── */
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  const ok   = document.getElementById('nlOk');
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const email = form.querySelector('input').value;
    if (!email) return;
    try { await fetch('/api/newsletter', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email }) }); } catch {}
    form.style.display = 'none';
    ok.removeAttribute('hidden');
  });
}

/* ── Scroll to top ───────────────────────────────────── */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Boot ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  renderAll();
  initScrollReveal();
  initNav();
  initEventFilters();
  initPlaylistFilters();
  initScrollTop();
  initContactForm();
  initNewsletter();

  const canvas = document.getElementById('particleCanvas');
  if (canvas) setTimeout(() => new ParticleSystem(canvas), 400);

  setTimeout(initCursor, 700);

  console.log('%c DJS.PLUS ', 'background:#FF0000;color:#fff;font-weight:900;padding:6px 14px;border-radius:4px;font-size:14px');
  console.log('%c djplustalavera@gmail.com | 664 425 988 🎵 ', 'color:#6A0DAD;font-size:11px');
});
