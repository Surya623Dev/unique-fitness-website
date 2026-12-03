(() => {
  const gallery = [...document.querySelectorAll('.facility-card')];
  const viewer = document.querySelector('.gallery-viewer');
  if (viewer && typeof viewer.showModal === 'function') {
    const photo = viewer.querySelector('.viewer-photo');
    let selected = 0;
    function show(index) {
      selected = (index + gallery.length) % gallery.length;
      const card = gallery[selected];
      const image = card.querySelector('img');
      photo.src = image.currentSrc || image.src;
      photo.alt = image.alt;
      viewer.querySelector('#gallery-title').textContent = card.querySelector('b').textContent;
      viewer.querySelector('.viewer-count').textContent = 'Concept photo · ' + (selected + 1) + ' / ' + gallery.length;
    }
    gallery.forEach((card, index) => {
      const trigger = card.querySelector('.gallery-open');
      trigger.hidden = false;
      trigger.addEventListener('click', () => {
        show(index);
        viewer.showModal();
      });
    });
    viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
    viewer.querySelectorAll('[data-step]').forEach(button => {
      button.addEventListener('click', () => show(selected + Number(button.dataset.step)));
    });
    viewer.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        show(selected + (event.key === 'ArrowRight' ? 1 : -1));
      }
    });
  }

  const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  document.querySelectorAll('.hero, .facility-card').forEach(surface => {
    let frame = 0;
    let pointerX, pointerY;
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      surface.style.removeProperty('--pointer-x');
      surface.style.removeProperty('--pointer-y');
    }
    surface.addEventListener('pointermove', event => {
      if (!motion.matches || event.pointerType === 'touch') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = surface.getBoundingClientRect();
        surface.style.setProperty('--pointer-x', ((pointerX - rect.left) / rect.width - 0.5) * 2);
        surface.style.setProperty('--pointer-y', ((pointerY - rect.top) / rect.height - 0.5) * 2);
      });
    });
    surface.addEventListener('pointerleave', reset);
    surface.addEventListener('pointercancel', reset);
    motion.addEventListener('change', reset);
  });
})();
