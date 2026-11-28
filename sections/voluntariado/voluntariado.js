/**
 * MÓDULO JAVASCRIPT: VOLUNTARIADO WIENER
 * Proyecto: Web RSU - Universidad Norbert Wiener
 * Brief: Sección 8.4 - Voluntariado
 * 
 * Funcionalidades:
 * 1. Inicialización y soporte para la grilla temática de Voluntariado (4 temáticas fijas).
 * 2. Soporte para enlaces directos / anclas hacia las iniciativas y la Brigada Ambiental.
 * 3. Motor de Parallax concéntrico para los anillos SVG enmascarados de los cards (estilo ANZSOG).
 */

export function initVoluntariado() {
  const section = document.getElementById('voluntariado-section');
  if (!section) return;

  const cards = section.querySelectorAll('.c-voluntariado-card');
  const brigadaBlock = document.getElementById('brigada-ambiental');

  // Asegurar visibilidad de todas las tarjetas temáticas
  cards.forEach(card => {
    card.classList.remove('is-hidden');
  });

  if (brigadaBlock) {
    brigadaBlock.style.display = 'block';
  }

  // Inicializar Parallax de los anillos SVG enmascarados
  initRingsParallax(section);

  console.log('✅ Voluntariado Wiener: Iniciativas, Brigada Ambiental y Anillos Parallax inicializados.');
}

/**
 * Motor de Parallax concéntrico para los anillos SVG enmascarados en las tarjetas
 * Inspirado en la arquitectura de ANZSOG (Lenis scroll tick + interpolación scale/opacity)
 */
function initRingsParallax(section) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // Si el navegador ya soporta nativamente CSS View Timeline, dejamos que la GPU lo maneje
  const hasNativeScrollTimeline = CSS.supports && CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  if (hasNativeScrollTimeline) {
    return;
  }

  const ringItems = Array.from(section.querySelectorAll('.c-voluntariado-card__ring.c-parallax--rings')).map(el => {
    const card = el.closest('.c-voluntariado-card') || el;
    return {
      el,
      card,
      scaleStart: parseFloat(el.dataset.scaleStart) || 0.85,
      scaleEnd: parseFloat(el.dataset.scaleEnd) || 1.1,
      opacityStart: parseFloat(el.dataset.opacityStart) || 0.85,
      opacityEnd: parseFloat(el.dataset.opacityEnd) || 0.4,
      willChangeActive: false
    };
  });

  if (ringItems.length === 0) return;

  let frameTick = 0;

  const updateRings = (scrollY) => {
    frameTick++;
    if (frameTick % 2 !== 0) return; // Optimización de rendimiento a 30-60fps

    const vh = window.innerHeight;

    ringItems.forEach(item => {
      const rect = item.card.getBoundingClientRect();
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

      // Progreso normalizado 0 a 1 conforme el card atraviesa la ventana
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const scale = item.scaleStart + (item.scaleEnd - item.scaleStart) * progress;
      const opacity = item.opacityStart + (item.opacityEnd - item.opacityStart) * progress;

      item.el.style.transform = `scale(${scale.toFixed(4)})`;
      item.el.style.opacity = opacity.toFixed(4);
    });
  };

  // Conectar con la instancia de Lenis del proyecto si existe
  if (window.lenisInstance) {
    window.lenisInstance.on('scroll', (e) => updateRings(e.scroll));
  } else {
    window.addEventListener('scroll', () => updateRings(window.scrollY), { passive: true });
  }

  // Ejecutar una primera vez para sincronizar posición inicial
  updateRings(window.scrollY);
}
