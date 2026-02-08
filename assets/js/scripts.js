document.addEventListener("DOMContentLoaded", (event) => {

  const headerBurger = document.querySelector('.header-burger');
  const burgerMenu = document.querySelector('.burger-menu');
  const body = document.body;

  if (headerBurger) {
    headerBurger.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      headerBurger.classList.toggle('active');
      burgerMenu.classList.toggle('active');
      body.classList.toggle('lock');
    });
  }


  const btns = document.querySelectorAll('.blob-btn');

  btns.forEach((btn) => {
    const blob = btn.querySelector('.blob-btn__blob');

    const getBlobSize = (rect) =>
      Math.hypot(rect.width, rect.height) * 2;

    const getRelativePos = (e, rect) => ({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });

    btn.addEventListener('mouseenter', (e) => {
      const rect = btn.getBoundingClientRect();
      const { x, y } = getRelativePos(e, rect);
      const size = getBlobSize(rect);

      gsap.killTweensOf(blob);

      gsap.set(blob, {
        width: size,
        height: size,
        left: x - size / 2,
        top: y - size / 2,
        scale: 0
      });

      gsap.to(blob, {
        scale: 1,
        duration: 0.6,
        ease: 'power3.out',
        force3D: true
      });
    });

    btn.addEventListener('mouseleave', (e) => {
      const rect = btn.getBoundingClientRect();
      const { x, y } = getRelativePos(e, rect);
      const size = blob.offsetWidth || getBlobSize(rect);

      gsap.killTweensOf(blob);


      gsap.to(blob, {
        left: x - size / 2,
        top: y - size / 2,
        scale: 0,
        duration: 0.3,
        ease: 'power2.inOut',
        force3D: true
      });
    });
  });


  document.querySelectorAll(".btn-text-swap").forEach(function (btn) {
    const text = btn.querySelector(".btn__text");

    const tl = gsap.timeline({ paused: true });


    tl.to(text, {
      yPercent: -160,
      duration: 0.45
    })
      .set(text, {
        yPercent: -160
      })
      .to(text, {
        yPercent: 0,
        duration: 0.55
      });
    btn.addEventListener("mouseenter", function () {
      tl.restart();
    });
  });



  //HORIZONT SCROLL
  gsap.registerPlugin(ScrollTrigger);

  const gallery = document.querySelector(".about__gallery");
  const track = document.querySelector(".about__gallery-track");
  const items = gsap.utils.toArray(".about__gallery .gallery-item");

  if (gallery && track && items.length) {

    const OVERLAP = 0.05;

    function build() {
      ScrollTrigger.getAll().forEach(st => {
        if (st.vars && st.vars.id === "aboutGalleryHorizontal") st.kill();
      });

      const vw = window.innerWidth;
      const overlapPx = vw * OVERLAP;
      const step = vw - overlapPx;
      const totalX = step * (items.length - 1);

      items.forEach((el, i) => (el.style.zIndex = String(i + 1)));

      gsap.set(items, { x: (i) => -i * overlapPx });

      gsap.to(track, {
        x: -totalX,
        ease: "none",
        scrollTrigger: {
          id: "aboutGalleryHorizontal",
          trigger: gallery,
          start: "top 2%",
          end: () => `+=${totalX}`,
          scrub: 1,
          pin: true,
        }
      });

      items.forEach((slide, i) => {
        if (i === items.length - 1) return;

        ScrollTrigger.create({
          trigger: gallery,
          start: () => `top top+=${step * i}`,
          end: () => `top top+=${step * (i + 1)}`,
          scrub: true,
          onUpdate: (self) => {
            gsap.to(slide, {
              filter: `brightness(${1 - self.progress * 0.06})`,
              overwrite: true,
              duration: 0
            });
          }
        });
      });
    }

    build();
    window.addEventListener("resize", () => {
      ScrollTrigger.refresh();
      build();
    });
  }


  //SLIDERS
  // Инициализируем слайдер
  const swiper = new Swiper('.detail-slider', {
    loop: true,

    // Основная пагинация - fraction
    pagination: {
      el: '.custom-pagination',
      type: 'fraction',
      formatFractionCurrent: function (number) {
        return number < 10 ? '0' + number : number;
      },
      formatFractionTotal: function (number) {
        return number < 10 ? '0' + number : number;
      },
      renderFraction: function (currentClass, totalClass) {
        return '<span class="' + currentClass + '"></span>' +
          '<span class="swiper-separator"></span>' +
          '<span class="' + totalClass + '"></span>';
      }
    },

    navigation: {
      nextEl: '.detail-side__nav .swiper-button-next',
      prevEl: '.detail-side__nav .swiper-button-prev',
    },

    breakpoints: {
      320: {
        slidesPerView: 1.2,
        spaceBetween: 10,
      },
      768: {
        slidesPerView: 2.5,
        spaceBetween: 20,
      },
      1200: {
        spaceBetween: 80,
        slidesPerView: 2.5,
      },
    },

    on: {
      init: function () {
        createCustomBullets(this);
      },
      slideChange: function () {
        updateCustomBullets(this);
      }
    }
  });

  function createCustomBullets(swiper) {
    const container = document.querySelector('.custom-bullets-container');
    if (!container) return;
    container.innerHTML = '';

    const totalSlides = swiper.slides.length

    for (let i = 0; i < totalSlides; i++) {
      const bullet = document.createElement('span');
      bullet.className = 'custom-bullet';
      bullet.setAttribute('data-slide', i);

      bullet.addEventListener('click', function () {
        const slideIndex = parseInt(this.getAttribute('data-slide'));
        swiper.slideToLoop ? swiper.slideToLoop(slideIndex) : swiper.slideTo(slideIndex);
      });

      container.appendChild(bullet);
    }

    updateCustomBullets(swiper);
  }

  function updateCustomBullets(swiper) {
    const bullets = document.querySelectorAll('.custom-bullet');
    if (!bullets.length) return;

    const activeIndex = swiper.params.loop ? swiper.realIndex : swiper.activeIndex;

    bullets.forEach((bullet, index) => {
      bullet.classList.toggle('active', index === activeIndex);
    });
  }

});

