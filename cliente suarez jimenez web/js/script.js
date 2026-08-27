document.getElementById('year').textContent = new Date().getFullYear();

  // scroll progress + header shadow
  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('progressBar');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    progress.style.width = scrolled + '%';
    header.classList.toggle('scrolled', h.scrollTop > 8);
  }, { passive:true });

  // nav underline indicator
  const navLinks = document.querySelectorAll('#navLinks a');
  const indicator = document.getElementById('linkIndicator');
  navLinks.forEach(a => {
    a.addEventListener('mouseenter', () => {
      indicator.style.left = a.offsetLeft + 'px';
      indicator.style.width = a.offsetWidth + 'px';
    });
  });

  // mobile menu
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => {
    const open = links.style.display === 'flex';
    links.style.display = open ? 'none' : 'flex';
    links.style.cssText += open ? '' : 'position:fixed;top:64px;left:0;right:0;background:#fff;flex-direction:column;padding:22px 28px;gap:16px;border-bottom:1px solid var(--line);z-index:99;';
  });

  // hero cursor glow
  const hero = document.querySelector('.hero');
  hero.addEventListener('mousemove', (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
    hero.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
  });

  // scroll reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // contact form -> mailto (no backend configured yet)
  document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault();
    const f = new FormData(this);
    const body = `Nombre: ${f.get('nombre')}%0DTeléfono: ${f.get('telefono')}%0DCorreo: ${f.get('correo')}%0DÁrea de interés: ${f.get('area')}%0D%0D${f.get('mensaje')}`;
    window.location.href = `mailto:msuarez13@hotmail.com?subject=${encodeURIComponent('Consulta desde la página web')}&body=${body}`;
  });

  // balanza de la justicia: apenas el cursor pasa por cualquier parte del área azul, empieza a moverse y no para
  document.querySelectorAll('.hero, .pull-quote').forEach(zone => {
    const svg = zone.querySelector('.balanza-svg');
    const beam = zone.querySelector('.balanza-beam');
    if (!svg || !beam) return;
    const start = () => beam.classList.add('tilt');
    zone.addEventListener('mouseenter', start);
    zone.addEventListener('click', start);
    svg.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); start(); }
    });
  });
