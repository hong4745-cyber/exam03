const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const closeBtn = document.querySelector('.close-btn');
const overlay = document.querySelector('.overlay');

/* =========================
   MENU OPEN
========================= */
hamburger.addEventListener('click', () => {

  mobileNav.classList.add('active');
  overlay.classList.add('active');

});

/* =========================
   MENU CLOSE
========================= */
function closeMenu() {

  mobileNav.classList.remove('active');
  overlay.classList.remove('active');

}

closeBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);

/* =========================
   MOBILE ACCORDION
========================= */
const mobileTitles = document.querySelectorAll('.mobile-title');

mobileTitles.forEach((title) => {

  title.addEventListener('click', () => {

    const parent = title.parentElement;

    parent.classList.toggle('active');

  });

});

/* =========================
   HEADER SCROLL EFFECT
========================= */
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {

  if (window.scrollY >= 100) {

    header.classList.add('active');

  } else {

    header.classList.remove('active');

  }

});

/* =========================
   GO TO TOP
========================= */
const goToTopBtn = document.querySelector('.go-to-top');

window.addEventListener('scroll', () => {

  if (window.scrollY >= 500) {

    goToTopBtn.classList.add('active');

  } else {

    goToTopBtn.classList.remove('active');

  }

});

/* =========================
   TOP MOVE
========================= */
goToTopBtn.addEventListener('click', () => {

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

});

/* =========================
   POPUP
========================= */
const popup = document.querySelector('.popup');
const popupClose = document.querySelector('.popup-close');

/* popup show */
popup.style.display = 'block';

/* popup close */
popupClose.addEventListener('click', () => {

  popup.style.display = 'none';

});