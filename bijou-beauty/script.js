const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('.primary-nav');
menuToggle?.addEventListener('click', () => {
  const open = primaryNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', open);
  menuToggle.querySelector('span').textContent = open ? 'x' : '+';
});
primaryNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  primaryNav.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  if (menuToggle) menuToggle.querySelector('span').textContent = '+';
}));

const slides = [...document.querySelectorAll('.hero-slide')];
let activeSlide = 0;
const count = document.getElementById('slideCount');
function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('is-active', i === activeSlide));
  if (count) count.textContent = `${String(activeSlide + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
}
document.querySelectorAll('.slide-btn').forEach(button => button.addEventListener('click', () => showSlide(activeSlide + (button.dataset.dir === 'next' ? 1 : -1))));
setInterval(() => showSlide(activeSlide + 1), 6200);

const serviceSelect = document.querySelector('select[name="service"]');
document.querySelectorAll('.service-link').forEach(button => button.addEventListener('click', () => {
  if (serviceSelect) serviceSelect.value = button.dataset.service;
  document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
}));

const bookingForm = document.getElementById('bookingForm');
const formStatus = document.getElementById('formStatus');
bookingForm?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const date = data.get('date') ? new Date(`${data.get('date')}T00:00:00`).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const message = `Hello Bijou Beauty Academy, I would like to make an appointment enquiry.%0A%0AName: ${data.get('name')}%0AContact: ${data.get('phone')}%0AEmail: ${data.get('email') || 'Not provided'}%0AService: ${data.get('service')}%0APreferred date: ${date}%0APreferred time: ${data.get('time')}%0AAdditional information: ${data.get('notes') || 'None'}%0A%0AI understand that the appointment is only confirmed once Bijou Beauty Academy approves it.`;
  formStatus.textContent = 'Opening WhatsApp with your enquiry-';
  window.open(`https://wa.me/27619460014?text=${message}`, '_blank', 'noopener');
});

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
function closeLightbox() { lightbox.classList.remove('is-open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.querySelector('img').alt;
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}));
document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el)); 
document.getElementById('year').textContent = new Date().getFullYear(); 
