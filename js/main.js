// Main JavaScript file for Varnika
console.log('Varnika website loaded successfully.');

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href').startsWith('#') && !this.dataset.service) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ===================== AUTO-SELECT SERVICE LOGIC =====================
(function () {
  function selectService(name) {
    const selectEl = document.getElementById('qf-service');
    if (!selectEl) return false;

    const query = name.trim().toLowerCase();
    
    // First pass: try exact match
    for (let option of selectEl.options) {
      const val = option.value.trim().toLowerCase();
      if (val === query) {
        selectEl.value = option.value;
        return true;
      }
    }

    // Second pass: fallback to substring match
    for (let option of selectEl.options) {
      const val = option.value.trim().toLowerCase();
      if (val && (val.includes(query) || query.includes(val))) {
        selectEl.value = option.value;
        return true;
      }
    }
    return false;
  }

  function handleRoute() {
    const searchParams = new URLSearchParams(window.location.search || window.location.hash.substring(window.location.hash.indexOf('?')));
    const serviceParam = searchParams.get('service');
    
    if (serviceParam) {
      const decoded = decodeURIComponent(serviceParam);
      if (selectService(decoded)) {
        setTimeout(() => {
          const contactSec = document.getElementById('contact');
          if (contactSec) {
            contactSec.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    }
  }

  // Handle local data-service clicks
  document.addEventListener('click', function (e) {
    const quoteLink = e.target.closest('[data-service]');
    if (quoteLink) {
      const serviceName = quoteLink.getAttribute('data-service');
      if (selectService(serviceName)) {
        e.preventDefault();
        const contactSec = document.getElementById('contact');
        if (contactSec) {
          contactSec.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  });

  // Run on load and hash change
  window.addEventListener('load', handleRoute);
  window.addEventListener('hashchange', handleRoute);
})();

// ===================== QUOTE FORM =====================
(function () {
  const form = document.getElementById('quote-form');
  if (!form) return;

  const STORAGE_KEY = 'varnika_quotes';

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = document.getElementById('qf-name').value.trim();
    const phone   = document.getElementById('qf-phone').value.trim();
    const service = document.getElementById('qf-service').value;
    const qty     = parseInt(document.getElementById('qf-qty').value) || 0;
    const notes   = document.getElementById('qf-notes').value.trim();

    if (!name || !phone || !service) {
      alert('Please fill in your Name, Phone and the Service you need.');
      return;
    }

    // Save to localStorage (admin reads the same key)
    let quotes = [];
    try { quotes = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch (_) {}

    quotes.unshift({
      id: uid(),
      name, phone,
      email: '',
      service, qty, notes,
      status: 'new',
      date: today(),
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes));

    // Show success state
    form.querySelector('.qf-actions').style.display = 'none';
    document.getElementById('qf-confirm-phone').textContent = phone;
    document.getElementById('qf-success').style.display = 'flex';

    // Reset after 8 seconds
    setTimeout(() => {
      form.reset();
      form.querySelector('.qf-actions').style.display = '';
      document.getElementById('qf-success').style.display = 'none';
    }, 8000);
  });
})();
