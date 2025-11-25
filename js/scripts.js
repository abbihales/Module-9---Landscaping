// Inject dynamic year in footer.
const currentYear = new Date();
document.querySelector('#year').textContent = currentYear.getFullYear();

const navElement = document.querySelector('#theNav');
const btnElement = document.querySelector('#theButton');

// Toggle hamburger menu
btnElement.addEventListener('click', () => {
    navElement.classList.toggle('open');
    btnElement.classList.toggle('open');
});

// ----- DROPDOWN (MOBILE + DESKTOP) -----
// Makes the "Projects" submenu open when clicked on ANY screen size
document.querySelectorAll(".parent > a").forEach(item => {
  item.addEventListener("click", function (e) {

    // Prevent following the link
    e.preventDefault();

    // Toggle the submenu under this item
    this.parentElement.classList.toggle("open");
  });
});

// Hero Slider - target specifically the hero-slider class
const heroSwiper = new Swiper('.hero-slider', {
  loop: true,
  effect: 'fade',
  speed: 2000,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  autoplay: {
    delay: 5000,
  },
});
