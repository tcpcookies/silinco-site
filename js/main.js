/* Silinco Industry (HK) Co., Limited — site interactions */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     CONTACT CONFIG — replace with the customer's real details before go-live
     (currently placeholders; see project notes)
     ------------------------------------------------------------------ */
  var WHATSAPP_NUMBER = '8613800000000'; // international format, digits only
  var CONTACT_EMAIL = 'sales@silinco-hk.com';

  /* ---------- Sticky header shadow ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Year in footer ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Inquiry form -> WhatsApp deep link ---------- */
  var form = document.getElementById('inquiry-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = new FormData(form);
      var lines = [
        'Hello Silinco, I would like to request a quotation.',
        '',
        'Name: ' + (data.get('name') || '-'),
        'Company: ' + (data.get('company') || '-'),
        'Email: ' + (data.get('email') || '-'),
        'Country / Region: ' + (data.get('country') || '-'),
        'Product interest: ' + (data.get('product') || '-'),
        '',
        'Project details:',
        (data.get('message') || '-')
      ];
      var text = lines.join('\n');
      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
      window.open(url, '_blank', 'noopener');

      var status = document.getElementById('form-status');
      if (status) {
        status.textContent =
          'Thanks, ' + (data.get('name') || '') +
          '. WhatsApp is opening with your inquiry pre-filled — press send there to reach our team. You can also email ' +
          CONTACT_EMAIL + '.';
        status.classList.add('show');
      }
    });
  }

  /* ---------- Current year + mailto links ---------- */
  document.querySelectorAll('[data-mailto]').forEach(function (el) {
    el.setAttribute('href', 'mailto:' + CONTACT_EMAIL);
  });
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    el.setAttribute('href', 'https://wa.me/' + WHATSAPP_NUMBER);
  });
})();
