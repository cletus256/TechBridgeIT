const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Open menu' : 'Close menu');
  mainNav.classList.toggle('is-open', !expanded);
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
  mainNav.classList.remove('is-open');
}));

const testimonials = [
  { quote: 'Clear answers. Technology that fits your business. A friendly expert who remembers your name.', name: 'The TechBridgeIT promise', role: 'Straightforward help, from real people', avatar: '✳' },
  { quote: 'We explain your options in plain English, agree on a practical plan, and make sure you know what happens next.', name: 'The TechBridgeIT approach', role: 'Clear advice, without the jargon', avatar: '✓' },
  { quote: 'Good IT is a relationship. We get to know your business, and stay in your corner as it grows.', name: 'The TechBridgeIT commitment', role: 'A reliable team, right here in Uganda', avatar: '↗' }
];
let testimonialIndex = 0;
function showTestimonial(index) {
  testimonialIndex = (index + testimonials.length) % testimonials.length;
  const item = testimonials[testimonialIndex];
  document.querySelector('#quote-text').textContent = item.quote;
  document.querySelector('#quote-name').textContent = item.name;
  document.querySelector('#quote-role').textContent = item.role;
  document.querySelector('#quote-avatar').textContent = item.avatar;
  document.querySelector('#quote-count').innerHTML = `${String(testimonialIndex + 1).padStart(2, '0')} <i>/</i> 0${testimonials.length}`;
}
const previousQuote = document.querySelector('#quote-prev');
const nextQuote = document.querySelector('#quote-next');
if (previousQuote && nextQuote) {
  previousQuote.addEventListener('click', () => showTestimonial(testimonialIndex - 1));
  nextQuote.addEventListener('click', () => showTestimonial(testimonialIndex + 1));
}

document.querySelectorAll('.faq-list details').forEach(detail => detail.addEventListener('toggle', () => {
  if (detail.open) document.querySelectorAll('.faq-list details').forEach(other => { if (other !== detail) other.open = false; });
}));

const contactForm = document.querySelector('#contact-form');
contactForm?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    'Hello TechBridgeIT! I’d like to talk about your IT solutions.',
    '',
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `Service: ${data.get('service')}`,
    `Message: ${data.get('message')}`
  ].join('\n');
  const subject = `TechBridgeIT enquiry: ${data.get('service')}`;
  const emailUrl = `mailto:cletuskyle2@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  window.location.href = emailUrl;
  const feedback = document.querySelector('#form-error');
  feedback.textContent = 'Your email draft is ready. Review it in your email app and press Send.';
  feedback.style.color = '#277d4d';
});

document.querySelectorAll('#year').forEach(element => { element.textContent = new Date().getFullYear(); });
