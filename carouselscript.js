
/* ========================================
   DESIGNBY.REDD
   Selected work carousel
======================================== */


// PROJECT DATA

const projects = [

  {
    title: "Project One",
    description: "Brand identity | Art direction | 2024",
    image: "dbr Carousel 2027_0019s_0001_1.jpg"
  },

  {
    title: "Project Two",
    description: "Website design | Development | 2024",
    image: "dbr Carousel 2027_0018s_0000_2.jpg"
  },

  {
    title: "Project Three",
    description: "Branding | Design for print | 2024",
    image: "dbr Carousel 2027_0017s_0000_3.jpg"
  },

  {
    title: "Project Four",
    description: "Digital design | UX & UI | 2024",
    image: "dbr Carousel 2027_0016s_0000_4.jpg"
  },

  {
    title: "Vienna Insurance Group",
    description: "Corporate Platform | UX & UI Design, Senior Art Direction | for Kraftwerk | 2023 – today",
    image: "dbr Carousel 2027_0015s_0000_5.jpg"
  },

  {
    title: "Project Six",
    description: "Brand identity | Website design | 2023",
    image: "dbr Carousel 2027_0014s_0000_6.jpg"
  },

  {
    title: "Project Seven",
    description: "Creative direction | Digital design | 2023",
    image: "images/project-07.webp"
  },

  {
    title: "Project Eight",
    description: "Branding | Art direction | 2023",
    image: "images/project-08.webp"
  },

  {
    title: "Project Nine",
    description: "Website design | Development | 2023",
    image: "images/project-09.webp"
  },

  {
    title: "Project Ten",
    description: "Campaign | Design for print | 2023",
    image: "images/project-10.webp"
  },

  {
    title: "Project Eleven",
    description: "Brand identity | 2022",
    image: "images/project-11.webp"
  },

  {
    title: "Project Twelve",
    description: "Digital design | UX & UI | 2022",
    image: "images/project-12.webp"
  },

  {
    title: "Project Thirteen",
    description: "Art direction | 2022",
    image: "images/project-13.webp"
  },

  {
    title: "Project Fourteen",
    description: "Branding | Website design | 2022",
    image: "images/project-14.webp"
  },

  {
    title: "Project Fifteen",
    description: "Design for print | 2022",
    image: "images/project-15.webp"
  },

  {
    title: "Project Sixteen",
    description: "Digital experience | 2021",
    image: "images/project-16.webp"
  },

  {
    title: "Project Seventeen",
    description: "Brand identity | 2021",
    image: "images/project-17.webp"
  },

  {
    title: "Project Eighteen",
    description: "Website design | 2021",
    image: "images/project-18.webp"
  },

  {
    title: "Project Nineteen",
    description: "Art direction | 2021",
    image: "images/project-19.webp"
  },

  {
    title: "Project Twenty",
    description: "Branding | Design for print | 2021",
    image: "images/project-20.webp"
  }

];


// HTML ELEMENTS

const elements = {

  track: document.getElementById("projectTrack"),

  window: document.getElementById("projectWindow"),

  current: document.getElementById("currentNumber"),

  total: document.getElementById("totalNumber"),

  title: document.getElementById("projectTitle"),

  description: document.getElementById("projectDescription"),

  previous: document.getElementById("previous"),

  next: document.getElementById("next")

};


// STOP IF CAROUSEL IS NOT PRESENT

