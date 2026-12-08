/**
 * MÓDULO JAVASCRIPT: PROYECTOS EMBLEMÁTICOS Y ACADÉMICOS
 * Proyecto: Web RSU - Universidad Norbert Wiener
 * Brief: Sección 8.3
 * 
 * Funcionalidades:
 * 1. Inicialización de Swiper v11 con vista parcial (peek) del siguiente proyecto y desvanecimiento.
 * 2. Soporte para click en el slide asomado o botones circulares (slideToClickedSlide: true).
 * 3. Galería de fotos con auto-slide y transición suave (crossfade) en proporción 16:9.
 * 4. Filtro interactivo por categorías para las iniciativas académicas destacadas.
 */

export function initProyectosEmblematicos() {
  // ==========================================================================
  // 0. INTERACCIÓN TÁCTIL PARA ÁREAS DE INTERVENCIÓN (CÍRCULO #F9B926 EN MOBILE)
  // ==========================================================================
  const areaCards = document.querySelectorAll('.c-areas-grid .c-area-card');
  if (areaCards.length > 0) {
    areaCards.forEach((card) => {
      card.addEventListener('click', (event) => {
        const isTouchLike = window.matchMedia('(hover: none), (pointer: coarse)').matches;
        if (!isTouchLike) return;

        event.stopPropagation();
        const wasActive = card.classList.contains('is-active');
        areaCards.forEach((c) => c.classList.remove('is-active'));
        if (!wasActive) {
          card.classList.add('is-active');
        }
      });
    });

    document.addEventListener('click', (event) => {
      if (!event.target.closest('.c-areas-grid .c-area-card')) {
        areaCards.forEach((c) => c.classList.remove('is-active'));
      }
    });
  }

  const swiperElement = document.querySelector('.js-proyectos-swiper');
  
  // ==========================================================================
  // 1. CARRUSEL PRINCIPAL DE PROYECTOS EMBLEMÁTICOS
  // ==========================================================================
  // Permite ver un fragmento del siguiente proyecto (peek) con desvanecimiento
  if (swiperElement && typeof window.Swiper !== 'undefined') {
    try {
      const proyectosSwiper = new window.Swiper(swiperElement, {
        // En mobile se ve el proyecto activo y asoma un 8% del siguiente
        slidesPerView: 1.08,
        spaceBetween: 16,
        speed: 450,
        grabCursor: true,
        autoHeight: false,
        watchOverflow: true,
        watchSlidesProgress: true,
        
        // Al hacer click en el elemento siguiente asomado, avanza directamente
        slideToClickedSlide: true,

        // Puntos de ruptura responsive: vista parcial configurable
        breakpoints: {
          640: {
            slidesPerView: 1.12,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 1.16, // En desktop se ve el 1er proyecto completo y 16% del siguiente
            spaceBetween: 28,
          },
        },
        
        // Barra de progreso continua estilo ANZSOG
        pagination: {
          el: '.js-proyectos-progressbar',
          type: 'progressbar',
        },

        // Botones circulares de navegación
        navigation: {
          nextEl: '.js-proyectos-next',
          prevEl: '.js-proyectos-prev',
        },

        // Accesibilidad (WCAG 2.1 AA)
        a11y: {
          prevSlideMessage: 'Proyecto emblemático anterior',
          nextSlideMessage: 'Proyecto emblemático siguiente',
          firstSlideMessage: 'Este es el primer proyecto emblemático',
          lastSlideMessage: 'Este es el último proyecto emblemático',
          paginationBulletMessage: 'Ir al proyecto {{index}}',
        },

        // Soporte de navegación con teclado
        keyboard: {
          enabled: true,
          onlyInViewport: true,
        },
      });

      console.log('✅ Swiper Proyectos Emblemáticos inicializado con peek y slideToClickedSlide.');
    } catch (error) {
      console.warn('⚠️ Error al inicializar Swiper en Proyectos Emblemáticos:', error);
    }
  }

  // ==========================================================================
  // 2. GALERÍAS DE FOTOS 16:9 CON AUTO-SLIDE Y TRANSICIÓN SUAVE (CROSSFADE)
  // ==========================================================================
  const galleryElements = document.querySelectorAll('.js-proyecto-gallery-swiper');
  if (galleryElements.length > 0 && typeof window.Swiper !== 'undefined') {
    galleryElements.forEach((galleryEl) => {
      try {
        new window.Swiper(galleryEl, {
          slidesPerView: 1,
          loop: true,
          speed: 800, // Transición suave entre imágenes
          effect: 'fade',
          fadeEffect: {
            crossFade: true,
          },
          autoplay: {
            delay: 3500, // Pasa automáticamente cada 3.5 segundos
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          },
          pagination: {
            el: galleryEl.querySelector('.js-gallery-pagination'),
            clickable: true,
          },
          nested: true, // Evita conflictos con el slider padre
          touchStartPreventDefault: false,
        });
      } catch (err) {
        console.warn('⚠️ Error al inicializar galería automática 16:9:', err);
      }
    });
    console.log(`✅ ${galleryElements.length} galerías 16:9 con auto-slide inicializadas.`);
  }

  // ==========================================================================
  // 3. SLIDER HORIZONTAL SWIPER Y FILTRO INTERACTIVO DE INICIATIVAS ACADÉMICAS
  // ==========================================================================
  const academicosSliderEl = document.getElementById('academicos-slider');
  const filterBtns = document.querySelectorAll('.c-filter-btn');

  if (academicosSliderEl && typeof window.Swiper !== 'undefined') {
    const wrapper = academicosSliderEl.querySelector('.swiper-wrapper');
    // Guardar referencia de los 11 slides originales para filtrado dinámico
    const originalSlides = Array.from(academicosSliderEl.querySelectorAll('.swiper-slide'));

    const academicosSwiper = new window.Swiper(academicosSliderEl, {
      slidesPerView: 1.15,
      spaceBetween: 16,
      grabCursor: true,
      speed: 600,
      loop: false,
      watchOverflow: true,
      navigation: {
        prevEl: '.c-academicos__btn--prev',
        nextEl: '.c-academicos__btn--next',
      },
      pagination: {
        el: '.c-academicos__pagination',
        clickable: true,
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 28,
        },
      },
      a11y: {
        prevSlideMessage: 'Iniciativa académica anterior',
        nextSlideMessage: 'Iniciativa académica siguiente',
      },
    });

    if (filterBtns.length > 0) {
      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const filter = btn.getAttribute('data-filter');

          // Actualizar estados visuales y accesibilidad
          filterBtns.forEach((b) => {
            b.classList.remove('is-active');
            b.setAttribute('aria-selected', 'false');
          });
          btn.classList.add('is-active');
          btn.setAttribute('aria-selected', 'true');

          // Filtrar slides
          const filteredSlides = filter === 'all'
            ? originalSlides
            : originalSlides.filter((slide) => {
                const card = slide.querySelector('.c-academico-card');
                return card && card.getAttribute('data-category') === filter;
              });

          // Animación suave de transición visual
          if (wrapper) {
            wrapper.style.opacity = '0';
            wrapper.style.transform = 'translateY(6px)';
            wrapper.style.transition = 'opacity 0.2s ease, transform 0.2s ease';

            setTimeout(() => {
              wrapper.innerHTML = '';
              filteredSlides.forEach((slide) => {
                wrapper.appendChild(slide);
              });

              academicosSwiper.slideTo(0, 0);
              academicosSwiper.update();

              wrapper.style.opacity = '1';
              wrapper.style.transform = 'translateY(0)';
            }, 200);
          }

          // En mobile, scroll suave para centrar el botón activo
          if (window.innerWidth <= 768) {
            btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          }
        });
      });
    }

    window.academicosSwiperInstance = academicosSwiper;
    console.log('✅ Swiper horizontal de Iniciativas Académicas inicializado.');
  } else if (filterBtns.length > 0) {
    // Fallback estándar en caso de que Swiper no esté disponible
    const academicCards = document.querySelectorAll('.c-academico-card');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');

        academicCards.forEach((card) => {
          const cardCategory = card.getAttribute('data-category');
          if (filter === 'all' || cardCategory === filter) {
            card.classList.remove('is-hidden');
          } else {
            card.classList.add('is-hidden');
          }
        });
      });
    });
  }
}
