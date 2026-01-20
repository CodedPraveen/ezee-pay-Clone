// (function () {
//   const carousel = document.getElementById("carousel");
//   const track = document.getElementById("track");
//   const prevBtn = document.getElementById("prev");
//   const nextBtn = document.getElementById("next");
//   const dotsWrap = document.getElementById("dots");

//   const originalSlides = Array.from(track.children);
//   const countReal = originalSlides.length;

//   const firstClone = originalSlides[0].cloneNode(true);
//   const lastClone = originalSlides[countReal - 1].cloneNode(true);

//   track.insertBefore(lastClone, track.firstChild);
//   track.appendChild(firstClone);

//   const slides = Array.from(track.children);
//   let index = 1;

//   track.style.transform = `translateX(${-index * 100}%)`;

//   for (let i = 0; i < countReal; i++) {
//     const d = document.createElement("div");
//     d.className = "dot" + (i === 0 ? " active" : "");
//     d.dataset.slide = i;
//     dotsWrap.appendChild(d);
//   }

//   const dots = Array.from(dotsWrap.children);

//   let isMoving = false;

//   function update() {
//     track.style.transition = "transform 450ms cubic-bezier(.22,.9,.12,1)";
//     track.style.transform = `translateX(${-index * 100}%)`;
//     updateDots();
//   }

//   function updateDots() {
//     let dotIndex = index - 1;
//     if (dotIndex < 0) dotIndex = countReal - 1;
//     if (dotIndex >= countReal) dotIndex = 0;

//     dots.forEach((d, i) => d.classList.toggle("active", i === dotIndex));
//   }

//   function goNext() {
//     if (!isMoving) {
//       isMoving = true;
//       index++;
//       update();
//     }
//   }
//   function goPrev() {
//     if (!isMoving) {
//       isMoving = true;
//       index--;
//       update();
//     }
//   }

//   nextBtn.onclick = goNext;
//   prevBtn.onclick = goPrev;

//   dots.forEach((d) => {
//     d.onclick = () => {
//       if (isMoving) return;
//       index = Number(d.dataset.slide) + 1;
//       update();
//     };
//   });

//   track.addEventListener("transitionend", () => {
//     if (slides[index] === firstClone) {
//       track.style.transition = "none";
//       index = 1;
//       track.style.transform = `translateX(${-index * 100}%)`;
//     }
//     if (slides[index] === lastClone) {
//       track.style.transition = "none";
//       index = countReal;
//       track.style.transform = `translateX(${-index * 100}%)`;
//     }
//     isMoving = false;
//   });

//   setInterval(goNext, 4500);
// })();



// const counters = document.querySelectorAll(".counter");
// let animated = false; // flag to ensure animation runs only once

// // Animate all counters simultaneously so they start and finish together.
// function animateAllCounters(duration = 1500) {
//   if (!counters || counters.length === 0) return;
//   if (animated) return; // prevent re-animation
//   animated = true;

//   const targets = Array.from(counters).map(
//     (el) => Number(el.getAttribute("data-target")) || 0,
//   );
//   // default per-counter start values (index order)
//   const defaultStarts = [0, 100, 1000, 200000];
//   const starts = Array.from(counters).map((el, i) => {
//     const ds = el.getAttribute("data-start");
//     if (ds !== null) return Number(ds);
//     return defaultStarts[i] !== undefined
//       ? defaultStarts[i]
//       : targets[i] >= 2
//         ? 2
//         : 0;
//   });

//   // set initial visible values
//   counters.forEach((el, i) => (el.innerText = starts[i].toLocaleString()));
//   const start = performance.now();

//   function step(now) {
//     const elapsed = now - start;
//     const progress = Math.min(elapsed / duration, 1);

//     counters.forEach((el, i) => {
//       const s = starts[i];
//       const value = Math.floor(s + (targets[i] - s) * progress);
//       el.innerText = value.toLocaleString();
//     });

//     if (progress < 1) {
//       requestAnimationFrame(step);
//     } else {
//       // ensure final exact targets
//       counters.forEach((el, i) => (el.innerText = targets[i].toLocaleString()));
//     }
//   }

//   requestAnimationFrame(step);
// }

// // Use Intersection Observer to trigger animation when counter section scrolls into view
// function setupScrollTrigger() {
//   const counterCot = document.querySelector(".counter-cot");
//   if (!counterCot) return;

//   const observer = new IntersectionObserver(
//     (entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           animateAllCounters();
//           observer.unobserve(counterCot); // stop observing after animation triggers
//         }
//       });
//     },
//     { threshold: 0.8 }, // trigger when 30% of the element is visible
//   );

//   observer.observe(counterCot);
// }

// if (document.readyState === "loading") {
//   document.addEventListener("DOMContentLoaded", setupScrollTrigger);
// } else {
//   setupScrollTrigger();
// }
