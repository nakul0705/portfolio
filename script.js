/* Expert portfolio JS
   - Typewriter (user chose ON)
   - Reveal on scroll (IntersectionObserver)
   - Simple tilt on hover (pointermove)
   - Subtle blob parallax (mouse)
   - Theme switch and mobile menu
   - Skill-bar animation on view
*/

document.addEventListener('DOMContentLoaded', () => {
    // set year
    document.getElementById('year').textContent = new Date().getFullYear();
  
    // ---------- TYPEWRITER ----------
    const phrases = [
      "I craft premium, usable interfaces.",
      "I focus on performance & accessibility.",
      "I build responsive, animated UIs.",
      "Available for internships & freelance."
    ];
    let charIdx = 0, phraseIdx = 0;
    const typedEl = document.getElementById('typed');
    const typeSpeed = 36;
    const pause = 1200;
  
    function type() {
      const phrase = phrases[phraseIdx];
      if (charIdx <= phrase.length) {
        typedEl.textContent = phrase.slice(0, charIdx++);
        setTimeout(type, typeSpeed);
      } else {
        setTimeout(() => erase(), pause);
      }
    }
    function erase() {
      const phrase = phrases[phraseIdx];
      if (charIdx >= 0) {
        typedEl.textContent = phrase.slice(0, charIdx--);
        setTimeout(erase, 22);
      } else {
        phraseIdx = (phraseIdx + 1) % phrases.length;
        charIdx = 0;
        setTimeout(type, 120);
      }
    }
    type();
  
    // ---------- REVEAL ON SCROLL ----------
    const reveals = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.16 });
    reveals.forEach(r => io.observe(r));
  
    // ---------- SIMPLE TILT ----------
    function applyTilt(el, intensity = 10) {
      el.addEventListener('pointermove', (ev) => {
        const rect = el.getBoundingClientRect();
        const x = (ev.clientX - rect.left) / rect.width;
        const y = (ev.clientY - rect.top) / rect.height;
        const rotY = (x - 0.5) * intensity;
        const rotX = (0.5 - y) * intensity;
        el.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    }
    const tiltEl = document.querySelector('[data-tilt]');
    if (tiltEl) applyTilt(tiltEl, 8);
  
    // ---------- BLOBS PARALLAX (subtle) ----------
    const blobs = document.querySelectorAll('.blob');
    window.addEventListener('mousemove', (e) => {
      const w = window.innerWidth, h = window.innerHeight;
      const nx = (e.clientX / w) - 0.5;
      const ny = (e.clientY / h) - 0.5;
      blobs.forEach((b, i) => {
        const speed = (i + 1) * 6; // subtle (2B choice)
        b.style.transform = `translate3d(${nx * speed}px, ${ny * speed}px, 0)`;
      });
    });
  
    // ---------- THEME SWITCH ----------
    const themeBtn = document.getElementById('themeSwitch');
    themeBtn.addEventListener('click', () => {
      if (document.body.classList.contains('theme-blackgold')) {
        document.body.classList.remove('theme-blackgold');
        document.body.classList.add('theme-light');
      } else if (document.body.classList.contains('theme-light')) {
        document.body.classList.remove('theme-light');
        document.body.classList.add('theme-blackgold');
      } else {
        document.body.classList.add('theme-blackgold');
      }
    });
  
    // ---------- MOBILE MENU ----------
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (menuBtn) {
      menuBtn.addEventListener('click', () => {
        mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
      });
    }
    mobileMenu.querySelectorAll('.mobile-link').forEach(a => a.addEventListener('click', () => mobileMenu.style.display = 'none'));
  
    // ---------- CONTACT FORM (demo only) ----------
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thanks! Message sent (demo). Replace this with real email handling or API.');
      form.reset();
    });
  
    // ---------- SKILL BARS (animate when visible) ----------
    const skillsSection = document.getElementById('skills');
    const skillObserver = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.querySelectorAll('.skill-progress').forEach(sp => {
            const w = sp.getAttribute('data-width') || '80%';
            sp.style.width = w;
          });
          skillObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.25 });
    if (skillsSection) skillObserver.observe(skillsSection);
  });
  