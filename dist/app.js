const phone = '66638168686';
const email = 'info@promuaythaihuahin.com';
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
navToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.textContent = open ? 'Close' : 'Menu';
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => nav?.classList.remove('open')));
const observer = new IntersectionObserver(entries => entries.forEach(entry => {if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
const animationObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('is-animated'); animationObserver.unobserve(entry.target); }
}), {threshold:.2});
document.querySelectorAll('[data-animate]').forEach(el => animationObserver.observe(el));
const motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.innerWidth > 700;
if (motionAllowed) {
  const layers = [...document.querySelectorAll('[data-parallax]')];
  let ticking = false;
  const updateParallax = () => {
    const center = window.innerHeight / 2;
    layers.forEach(layer => {
      const speed = Number(layer.dataset.speed || 0);
      const offset = Math.max(-240, Math.min(240, (layer.getBoundingClientRect().top - center) * speed * 1.65));
      layer.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
    });
    ticking = false;
  };
  const requestUpdate = () => { if (!ticking) { ticking = true; requestAnimationFrame(updateParallax); } };
  updateParallax();
  window.addEventListener('scroll', requestUpdate, {passive:true});
  window.addEventListener('resize', requestUpdate);
}
const form = document.querySelector('#enquiry-form');
form?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name');
  const program = data.get('program');
  const message = `Hello Pro Muay Thai Gym, I am ${name}.\n\nI am interested in: ${program}\nLevel: ${data.get('level') || 'Not specified'}\nStart date: ${data.get('start') || 'Not specified'}\nCountry: ${data.get('country') || 'Not specified'}\nWhatsApp: ${data.get('phone') || 'Not specified'}\nEmail: ${data.get('email') || 'Not specified'}\n\nMessage: ${data.get('message') || '—'}`;
  const subject = encodeURIComponent(`Training enquiry — ${program} — ${name}`);
  window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(message)}`;
  window.setTimeout(() => window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener'), 400);
  const note = document.querySelector('.form-note');
  note.textContent = 'Your email draft and WhatsApp message are ready. Please send the message to complete your enquiry.';
});
