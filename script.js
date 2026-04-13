document.addEventListener('DOMContentLoaded', () => {
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow) {
    window.addEventListener('pointermove', (e) => {
      cursorGlow.style.setProperty('--x', `${e.clientX}px`);
      cursorGlow.style.setProperty('--y', `${e.clientY}px`);
    });
  }

  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => mobileMenu.classList.toggle('show'));
  }

  document.querySelectorAll('[data-scroll]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const revealItems = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('in');
    });
  }, { threshold: 0.18 });
  revealItems.forEach(el => observer.observe(el));

  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) link.classList.add('active');
  });

  const configRoot = document.querySelector('[data-configurator]');
  if (configRoot) {
    const state = {
      finish: 'glass',
      size: '120',
      package: 'core',
      support: 'standard'
    };

    const prices = {
      finish: { glass: 0, stone: 900, ceramic: 1400 },
      size: { '120': 0, '160': 1200, island: 2600 },
      package: { core: 0, plus: 1700, pro: 3400 },
      support: { standard: 0, premium: 490 }
    };

    const labels = {
      finish: { glass: 'Satin Glass', stone: 'Composite Stone', ceramic: 'Ceramic Matte' },
      size: { '120': '120 cm Countertop', '160': '160 cm Countertop', island: 'Island Edition' },
      package: { core: 'Core Suite', plus: 'Plus Suite', pro: 'Pro Suite' },
      support: { standard: 'Standard Care', premium: 'Premium Care' }
    };

    const base = 6490;
    const totalEl = document.querySelector('[data-price-total]');
    const summaryEl = document.querySelector('[data-summary]');

    document.querySelectorAll('[data-option]').forEach(card => {
      card.addEventListener('click', () => {
        const group = card.dataset.group;
        const value = card.dataset.value;
        state[group] = value;
        document.querySelectorAll(`[data-group="${group}"]`).forEach(el => el.classList.remove('active'));
        card.classList.add('active');
        render();
      });
    });

    function render() {
      const total = base + prices.finish[state.finish] + prices.size[state.size] + prices.package[state.package] + prices.support[state.support];
      if (totalEl) totalEl.textContent = `€${total.toLocaleString('en-US')}`;
      if (summaryEl) {
        summaryEl.innerHTML = Object.keys(state).map(key => `
          <div class="summary-item"><span>${key[0].toUpperCase() + key.slice(1)}</span><strong>${labels[key][state[key]]}</strong></div>
        `).join('');
      }
    }
    render();
  }
});
