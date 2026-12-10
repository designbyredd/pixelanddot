/* ------------------------------
   SCROLL NAVIGATION
------------------------------ */

const hero = document.querySelector(".hero");
const nav = document.querySelector(".scroll-nav");

const heroObserver = new IntersectionObserver(

  ([entry]) => {

    if (!entry.isIntersecting) {
      nav.classList.add("visible");
    } else {
      nav.classList.remove("visible");
    }

  },

  {
    threshold: 0
  }

);

heroObserver.observe(hero);
