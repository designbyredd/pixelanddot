/* ------------------------------
   SCROLL NAVIGATION
------------------------------ */

const intro = document.querySelector(".intro");
const nav = document.querySelector(".scroll-nav");

if (intro && nav) {

  const introObserver = new IntersectionObserver(
    ([entry]) => {
      nav.classList.toggle("visible", !entry.isIntersecting);
    },
    {
      threshold: 0
    }
  );

  introObserver.observe(intro);

}
