/* ============================================
   EMBERS — interactions
   ============================================ */

// Ambient ember particles rising in the background
(function emberField() {
  const field = document.getElementById('emberField');
  if (!field) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return; // respect reduced motion: skip ambient animation entirely

  const count = window.innerWidth < 640 ? 12 : 22;

  for (let i = 0; i < count; i++) {
    const ember = document.createElement('span');
    const left = Math.random() * 100;
    const duration = 6 + Math.random() * 8;
    const delay = Math.random() * 10;
    const size = 2 + Math.random() * 3;

    ember.style.left = left + 'vw';
    ember.style.animationDuration = duration + 's';
    ember.style.animationDelay = delay + 's';
    ember.style.width = size + 'px';
    ember.style.height = size + 'px';

    field.appendChild(ember);
  }
})();

// "On the grill now" rotating ticker
(function grillTicker() {
  const el = document.getElementById('grillItem');
  if (!el) return;

  const items = [
    'Smoked lamb chops',
    'Peri-peri half chicken',
    'Charred corn & burrata',
    'Grilled prawns, chili lime',
    'Smoked eggplant bharta'
  ];

  let index = 0;

  setInterval(() => {
    index = (index + 1) % items.length;
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = items[index];
      el.style.opacity = '1';
    }, 300);
  }, 3200);
})();

// Order form — front-end only demo behavior
(function orderForm() {
  const form = document.getElementById('orderForm');
  const input = document.getElementById('areaInput');
  const note = document.getElementById('orderNote');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const area = input.value.trim();

    if (!area) {
      note.textContent = "Type your area first so we can check delivery there.";
      input.focus();
      return;
    }

    note.textContent = `Good news — we deliver to ${area}. Expect 25–35 minutes. (Demo only, no backend yet.)`;
    input.value = '';
  });
})();
