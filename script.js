(function () {
  'use strict';

  
  const $ = window.jQuery;

  function initPage() {
    const intro = document.getElementById('intro');
    if (intro) window.setTimeout(() => intro.classList.add('hide'), 1600);

    const nav = document.querySelector('.site-nav');
    const onScroll = () => {
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', function (event) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const collapse = document.querySelector('.navbar-collapse.show');
        if (collapse && window.bootstrap) {
          const instance = window.bootstrap.Collapse.getInstance(collapse);
          if (instance) instance.hide();
        }
      });
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    } else {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    }

    const models = {
      '911': { name: 'PORSCHE 911 TURBO S', price: 114400, image: 'https://prs.porsche.com/iod/image/UZ/992452/1/N4Igxg9gdgZglgcxALlAQynAtmgLnaAZxQG0BdAGnDSwFMAnNFUOAExRFoA9cBaAGwgB3XjHrQ+-WjFwgqEAA74izEADc09OBlnIQrWoQDWuRSAC+5qrShq44qHSi6W7PQHk0hOMXlKCUMSollT8iAAW+FBIqCBsHAAiAIIAmnIgisqBzCEgCuKsAK5gLnFuIACcFQBMACwArNXpmQFBoJCwiKQgAAwAiukAjAAqTVQAzABC4+njADK16bUA4gAK6fUAHABa6QBsSQDs6YdJANLpFdsAounXALJjIMuDy+kAkgDqPelzy8MJABKc3SfUGAClQQA1GZUKG7SjgCCFZz0ACeHAAqrsqFgIAZ+ClaJoUNUetVDpYrCBCLRcFEEG0QDAIPQcLoQAArBS0JBUXCMQIKTQ2XQwND8WmWIA?clientId=icc' },
      'Cayenne': { name: 'PORSCHE CAYENNE', price: 88900, image: 'https://prs.porsche.com/iod/image/UZ/9YBCP1/1/N4Igxg9gdgZglgcxALlAQynAtmgLnaAZxQG0BdAGnDSwFMAnNFUOAExRFoA9cBaAGwgB3XjHrQ+-WjFwgqEAA74izEADc09OBlnIQrWoQDWuRSAC+5qrShq44qHSi6W7PQHU4UVgBUArlBQtPxyIIrKUMSollT8iAAW+FBIqCBsHAAiAIIAmqHhBJHMMSAK4qx+YC5pbiAAnDkAQgDCAAoAjPlKhVGgkLCIpCAADACKoe0+AEyhAMwALHNZnVTzAOwASqHzAGIzVACsABrNoQBsWWvnANJ15wBy96FrWdehAOLt76EAku7DoQAMu8fBkNoDQqN2hlIQA1WYgSjgCABXD0ACeHAAqgAtUJYCAGfg5WiaFBTYZTNaWKwgQi0XBJBC9EAwCD0HC6EAAKwUtCQVDRGEICk0Nl0MDQ-HpliAA?clientId=icc' },
      'Taycan': { name: 'PORSCHE TAYCAN TURBO S', price: 99400, image: 'https://ev-database.org/img/auto/Porsche_Taycan_Turbo_S/Porsche_Taycan_Turbo_S-01@2x.jpg' }
    };
    const modelSelect = document.getElementById('modelSelect');
    const car = document.getElementById('configCar');
    const visualModel = document.getElementById('visualModel');
    const totalPrice = document.getElementById('totalPrice');

    function updatePrice() {
      if (!modelSelect || !totalPrice) return;
      let price = models[modelSelect.value].price;
      if (document.getElementById('sportPackage')?.checked) price += 2400;
      if (document.getElementById('exhaustPackage')?.checked) price += 3100;
      totalPrice.textContent = '$' + price.toLocaleString('en-US');
    }
    function updateModel() {
      if (!modelSelect) return;
      const model = models[modelSelect.value];
      if (visualModel) visualModel.textContent = model.name;
      if (car) car.src = model.image;
      updatePrice();
    }
    if (modelSelect) modelSelect.addEventListener('change', updateModel);
    ['sportPackage', 'exhaustPackage'].forEach(id => {
      document.getElementById(id)?.addEventListener('change', updatePrice);
    });

    document.querySelectorAll('.swatch').forEach(swatch => {
      swatch.addEventListener('click', function () {
        document.querySelectorAll('.swatch').forEach(item => item.classList.remove('active'));
        this.classList.add('active');
        const name = this.dataset.name || 'Selected color';
        const color = this.dataset.color || '#e9e9e7';
        const colorName = document.getElementById('colorName');
        if (colorName) colorName.textContent = name.toUpperCase();
        if (car) car.style.filter = 'grayscale(.55) sepia(.18) saturate(1.5) drop-shadow(0 0 18px ' + color + '55)';
      });
    });

    document.querySelectorAll('[data-model]').forEach(link => {
      link.addEventListener('click', function () {
        if (modelSelect && models[this.dataset.model]) {
          modelSelect.value = this.dataset.model;
          updateModel();
        }
      });
    });

    const requestBtn = document.getElementById('requestBtn');
    if (requestBtn) requestBtn.addEventListener('click', function () {
      const toast = document.getElementById('toastMessage');
      if (!toast) return;
      const model = models[modelSelect ? modelSelect.value : '911'].name;
      toast.textContent = model + ' uchun so‘rov demo tarzida tayyorlandi.';
      toast.classList.add('show');
      window.setTimeout(() => toast.classList.remove('show'), 3200);
    });

    // If jQuery is available, use it for a small enhancement (the rest has a native fallback).
    if ($) {
      $('body').addClass('jquery-ready');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
  } else {
    initPage();
  }
})();
