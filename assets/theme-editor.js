function initCarousel() {
  const tracks = document.querySelectorAll('.carousel-track');

  tracks.forEach(track => {
    if (track.dataset.initialized === 'true') return;
    track.dataset.initialized = 'true';

    const wrapper = track.closest('.carousel-wrapper');
    if (!wrapper) return;

    const left = wrapper.querySelector('.carousel-arrow.left');
    const right = wrapper.querySelector('.carousel-arrow.right');
    const items = track.querySelectorAll('.carousel-item');
    if (!items.length) return;

    const autoplay = wrapper.dataset.autoplay === 'true';
    const speed = parseInt(wrapper.dataset.autoplaySpeed) || 3000;
    const desktopItems = parseInt(wrapper.dataset.desktopItems) || 4;
    const mobileItems = parseInt(wrapper.dataset.mobileItems) || 2;
    const spacing = wrapper.dataset.spacing || 'medium';

    let gap = 16;
    if (spacing === 'small') gap = 8;
    if (spacing === 'large') gap = 24;

    function updateItemWidth() {
      const isMobile = window.innerWidth < 768;
      const perSlide = isMobile ? mobileItems : desktopItems;
      const containerWidth = track.clientWidth;

      items.forEach(item => {
        item.style.minWidth =
          (containerWidth - gap * (perSlide - 1)) / perSlide + 'px';
        item.style.marginRight = gap + 'px';
      });
    }

    updateItemWidth();
    window.addEventListener('resize', updateItemWidth);

    if (left) {
      left.addEventListener('click', () => {
        track.scrollBy({ left: -(items[0].offsetWidth + gap), behavior: 'smooth' });
      });
    }

    if (right) {
      right.addEventListener('click', () => {
        track.scrollBy({ left: items[0].offsetWidth + gap, behavior: 'smooth' });
      });
    }

    if (autoplay) {
      setInterval(() => {
        const step = items[0].offsetWidth + gap;
        const max = track.scrollWidth - track.clientWidth;

        if (track.scrollLeft + step >= max) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: step, behavior: 'smooth' });
        }
      }, speed);
    }
  });
}

/* 🔥 REQUIRED hooks for Dawn */
document.addEventListener('DOMContentLoaded', initCarousel);
document.addEventListener('shopify:section:load', initCarousel);
document.addEventListener('shopify:section:select', initCarousel);
