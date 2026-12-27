/* GYM CONNECT — Carrossel de depoimentos */
(function () {
  "use strict";

  function initTestimonials() {
    var section = document.getElementById("proof");
    if (!section || section.getAttribute("data-carousel-initialized") === "true") return;

    var track = section.querySelector(".testimonials-track");
    var previous = section.querySelector("[data-testimonial-prev]");
    var next = section.querySelector("[data-testimonial-next]");
    var dots = section.querySelector(".testimonials-dots");
    var play = section.querySelector("[data-testimonial-play]");

    if (!track || !previous || !next || !dots) {
      console.warn("[GYM CONNECT] Estrutura do carrossel de depoimentos incompleta.");
      return;
    }

    var cards = Array.prototype.slice.call(track.querySelectorAll(".testimonial-card"));
    if (!cards.length) return;

    var motion = typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : { matches: false };
    var positions = [];
    var current = 0;
    var autoplay = false;
    var visible = false;
    var hovered = false;
    var focused = false;
    var touching = false;
    var timer = null;
    var scrollTimer = null;
    var resizeTimer = null;
    var delay = 6000;

    function updateDots() {
      for (var i = 0; i < dots.children.length; i++) {
        if (i === current) dots.children[i].setAttribute("aria-current", "true");
        else dots.children[i].removeAttribute("aria-current");
      }
    }

    function nearestPosition() {
      var closest = 0;
      for (var i = 1; i < positions.length; i++) {
        if (Math.abs(positions[i] - track.scrollLeft) < Math.abs(positions[closest] - track.scrollLeft)) closest = i;
      }
      return closest;
    }

    function goTo(index) {
      if (positions.length < 2) return;
      current = (index + positions.length) % positions.length;
      var left = positions[current];
      updateDots();

      // Compatível também com navegadores sem suporte à rolagem suave.
      if (typeof track.scrollTo === "function") {
        try {
          track.scrollTo({ left: left, behavior: motion.matches ? "auto" : "smooth" });
        } catch (error) {
          track.scrollLeft = left;
        }
      } else {
        track.scrollLeft = left;
      }
    }

    function restartTimer() {
      if (timer !== null) window.clearInterval(timer);
      timer = null;
      if (autoplay && !motion.matches && !hovered && !focused && !touching &&
          !document.hidden && visible && positions.length > 1) {
        timer = window.setInterval(function () {
          goTo(current + 1);
        }, delay);
      }
    }

    function updatePlay() {
      if (!play) return;
      play.textContent = autoplay ? "Pausar" : "Reproduzir";
      play.setAttribute("aria-label", autoplay
        ? "Pausar rotação automática"
        : "Reproduzir rotação automática");
      play.hidden = motion.matches || positions.length < 2;
    }

    function createDot(index) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "testimonial-dot";
      dot.setAttribute("aria-label", "Ir para posição " + (index + 1));
      dot.addEventListener("click", function () {
        goTo(index);
        restartTimer();
      });
      dots.appendChild(dot);
    }

    function measure() {
      if (track.clientWidth <= 0) return;

      var max = Math.max(0, track.scrollWidth - track.clientWidth);
      var first = cards[0].getBoundingClientRect().left;
      var updated = [];

      for (var i = 0; i < cards.length; i++) {
        var position = Math.min(max, Math.max(0, Math.round(cards[i].getBoundingClientRect().left - first)));
        if (!updated.length || Math.abs(position - updated[updated.length - 1]) > 1) {
          updated.push(position);
        }
      }

      var changed = updated.length !== positions.length;
      for (var j = 0; !changed && j < updated.length; j++) {
        changed = Math.abs(updated[j] - positions[j]) > 1;
      }
      positions = updated;
      current = nearestPosition();

      if (changed || dots.children.length !== positions.length) {
        while (dots.firstChild) dots.removeChild(dots.firstChild);
        for (var k = 0; k < positions.length; k++) createDot(k);
      }

      previous.disabled = positions.length < 2;
      next.disabled = positions.length < 2;
      updateDots();
      updatePlay();
      restartTimer();
    }

    function queueMeasure() {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measure, 80);
    }

    previous.addEventListener("click", function () {
      goTo(current - 1);
      restartTimer();
    });

    next.addEventListener("click", function () {
      goTo(current + 1);
      restartTimer();
    });

    if (play) {
      play.addEventListener("click", function () {
        if (motion.matches) return;
        autoplay = !autoplay;
        updatePlay();
        restartTimer();
      });
    }

    track.addEventListener("scroll", function () {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(function () {
        current = nearestPosition();
        updateDots();
      }, 160);
    }, { passive: true });

    track.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(current + (event.key === "ArrowRight" ? 1 : -1));
        restartTimer();
      }
    });

    // Pausa sobre os cards, mas não ao posicionar o mouse nas setas.
    track.addEventListener("mouseenter", function () {
      hovered = true;
      restartTimer();
    });
    track.addEventListener("mouseleave", function () {
      hovered = false;
      restartTimer();
    });
    section.addEventListener("focusin", function () {
      focused = true;
      restartTimer();
    });
    section.addEventListener("focusout", function (event) {
      focused = section.contains(event.relatedTarget);
      restartTimer();
    });
    track.addEventListener("touchstart", function () {
      touching = true;
      restartTimer();
    }, { passive: true });
    function finishTouch() {
      touching = false;
      restartTimer();
    }
    track.addEventListener("touchend", finishTouch, { passive: true });
    track.addEventListener("touchcancel", finishTouch, { passive: true });
    document.addEventListener("visibilitychange", restartTimer);

    function motionChanged() {
      if (motion.matches) autoplay = false;
      updatePlay();
      restartTimer();
    }
    if (typeof motion.addEventListener === "function") motion.addEventListener("change", motionChanged);
    else if (typeof motion.addListener === "function") motion.addListener(motionChanged);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        restartTimer();
      }).observe(section);
    } else {
      visible = true;
    }
    window.addEventListener("resize", queueMeasure);
    window.addEventListener("load", queueMeasure);
    if (typeof window.ResizeObserver === "function") {
      new window.ResizeObserver(queueMeasure).observe(track);
    }

    section.setAttribute("data-carousel-initialized", "true");
    section.classList.add("testimonials-ready");
    measure();

  }

  // Funciona tanto no <head> quanto no final do <body>.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTestimonials);
  } else {
    initTestimonials();
  }
})();
