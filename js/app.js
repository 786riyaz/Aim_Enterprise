// Offcanvas open/close wiring (uses showCanvas2/hideCanvas2 from offcanvas.js)
document.querySelector('.open-offcanvas')?.addEventListener('click', showCanvas2);
document.querySelector('.close-offcanvas')?.addEventListener('click', hideCanvas2);
document.querySelectorAll('.offcanvas__menu-2 a').forEach(a => a.addEventListener('click', hideCanvas2));

// Animated progress bars on scroll into view
const bars = document.querySelectorAll('.sonny_progressbar .bar');
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      el.style.width = el.dataset.target + '%';
      barObserver.unobserve(el);
    }
  });
}, { threshold: 0.4 });
bars.forEach(b => barObserver.observe(b));

// Swiper testimonials
if (window.Swiper) {
  new Swiper('.testi-swiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: { delay: 4500 },
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: { 800: { slidesPerView: 2 } }
  });
}

// Magnific Popup gallery
if (window.jQuery) {
  jQuery('.gallery__grid').magnificPopup({
    delegate: 'a',
    type: 'image',
    gallery: { enabled: true }
  });
}

// Contact form (demo only, no backend)
document.getElementById('contactForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  document.getElementById('formNote').textContent = "Thanks! This is a demo form — no data was sent.";
  this.reset();
});
