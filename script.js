'use strict';

// All copy and image URLs below are fixed site content. User input is never
// interpolated into HTML; text is inserted with textContent for XSS resistance.
const photo = (id, width = 900, quality = 82) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;

const photos = {
  cosmetic: photo('photo-1704579924216-31ef96f7e008'),
  whitening: photo('photo-1684607632687-50fd26c8a186'),
  implants: photo('photo-1629909613654-28e377c37b09'),
  aligners: photo('photo-1704455306251-b4634215d98f'),
  veneers: photo('photo-1704579924216-31ef96f7e008'),
  general: photo('photo-1684607632687-50fd26c8a186')
};

function makeImage(src, alt, className = '') {
  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.className = className;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  img.addEventListener('error', () => {
    img.classList.add('image-unavailable');
    img.removeAttribute('src');
    img.alt = `${alt} (image unavailable)`;
  }, { once: true });
  return img;
}

function makeLink(href, label, className = '') {
  const link = document.createElement('a');
  link.href = href;
  link.textContent = label;
  if (className) link.className = className;
  return link;
}

const services = [
  ['01', 'Cosmetic Dentistry', 'Thoughtful enhancements that bring balance, confidence and your most natural smile forward.', photos.cosmetic],
  ['02', 'Teeth Whitening', 'A brighter smile, beautifully and safely tailored to your individual needs.', photos.whitening],
  ['03', 'Dental Implants', 'Long-lasting, natural-looking solutions designed around your comfort and wellbeing.', photos.implants],
  ['04', 'Clear Aligners', 'A discreet, considered approach to a straighter smile—made to fit your life.', photos.aligners],
  ['05', 'Porcelain Veneers', 'Fine-detail artistry and modern materials for a seamless, luminous finish.', photos.veneers],
  ['06', 'General Dentistry', 'Preventive care and gentle treatments that help keep your smile healthy for life.', photos.general]
];

const serviceGrid = document.querySelector('#service-grid');
services.forEach(([number, title, description, image]) => {
  const card = document.createElement('article');
  card.className = 'service-card';
  const media = document.createElement('div');
  media.className = 'service-photo';
  media.append(makeImage(image, `${title} at DENTALUX`));
  const count = document.createElement('span');
  count.textContent = number;
  const arrow = makeLink('#appointment', '↗');
  arrow.setAttribute('aria-label', `Enquire about ${title}`);
  media.append(count, arrow);
  const info = document.createElement('div');
  info.className = 'service-info';
  const heading = document.createElement('h3');
  heading.textContent = title;
  const copy = document.createElement('p');
  copy.textContent = description;
  info.append(heading, copy, makeLink('#appointment', 'Discover treatment ↗', 'learn-link'));
  card.append(media, info);
  serviceGrid.append(card);
});

