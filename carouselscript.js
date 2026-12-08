
/*
  DESIGNBY.REDD — WORK CAROUSEL

  PROJECT SETUP
  -------------
  Put your project mockup images in the /images folder.

  Update each project below:
  - title
  - description
  - image
  - url

  The carousel starts on project 05,
  matching the RNDM reference screenshot.
*/


// ========================================
// PROJECT DATA
// ========================================

const projects = [

  {
    title: "Project One",
    description: "Brand identity | Art direction | 2024",
    image: "images/project-01.webp",
    url: "#"
  },

  {
    title: "Project Two",
    description: "Website design | Development | 2024",
    image: "images/project-02.webp",
    url: "#"
  },

  {
    title: "Project Three",
    description: "Branding | Design for print | 2024",
    image: "images/project-03.webp",
    url: "#"
  },

  {
    title: "Project Four",
    description: "Digital design | UX & UI | 2024",
    image: "images/project-04.webp",
    url: "#"
  },

  {
    title: "Vienna Insurance Group",
    description: "Corporate Platform | UX & UI Design, Senior Art Direction | for Kraftwerk | 2023 – today",
    image: "images/project-05.webp",
    url: "#"
  },

  {
    title: "Project Six",
    description: "Brand identity | Website design | 2023",
    image: "images/project-06.webp",
    url: "#"
  },

  {
    title: "Project Seven",
    description: "Creative direction | Digital design | 2023",
    image: "images/project-07.webp",
    url: "#"
  },

  {
    title: "Project Eight",
    description: "Branding | Art direction | 2023",
    image: "images/project-08.webp",
    url: "#"
  },

  {
    title: "Project Nine",
    description: "Website design | Development | 2023",
    image: "images/project-09.webp",
    url: "#"
  },

  {
    title: "Project Ten",
    description: "Campaign | Design for print | 2023",
    image: "images/project-10.webp",
    url: "#"
  },

  {
    title: "Project Eleven",
    description: "Brand identity | 2022",
    image: "images/project-11.webp",
    url: "#"
  },

  {
    title: "Project Twelve",
    description: "Digital design | UX & UI | 2022",
    image: "images/project-12.webp",
    url: "#"
  },

  {
    title: "Project Thirteen",
    description: "Art direction | 2022",
    image: "images/project-13.webp",
    url: "#"
  },

  {
    title: "Project Fourteen",
    description: "Branding | Website design | 2022",
    image: "images/project-14.webp",
    url: "#"
  },

  {
    title: "Project Fifteen",
    description: "Design for print | 2022",
    image: "images/project-15.webp",
    url: "#"
  },

  {
    title: "Project Sixteen",
    description: "Digital experience | 2021",
    image: "images/project-16.webp",
    url: "#"
  },

  {
    title: "Project Seventeen",
    description: "Brand identity | 2021",
    image: "images/project-17.webp",
    url: "#"
  },

  {
    title: "Project Eighteen",
    description: "Website design | 2021",
    image: "images/project-18.webp",
    url: "#"
  },

  {
    title: "Project Nineteen",
    description: "Art direction | 2021",
    image: "images/project-19.webp",
    url: "#"
  },

  {
    title: "Project Twenty",
    description: "Branding | Design for print | 2021",
    image: "images/project-20.webp",
    url: "#"
  }

];


// ========================================
// ELEMENTS
// ========================================

const track = document.getElementById("projectTrack");

const windowEl = document.getElementById("projectWindow");

const currentNumber = document.getElementById("currentNumber");

const totalNumber = document.getElementById("totalNumber");

const titleEl = document.getElementById("projectTitle");

const descriptionEl = document.getElementById("projectDescription");

const caseLink = document.getElementById("caseLink");

const previousButton = document.getElementById("previous");

const nextButton = document.getElementById("next");


// ========================================
// CAROUSEL STATE
// ========================================

let currentIndex = 4;

let pointerStartX = 0;

let pointerDeltaX = 0;

let isDragging = false;

let dragMoved = false;


// ========================================
// NUMBER FORMATTING
// ========================================

const formatNumber = number => {

  return String(number).padStart(2, "0");

};


// ========================================
// BUILD PROJECT SLIDES
// ========================================

