document.querySelectorAll('.yg-carousel').forEach(carousel => {
  const gallery = carousel.querySelector('.yg-gallery');
  const slides = [...gallery.querySelectorAll('figure')];
  const prev = carousel.querySelector('.yg-previous');
  const next = carousel.querySelector('.yg-next');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function nearestSlide() {
    const start = slides[0].offsetLeft;
    return slides.reduce((best, slide, index) =>
      Math.abs(slide.offsetLeft - start - gallery.scrollLeft) <
      Math.abs(slides[best].offsetLeft - start - gallery.scrollLeft) ? index : best, 0);
  }

  function move(direction) {
    const target = slides[nearestSlide() + direction];
    if (target) gallery.scrollTo({
      left: target.offsetLeft - slides[0].offsetLeft,
      behavior: motion.matches ? 'instant' : 'smooth'
    });
  }

  function update() {
    prev.disabled = gallery.scrollLeft < 2;
    next.disabled = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 2;
  }

  prev.hidden = next.hidden = false;
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  gallery.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(gallery);
  update();
});