if (Object.values(elements).every(Boolean)) {

  let currentIndex = 4;

  let pointerStartX = 0;
  let pointerDeltaX = 0;

  let isDragging = false;
  let dragMoved = false;


  // FORMAT NUMBERS

  const formatNumber = number =>
    String(number).padStart(2, "0");


  // BUILD CAROUSEL SLIDES

  function buildSlides() {

    const fragment = document.createDocumentFragment();

    projects.forEach((project, index) => {

      const slide = document.createElement("article");

      slide.className = "project-slide";

      slide.setAttribute(
        "aria-label",
        `Project ${index + 1} of ${projects.length}`
      );


      const visual = document.createElement("div");

      visual.className = "project-visual";


      const image = document.createElement("img");

      image.src = project.image;

      image.alt = `${project.title} project presentation`;

      image.draggable = false;

      image.loading = index === currentIndex ? "eager" : "lazy";


      image.addEventListener("error", () => {

        image.remove();

        visual.classList.add("image-missing");

      }, { once: true });


      visual.appendChild(image);

      slide.appendChild(visual);

      fragment.appendChild(slide);

    });


    elements.track.appendChild(fragment);

    elements.total.textContent = formatNumber(projects.length);

  }


  // UPDATE CAROUSEL

  function updateCarousel(animate = true) {

    const slideWidth =
      elements.window.getBoundingClientRect().width;


    elements.track.style.transition = animate
      ? "transform 650ms cubic-bezier(.22,.7,.2,1)"
      : "none";


    elements.track.style.transform =
      `translate3d(${-currentIndex * slideWidth}px, 0, 0)`;


    const project = projects[currentIndex];


    elements.current.textContent =
      formatNumber(currentIndex + 1);

    elements.title.textContent =
      project.title;

    elements.description.textContent =
      project.description;


    elements.previous.disabled =
      currentIndex === 0;

    elements.next.disabled =
      currentIndex === projects.length - 1;

  }


  // GO TO PROJECT

  function goTo(index) {

    currentIndex = Math.max(
      0,
      Math.min(index, projects.length - 1)
    );

    updateCarousel();

  }


  // FINISH DRAGGING

  function finishDrag() {

    if (!isDragging) return;

    isDragging = false;

    elements.window.classList.remove("is-dragging");


    const threshold = Math.max(
      45,
      elements.window.clientWidth * 0.12
    );


    if (pointerDeltaX < -threshold) {

      currentIndex = Math.min(
        currentIndex + 1,
        projects.length - 1
      );

    }


    if (pointerDeltaX > threshold) {

      currentIndex = Math.max(
        currentIndex - 1,
        0
      );

    }


    updateCarousel();

    pointerDeltaX = 0;

  }


  // NAVIGATION BUTTONS

  elements.previous.addEventListener("click", () => {

    goTo(currentIndex - 1);

  });


  elements.next.addEventListener("click", () => {

    goTo(currentIndex + 1);

  });


  // POINTER DOWN

  elements.window.addEventListener("pointerdown", event => {

    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    isDragging = true;

    dragMoved = false;

    pointerStartX = event.clientX;

    pointerDeltaX = 0;

    elements.window.classList.add("is-dragging");

    elements.track.style.transition = "none";

    elements.window.setPointerCapture(event.pointerId);

  });


  // POINTER MOVE

  elements.window.addEventListener("pointermove", event => {

    if (!isDragging) return;


    pointerDeltaX = event.clientX - pointerStartX;


    if (Math.abs(pointerDeltaX) > 5) {

      dragMoved = true;

    }


    const width =
      elements.window.getBoundingClientRect().width;


    const offset =
      (-currentIndex * width) + pointerDeltaX;


    elements.track.style.transform =
      `translate3d(${offset}px, 0, 0)`;

  });


  // POINTER UP / CANCEL

  elements.window.addEventListener(
    "pointerup",
    finishDrag
  );

  elements.window.addEventListener(
    "pointercancel",
    finishDrag
  );

  elements.window.addEventListener(
    "lostpointercapture",
    finishDrag
  );


  // PREVENT CLICK AFTER DRAG

  elements.window.addEventListener("click", event => {

    if (!dragMoved) return;

    event.preventDefault();

    event.stopPropagation();

    dragMoved = false;

  }, true);


  // KEYBOARD NAVIGATION

  document.addEventListener("keydown", event => {

    if (
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    ) {
      return;
    }


    const target = event.target;


    if (
      target instanceof HTMLElement &&
      /INPUT|TEXTAREA|SELECT|BUTTON|A/.test(target.tagName)
    ) {
      return;
    }


    if (event.key === "ArrowLeft") {

      goTo(currentIndex - 1);

    }


    if (event.key === "ArrowRight") {

      goTo(currentIndex + 1);

    }

  });


  // RESPONSIVE RESIZING

  window.addEventListener("resize", () => {

    updateCarousel(false);

  });


  // INITIALISE

  buildSlides();

  updateCarousel(false);

}
