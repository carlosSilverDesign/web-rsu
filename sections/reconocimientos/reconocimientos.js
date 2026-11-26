/**
 * RECONOCIMIENTOS OBTENIDOS - CONTROLADOR JAVASCRIPT
 * Proyecto: Web RSU - Universidad Norbert Wiener (Brief 8.1)
 * Características: Slider horizontal Swiper v11 con transición suave, autoplay pausado en hover y flechas de navegación
 */

export function initReconocimientos() {
  const sliderEl = document.getElementById('reconocimientos-slider');
  if (!sliderEl) return;

  if (typeof window.Swiper !== 'undefined') {
    const swiperInstance = new window.Swiper(sliderEl, {
      slidesPerView: 1.15,
      spaceBetween: 20,
      grabCursor: true,
      speed: 700,
      loop: false,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },
      navigation: {
        prevEl: '.c-reconocimientos__btn--prev',
        nextEl: '.c-reconocimientos__btn--next'
      },
      pagination: {
        el: '.c-reconocimientos__pagination',
        clickable: true
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 24
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 28
        }
      },
      a11y: {
        prevSlideMessage: 'Reconocimiento anterior',
        nextSlideMessage: 'Reconocimiento siguiente'
      }
    });

    window.reconocimientosSwiperInstance = swiperInstance;
  }
}
