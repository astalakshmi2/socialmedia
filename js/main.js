/* NovaConnect premium landing interactions */

function initConstellation() {
  const canvas = document.getElementById('constellation');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let width = 0;
  let height = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function initParticles() {
    const count = Math.max(35, Math.floor((width * height) / 23000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.7 + 0.8,
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -20 || p.x > width + 20) p.vx *= -1;
      if (p.y < -20 || p.y > height + 20) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(190, 176, 255, 0.4)';
      ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', () => { resize(); initParticles(); });
  resize();
  initParticles();
  animate();
}

function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({ once: true, duration: 700, easing: 'ease-out-cubic' });
  }
}

function initGSAP() {
  if (typeof gsap === 'undefined') return;

  const timeline = gsap.timeline();
  timeline
    .from('.hero-eyebrow', { y: 26, opacity: 0, duration: 0.8, ease: 'power3.out' })
    .from('.hero-title', { y: 42, opacity: 0, duration: 0.95, ease: 'power3.out' }, '-=0.55')
    .from('.hero-sub', { y: 34, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
    .from('.hero-actions .btn', { y: 22, opacity: 0, stagger: 0.14, duration: 0.7, ease: 'power3.out' }, '-=0.55')
    .from('.hero-meta div', { y: 20, opacity: 0, stagger: 0.12, duration: 0.55, ease: 'power3.out' }, '-=0.6')
    .from('.hero-card', { scale: 0.88, opacity: 0, duration: 0.95, ease: 'back.out(1.7)' }, '-=0.8')
    .from('.hero-chip', { y: 28, opacity: 0, stagger: 0.15, duration: 0.75, ease: 'power3.out' }, '-=0.7');

  document.querySelectorAll('[data-float]').forEach((card, index) => {
    gsap.to(card, {
      y: index % 2 ? '+=22' : '-=20',
      x: index % 3 ? '+=16' : '-=14',
      duration: 4.2 + index * 0.35,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  });

  const chartGraph = document.querySelector('.chart-graph');
  if (chartGraph) {
    gsap.fromTo(chartGraph, { scale: 0.98, opacity: 0.82 }, {
      scale: 1,
      opacity: 1,
      duration: 1.6,
      ease: 'power1.out'
    });

    gsap.to(chartGraph, {
      repeat: -1,
      yoyo: true,
      scale: 1.02,
      duration: 3.8,
      ease: 'sine.inOut',
      delay: 0.6
    });
  }
}

function initThemeToggle() {
  const button = document.getElementById('themeToggle');
  const root = document.documentElement;
  const stored = localStorage.getItem('nova-theme') || 'dark';
  if (stored === 'light') root.setAttribute('data-theme', 'light');

  if (!button) return;
  button.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('nova-theme', next);
    button.innerHTML = next === 'light' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  });
}

function hideLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  setTimeout(() => loader.classList.add('hide'), 900);
}

function activateRipple() {
  document.addEventListener('click', (event) => {
    const target = event.target.closest('.btn, .icon-btn, .feature-card, .game-card, .ai-card, .metric-panel, .chart-card, .insights-card');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
}

function initFloatingCursor() {
  const hero = document.querySelector('.hero-visual');
  if (!hero) return;

  hero.addEventListener('mousemove', (event) => {
    const { left, top, width, height } = hero.getBoundingClientRect();
    const x = (event.clientX - left) / width;
    const y = (event.clientY - top) / height;
    hero.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 12}deg) rotateX(${(0.5 - y) * 12}deg)`;
  });

  hero.addEventListener('mouseleave', () => {
    hero.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
  });
}

function initSectionReveal() {
  const sections = document.querySelectorAll('.feature-card, .ai-card, .game-card, .metric-panel, .chart-card, .insights-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  sections.forEach((section) => observer.observe(section));
}

window.addEventListener('DOMContentLoaded', () => {
  initConstellation();
  initAOS();
  initGSAP();
  initThemeToggle();
  activateRipple();
  initFloatingCursor();
  initSectionReveal();
  hideLoader();
});