const doctors = [
  ['Dr. Amelia Carter', 'Lead Cosmetic Dentist', 'DDS, 15 years experience', 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85'],
  ['Dr. James Bennett', 'Implant & Restorative Dentist', 'DMD, 12 years experience', 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85'],
  ['Dr. Sofia Reynolds', 'Orthodontist', 'DDS, 10 years experience', 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85']
];
const doctorGrid = document.querySelector('#doctor-grid');
doctors.forEach(([name, specialty, experience, image], index) => {
  const card = document.createElement('article');
  card.className = 'doctor-card';
  const media = document.createElement('div');
  media.className = 'doctor-photo';
  media.append(makeImage(image, `Representative portrait for ${name}`));
  const number = document.createElement('span');
  number.textContent = `0${index + 1}`;
  media.append(number);
  const meta = document.createElement('div');
  meta.className = 'doctor-meta';
  const text = document.createElement('div');
  const heading = document.createElement('h3');
  heading.textContent = name;
  const role = document.createElement('p');
  role.textContent = specialty;
  text.append(heading, role);
  const arrow = document.createElement('span');
  arrow.className = 'doctor-arrow';
  arrow.textContent = '↗';
  meta.append(text, arrow);
  const exp = document.createElement('small');
  exp.textContent = experience;
  card.append(media, meta, exp);
  doctorGrid.append(card);
});

const faqs = [
  ['What should I expect at my first visit?', 'Your first appointment is all about getting to know you. We’ll talk through your goals, complete a thoughtful assessment and create a care plan together—at a pace that feels right.'],
  ['Do you offer payment plans?', 'We’ll walk you through transparent fees and available payment options before treatment begins. Our team is happy to help you find an approach that works for you.'],
  ['How often should I visit the dentist?', 'For many people, a check-up every six months is a helpful starting point. Your dentist will recommend a schedule based on your individual oral health needs.'],
  ['Can I book a consultation before deciding on treatment?', 'Absolutely. We welcome consultations so you can explore your options, ask questions and make an informed decision without pressure.']
];
const faqList = document.querySelector('#faq-list');
faqs.forEach(([question, answer], index) => {
  const item = document.createElement('div');
  item.className = `faq-item${index === 0 ? ' active' : ''}`;
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-expanded', String(index === 0));
  button.setAttribute('aria-controls', `faq-answer-${index}`);
  const title = document.createElement('span');
  title.textContent = question;
  const symbol = document.createElement('span');
  symbol.className = 'faq-symbol';
  symbol.textContent = index === 0 ? '−' : '+';
  button.append(title, symbol);
  const copy = document.createElement('p');
  copy.id = `faq-answer-${index}`;
  copy.textContent = answer;
  copy.hidden = index !== 0;
  button.addEventListener('click', () => {
    const opening = !item.classList.contains('active');
    faqList.querySelectorAll('.faq-item').forEach((row) => {
      row.classList.remove('active');
      row.querySelector('button').setAttribute('aria-expanded', 'false');
      row.querySelector('.faq-symbol').textContent = '+';
      row.querySelector('p').hidden = true;
    });
    if (opening) {
      item.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
      symbol.textContent = '−';
      copy.hidden = false;
    }
  });
  item.append(button, copy);
  faqList.append(item);
});

const menuToggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('#site-nav');
function closeMenu() {
  nav.classList.remove('nav-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('nav-open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const header = document.querySelector('.header');
const updateHeader = () => header.classList.toggle('header-scrolled', window.scrollY > 24);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const reviews = [
  ['From the moment I walked in, I felt completely at ease. Everyone took the time to explain things and made the whole experience feel effortless.', 'EM', 'Emily M.'],
  ['The team are warm, thoughtful and incredibly professional. I never felt rushed, and I’m so happy with the care I received.', 'JL', 'Jordan L.'],
  ['A genuinely lovely experience. The clinic is beautiful, the team listened to what I wanted, and I felt looked after at every step.', 'SR', 'Sophie R.']
];
let reviewIndex = 0;
function showReview() {
  const [quote, initials, name] = reviews[reviewIndex];
  document.querySelector('#quote-text').textContent = quote;
  document.querySelector('#quote-avatar').textContent = initials;
  document.querySelector('#quote-name').textContent = name;
  document.querySelector('#quote-count').textContent = `0${reviewIndex + 1} / 03`;
}
document.querySelector('#quote-prev').addEventListener('click', () => {
  reviewIndex = (reviewIndex + reviews.length - 1) % reviews.length;
  showReview();
});
document.querySelector('#quote-next').addEventListener('click', () => {
  reviewIndex = (reviewIndex + 1) % reviews.length;
  showReview();
});

const dateInput = document.querySelector('#preferred-date');
const today = new Date();
dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const bookingForm = document.querySelector('#booking-form');
const success = document.querySelector('#booking-success');
bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  // Deliberately do not send, log, or persist personal data in this static demo.
  bookingForm.hidden = true;
  success.hidden = false;
});
document.querySelector('#another-request').addEventListener('click', () => {
  bookingForm.reset();
  bookingForm.hidden = false;
  success.hidden = true;
});
