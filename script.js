/* ===========================================================================
   TurboX RC Racing Car — Landing Page JavaScript
   Vanilla JS only. No frameworks, no dependencies.
   =========================================================================== */
(function () {
  "use strict";

  /* -------------------------------------------------------------------------
     CONFIG — edit these two values for your own campaign
     ------------------------------------------------------------------------- */
  // TODO: Replace with your real Google Form link before publishing.
  var GOOGLE_FORM_URL = "https://forms.gle/YOUR_FORM_LINK";

  // How many hours the countdown timer runs before it resets (creates a
  // recurring "limited time" countdown without needing a backend).
  var COUNTDOWN_HOURS = 6;

  /* -------------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -------------------------------------------------------------------------
     Mobile nav toggle
     ------------------------------------------------------------------------- */
  var nav = document.getElementById("site-nav");
  var burger = document.getElementById("navBurger");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(isOpen));
      burger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    // Close mobile menu after tapping a link
    document.querySelectorAll(".nav__mobile a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* -------------------------------------------------------------------------
     Buy Now — fire GA4 event, then redirect to the Google Form
     ------------------------------------------------------------------------- */
  var buyButtons = document.querySelectorAll(".buy-now-btn");
  buyButtons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var location = btn.getAttribute("data-location") || "unknown";

      // GA4 event: buy_now_clicked
      if (typeof gtag === "function") {
        gtag("event", "buy_now_clicked", {
          event_category: "Button",
          event_label: "TurboX RC Car",
          click_location: location
        });
      } else {
        console.warn("gtag not loaded — buy_now_clicked event not sent. Check your GA4 setup.");
      }

      // Microsoft Clarity custom event (optional, safe no-op if Clarity isn't loaded yet)
      if (typeof clarity === "function") {
        clarity("event", "buy_now_clicked");
      }

      // Small delay so the analytics request has a chance to leave the page
      // before the browser navigates away.
      setTimeout(function () {
        window.location.href = GOOGLE_FORM_URL;
      }, 150);
    });
  });

  /* -------------------------------------------------------------------------
     Scroll reveal animation (IntersectionObserver)
     ------------------------------------------------------------------------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    // Fallback: no IntersectionObserver support — just show everything
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* -------------------------------------------------------------------------
     Dashboard counter animation (speed / range / battery readout)
     ------------------------------------------------------------------------- */
  var counters = document.querySelectorAll("[data-counter]");
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-counter"), 10) || 0;
    var duration = 1200;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      el.textContent = Math.round(eased * target);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    window.requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window && counters.length) {
    var counterObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach(function (el) { counterObserver.observe(el); });
  } else {
    counters.forEach(function (el) {
      el.textContent = el.getAttribute("data-counter");
    });
  }

  /* -------------------------------------------------------------------------
     Countdown timer — resets every COUNTDOWN_HOURS so the offer always
     appears active for demand-testing purposes.
     ------------------------------------------------------------------------- */
  var countdownEl = document.getElementById("countdownTime");
  if (countdownEl) {
    var STORAGE_KEY = "turbox_countdown_end";
    var durationMs = COUNTDOWN_HOURS * 60 * 60 * 1000;
    var endTime = parseInt(sessionStorage.getItem(STORAGE_KEY), 10);

    if (!endTime || endTime < Date.now()) {
      endTime = Date.now() + durationMs;
      sessionStorage.setItem(STORAGE_KEY, String(endTime));
    }

    function pad(n) { return String(n).padStart(2, "0"); }

    function tick() {
      var remaining = endTime - Date.now();
      if (remaining <= 0) {
        endTime = Date.now() + durationMs;
        sessionStorage.setItem(STORAGE_KEY, String(endTime));
        remaining = durationMs;
      }
      var hours = Math.floor(remaining / (1000 * 60 * 60));
      var minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
      var seconds = Math.floor((remaining % (1000 * 60)) / 1000);
      countdownEl.textContent = pad(hours) + ":" + pad(minutes) + ":" + pad(seconds);
    }

    tick();
    setInterval(tick, 1000);
  }

  /* -------------------------------------------------------------------------
     Gallery lightbox
     ------------------------------------------------------------------------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxClose = document.getElementById("lightboxClose");
  var galleryItems = document.querySelectorAll(".gallery__item");
  var lastFocusedEl = null;

  function openLightbox(src, alt) {
    lastFocusedEl = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.hidden = false;
    lightboxClose.focus();
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  galleryItems.forEach(function (item) {
    item.addEventListener("click", function () {
      var full = item.getAttribute("data-full");
      var img = item.querySelector("img");
      openLightbox(full, img ? img.alt : "");
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
  });

  /* -------------------------------------------------------------------------
     FAQ accordion
     ------------------------------------------------------------------------- */
  var accordionItems = document.querySelectorAll(".accordion__item");
  accordionItems.forEach(function (item) {
    var trigger = item.querySelector(".accordion__trigger");
    if (!trigger) return;
    trigger.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");

      // Close all other items (single-open accordion)
      accordionItems.forEach(function (other) {
        other.classList.remove("is-open");
        var otherTrigger = other.querySelector(".accordion__trigger");
        if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

})();