function buildSlides() {

  projects.forEach((project, index) => {

    const slide = document.createElement("article");

    slide.className = "project-slide";

    slide.setAttribute(
      "aria-label",
      `${index + 1} of ${projects.length}`
    );


    const visual = document.createElement("div");

    visual.className = "project-visual";


    const img = document.createElement("img");

    img.src = project.image;

    img.alt = `${project.title} project presentation`;

    img.draggable = false;


    img.addEventListener("error", () => {

      img.remove();

      visual.classList.add("image-missing");

    }, { once: true });


    visual.appendChild(img);

    slide.appendChild(visual);

    track.appendChild(slide);

  });


  totalNumber.textContent = formatNumber(projects.length);

}


// ========================================
// UPDATE CAROUSEL
// ========================================

function updateCarousel(animate = true) {

  track.style.transition = animate
    ? "transform 650ms cubic-bezier(.22,.7,.2,1)"
    : "none";


  const slideWidth = windowEl.getBoundingClientRect().width;

  track.style.transform =
    `translate3d(${-currentIndex * slideWidth}px, 0, 0)`;


  const project = projects[currentIndex];


  // Update counter

  currentNumber.textContent =
    formatNumber(currentIndex + 1);


  // Update project information

  titleEl.textContent = project.title;

  descriptionEl.textContent = project.description;


  // Update case link

  caseLink.href = project.url;

  caseLink.setAttribute(
    "aria-label",
    `View case: ${project.title}`
  );


  // Disable arrows at carousel boundaries

  previousButton.disabled = currentIndex === 0;

  nextButton.disabled = currentIndex === projects.length - 1;


  previousButton.style.opacity =
    previousButton.disabled ? ".35" : "1";

  nextButton.style.opacity =
    nextButton.disabled ? ".35" : "1";

}


// ========================================
// NAVIGATION
// ========================================

function goTo(index) {

  currentIndex = Math.max(
    0,
    Math.min(index, projects.length - 1)
  );

  updateCarousel();

}


previousButton.addEventListener("click", () => {

  goTo(currentIndex - 1);

});


nextButton.addEventListener("click", () => {

  goTo(currentIndex + 1);

});


// ========================================
// DRAG & SWIPE
// ========================================

windowEl.addEventListener("pointerdown", event => {

  if (event.pointerType === "mouse" && event.button !== 0) {
    return;
  }

  isDragging = true;

  dragMoved = false;

  pointerStartX = event.clientX;

  pointerDeltaX = 0;

  windowEl.classList.add("is-dragging");

  track.style.transition = "none";

  windowEl.setPointerCapture(event.pointerId);

});


windowEl.addEventListener("pointermove", event => {

  if (!isDragging) return;


  pointerDeltaX = event.clientX - pointerStartX;


  if (Math.abs(pointerDeltaX) > 5) {

    dragMoved = true;

  }


  const width = windowEl.getBoundingClientRect().width;

  const offset =
    (-currentIndex * width) + pointerDeltaX;


  track.style.transform =
    `translate3d(${offset}px, 0, 0)`;

});


// ========================================
// FINISH DRAG
// ========================================

function finishDrag() {

  if (!isDragging) return;

  isDragging = false;

  windowEl.classList.remove("is-dragging");


  const threshold = Math.max(
    45,
    windowEl.clientWidth * 0.12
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


windowEl.addEventListener("pointerup", finishDrag);

windowEl.addEventListener("pointercancel", finishDrag);

windowEl.addEventListener("lostpointercapture", finishDrag);


// ========================================
// PREVENT ACCIDENTAL CLICKS AFTER DRAGGING
// ========================================

windowEl.addEventListener("click", event => {

  if (dragMoved) {

    event.preventDefault();

    event.stopPropagation();

    dragMoved = false;

  }

}, true);


// ========================================
// KEYBOARD NAVIGATION
// ========================================

document.addEventListener("keydown", event => {

  if (event.key === "ArrowLeft") {

    goTo(currentIndex - 1);

  }

  if (event.key === "ArrowRight") {

    goTo(currentIndex + 1);

  }

});


// ========================================
// RESPONSIVE RESIZING
// ========================================

window.addEventListener("resize", () => {

  updateCarousel(false);

});


// ========================================
// INITIALISE
// ========================================

buildSlides();

updateCarousel(false);

