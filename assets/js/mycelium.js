(function () {
  "use strict";

  var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var elements = document.querySelectorAll(".hyfae-reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window) || reduceQuery.matches) {
    elements.forEach(function (element) {
      element.classList.add("hyfae-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("hyfae-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

  elements.forEach(function (element) {
    observer.observe(element);
  });
})();
