/* Screenshot gallery autoplay — shared by app landings (apps/*) and case studies.
   Auto-advances horizontal screenshot galleries; pauses on hover/touch/focus/wheel,
   resumes after idle, only runs while visible, respects prefers-reduced-motion. */
(function () {
  "use strict";
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var SELECTORS = ".gallery, .gal, .strip, .flash-row, .cs-mockup-grid, [data-gallery-autoplay]";
  var STEP_MS = 2800, RESUME_MS = 6000;

  function imgs(el) { return el.querySelectorAll("img").length; }

  function prepare(el) {
    var cs = getComputedStyle(el);
    var scrollable = el.scrollWidth > el.clientWidth + 8 &&
      (cs.overflowX === "auto" || cs.overflowX === "scroll");
    if (!scrollable && cs.display === "grid") {
      /* Turn a static screenshot grid into a swipeable/auto-playing row. */
      el.style.display = "flex";
      el.style.overflowX = "auto";
      el.style.scrollSnapType = "x mandatory";
      el.style.webkitOverflowScrolling = "touch";
      el.style.paddingBottom = "14px";
      Array.prototype.forEach.call(el.children, function (child) {
        child.style.flex = "0 0 min(230px, 70vw)";
        child.style.scrollSnapAlign = "start";
      });
      scrollable = el.scrollWidth > el.clientWidth + 8;
    }
    return scrollable;
  }

  function init(el) {
    if (!prepare(el)) return;
    var rtl = getComputedStyle(el).direction === "rtl";
    var timer = null, resumeTimer = null, inView = false, paused = false;

    function step() {
      var child = el.children[0];
      var w = child ? child.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
      var max = el.scrollWidth - el.clientWidth;
      var pos = Math.abs(el.scrollLeft);
      if (pos >= max - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: rtl ? -w : w, behavior: "smooth" });
      }
    }
    function start() {
      if (timer || paused || !inView || document.hidden) return;
      timer = setInterval(step, STEP_MS);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function pause() {
      paused = true; stop();
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(function () { paused = false; start(); }, RESUME_MS);
    }
    ["pointerenter", "touchstart", "wheel", "focusin"].forEach(function (ev) {
      el.addEventListener(ev, pause, { passive: true });
    });
    el.addEventListener("pointerleave", function () {
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(function () { paused = false; start(); }, 1200);
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) start(); else stop();
      }, { threshold: 0.25 }).observe(el);
    } else { inView = true; start(); }
    el.setAttribute("data-autoplay", "on");
  }


  /* Vertical flow galleries (e.g. Shurrly Client/Advisor steps): cycle a
     highlight through the steps instead of scrolling the page. */
  function initSteps(el) {
    var steps = Array.prototype.slice.call(el.querySelectorAll(".step"))
      .filter(function (st) { return st.querySelector("img"); });
    if (steps.length < 2) return;
    var style = document.createElement("style");
    style.textContent = ".step.autoplay-active img{outline:3px solid rgba(239,68,68,.85);" +
      "outline-offset:3px;transition:outline-color .4s}" +
      ".step img{transition:outline-color .4s}";
    document.head.appendChild(style);
    var i = -1, timer = null, inView = false, paused = false, resumeTimer = null;
    function tick() {
      steps.forEach(function (st) { st.classList.remove("autoplay-active"); });
      i = (i + 1) % steps.length;
      steps[i].classList.add("autoplay-active");
    }
    function start() { if (!timer && inView && !paused && !document.hidden) { tick(); timer = setInterval(tick, STEP_MS); } }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function pause() { paused = true; stop();
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(function () { paused = false; start(); }, RESUME_MS); }
    ["pointerenter", "touchstart", "focusin"].forEach(function (ev) {
      el.addEventListener(ev, pause, { passive: true });
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        inView = e[0].isIntersecting; if (inView) start(); else stop();
      }, { threshold: 0.2 }).observe(el);
    } else { inView = true; start(); }
    el.setAttribute("data-autoplay", "on");
  }

  function run() {
    var found = Array.prototype.slice.call(document.querySelectorAll(SELECTORS))
      .filter(function (el) { return imgs(el) >= 3; });
    /* Drop containers nested inside another candidate. */
    found = found.filter(function (el) {
      return !found.some(function (other) { return other !== el && other.contains(el); });
    });
    found.forEach(init);
    document.querySelectorAll(".steps").forEach(initSteps);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else { run(); }
})();
