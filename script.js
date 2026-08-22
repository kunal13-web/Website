// =========================================================================
// KRIDHA FOOD SERVICE — SITE SCRIPT
// =========================================================================

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------------- Mobile nav toggle ---------------- */
const header = document.querySelector('.site-header');
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  const open = header.classList.toggle('nav-open');
  hamburger.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.main-nav a').forEach(a => {
  a.addEventListener('click', () => header.classList.remove('nav-open'));
});

/* ---------------- Scroll reveal ---------------- */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

/* ---------------- Day-wise Today's Menu ---------------- */
const DAY_ORDER = ["SUNDAY","MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY"];
const dayTabsEl = document.getElementById('dayTabs');
const dayPanelEl = document.getElementById('dayPanel');

function renderDayPanel(day) {
  const data = KRIDHA_MENU[day];
  if (!data) return;
  dayPanelEl.innerHTML = `
    <div class="day-panel__special">✨ ${data.special}</div>
    <div>
      <h4>Breakfast &middot; 7:00–8:00 AM</h4>
      <ul>${data.breakfast.map(i => `<li>${i}</li>`).join('')}</ul>
    </div>
    <div>
      <h4>Dinner &middot; 7:00–9:00 PM</h4>
      <ul>${data.dinner.map(i => `<li>${i}</li>`).join('')}</ul>
    </div>
  `;
}

function setActiveTab(day) {
  document.querySelectorAll('.day-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.day === day);
  });
  renderDayPanel(day);
}

DAY_ORDER.forEach(day => {
  const btn = document.createElement('button');
  btn.className = 'day-tab';
  btn.dataset.day = day;
  btn.setAttribute('role', 'tab');
  btn.textContent = day.charAt(0) + day.slice(1).toLowerCase();
  btn.addEventListener('click', () => setActiveTab(day));
  dayTabsEl.appendChild(btn);
});

const todayName = DAY_ORDER[new Date().getDay()];
setActiveTab(todayName);

/* ---------------- Contact form -> WhatsApp ---------------- */
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(contactForm);
  const name = fd.get('name') || '';
  const phone = fd.get('phone') || '';
  const interest = fd.get('interest') || '';
  const message = fd.get('message') || '';

  const text = `Hi Kridha Food Service, my name is ${name} (${phone}).\nI'm interested in: ${interest}.\n${message ? 'Message: ' + message : ''}`;
  window.location.href = `https://api.whatsapp.com/send?phone=918676068762&text=${encodeURIComponent(text)}`;
});
