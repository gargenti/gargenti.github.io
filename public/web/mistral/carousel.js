const carousel = document.querySelector(".carousel");
const controls = carousel.querySelector(".carousel-controls");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const archive = document.querySelector(".event-archive");
const shareStatus = document.querySelector(".share-status");

function revealLinkedEvent() {
  if (location.hash.startsWith("#evento-")) {
    archive.open = true;
  }
}

if (window.matchMedia("(min-width: 701px)").matches) {
  archive.open = false;
}
revealLinkedEvent();
window.addEventListener("hashchange", revealLinkedEvent);

const slides = Array.from(carousel.querySelectorAll(".swiper-slide"));

const swiper = new Swiper(carousel.querySelector(".swiper"), {
  effect: "coverflow",
  coverflowEffect: {
    rotate: 0,
    depth: 475,
    stretch: 8,
    slideShadows: false,
  },
  grabCursor: true,
  slidesPerView: "auto",
  loop: true,
  centeredSlides: true,
  initialSlide: slides.findIndex((slide) => slide.hasAttribute("data-featured")),
  spaceBetween: 12,
  breakpoints: {
    701: {
      spaceBetween: 16,
      coverflowEffect: { depth: 235, stretch: 5 },
    },
  },
  speed: reducedMotion.matches ? 0 : 300,
  navigation: {
    prevEl: carousel.querySelector(".carousel-prev"),
    nextEl: carousel.querySelector(".carousel-next"),
  },
  pagination: {
    el: carousel.querySelector(".swiper-pagination"),
    clickable: true,
    dynamicBullets: true,
    dynamicMainBullets: 3,
  },
  a11y: {
    containerRoleDescriptionMessage: "Carosello",
    itemRoleDescriptionMessage: "Evento",
    slideLabelMessage: "{{index}} di {{slidesLength}}",
    paginationBulletMessage: "Vai all’evento {{index}}",
    prevSlideMessage: "Evento precedente",
    nextSlideMessage: "Evento successivo",
  },
});

controls.hidden = false;

const canShare = Boolean(navigator.share || navigator.clipboard?.writeText);

function updateSlideControls() {
  const activeSlide = swiper.slides[swiper.activeIndex];
  for (const slide of swiper.slides) {
    const active = slide === activeSlide;
    const link = slide.querySelector(".slide-action");
    const share = slide.querySelector(".slide-share");
    link.tabIndex = active ? 0 : -1;
    share.hidden = !canShare;
    share.tabIndex = active ? 0 : -1;
  }
}

updateSlideControls();
swiper.on("slideChange resize", updateSlideControls);

swiper.el.addEventListener("click", async (event) => {
  const slide = event.target.closest(".swiper-slide");
  if (!slide) return;

  if (!slide.classList.contains("swiper-slide-active")) {
    event.preventDefault();
    swiper.slideToLoop(Number(slide.dataset.swiperSlideIndex));
    return;
  }

  if (event.target.closest(".slide-action")) {
    archive.open = true;
  }

  if (event.target.closest(".slide-share")) {
    const url = slide.querySelector(".slide-action").href;
    shareStatus.hidden = true;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Mistral Disco", url });
        return;
      }
      await navigator.clipboard.writeText(url);
      shareStatus.textContent = "Link copiato";
    } catch (error) {
      if (error.name === "AbortError") return;
      shareStatus.textContent = "Impossibile condividere il link";
    }
    shareStatus.hidden = false;
  }
});

carousel.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    swiper.slidePrev();
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    swiper.slideNext();
  }
});
