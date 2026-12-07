/**
 * MOTOR GLOBAL DE PARALLAX CONCÉNTRICO PARA ANILLOS SVG (ESTILO ANZSOG)
 * Proyecto: Web RSU - Universidad Norbert Wiener
 * Aplica interpolación suave de escala y opacidad a todos los elementos con .c-parallax--rings
 */

export function initRingsParallax(container = document) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // Si el navegador soporta nativamente CSS View Timeline, la GPU ejecuta las animaciones
  const hasNativeScrollTimeline = CSS.supports && CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  if (hasNativeScrollTimeline) {
    return;
  }

  const ringElements = Array.from(container.querySelectorAll('.c-parallax--rings'));
  if (ringElements.length === 0) return;

  const ringItems = ringElements.map(el => {
    const parentContainer = el.closest('.c-card, .c-carbon-banner, .c-huella-wiener, .c-voluntariado-card, .c-rsu-team-banner') || el.parentElement;
    const parseOpt = (val, fallback) => (val !== undefined && val !== '' ? parseFloat(val) : fallback);
    return {
      el,
      parentContainer,
      scaleStart: parseOpt(el.dataset.scaleStart, 0.85),
      scaleEnd: parseOpt(el.dataset.scaleEnd, 1.12),
      translateXStart: parseOpt(el.dataset.translateXStart, 0),
      translateXEnd: parseOpt(el.dataset.translateXEnd, 0),
      translateYStart: parseOpt(el.dataset.translateYStart, 0),
      translateYEnd: parseOpt(el.dataset.translateYEnd, 0),
      opacityStart: parseOpt(el.dataset.opacityStart, 0.85),
      opacityEnd: parseOpt(el.dataset.opacityEnd, 0.4),
      willChangeActive: false
    };
  });

  let frameTick = 0;

  const updateRings = (scrollY, force = false) => {
    frameTick++;
    if (!force && frameTick % 2 !== 0) return; // Optimización de tasa de refresco a 30-60fps

    const vh = window.innerHeight;

    ringItems.forEach(item => {
      const rect = item.parentContainer.getBoundingClientRect();
      const inView = rect.bottom >= 0 && rect.top <= vh;

      if (inView && !item.willChangeActive) {
        item.el.style.willChange = 'transform, opacity';
        item.willChangeActive = true;
      } else if (!inView && item.willChangeActive) {
        item.el.style.willChange = 'auto';
        item.willChangeActive = false;
        return;
      }

      if (!inView) return;

      // Progreso normalizado de 0 a 1 conforme el bloque cruza el viewport
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const scale = item.scaleStart + (item.scaleEnd - item.scaleStart) * progress;
      const translateX = item.translateXStart + (item.translateXEnd - item.translateXStart) * progress;
      const translateY = item.translateYStart + (item.translateYEnd - item.translateYStart) * progress;
      const opacity = item.opacityStart + (item.opacityEnd - item.opacityStart) * progress;

      item.el.style.transform = `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      item.el.style.opacity = opacity.toFixed(4);
    });
  };

  // Sincronizar con Lenis o con el scroll pasivo nativo
  if (window.lenisInstance) {
    window.lenisInstance.on('scroll', (e) => updateRings(e.scroll));
  } else {
    window.addEventListener('scroll', () => updateRings(window.scrollY), { passive: true });
  }

  // Ejecución inicial para fijar coordenadas iniciales
  updateRings(window.scrollY, true);
}
