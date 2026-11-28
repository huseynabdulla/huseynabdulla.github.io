// Small enhancements: mobile menu, active section in the nav, tidy publication years.
(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  // Highlight the nav link for the section currently on screen
  var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  function setActive(id) {
    links.forEach(function (a) {
      var match = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", match);
      if (match) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var visible = {};
    var atBottom = function () {
      return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    };
    var update = function () {
      // At the very bottom, the last section wins even if it's short
      if (atBottom()) { setActive(sections[sections.length - 1].id); return; }
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { setActive(sections[i].id); return; }
      }
    };
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
      update();
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach(function (s) { observer.observe(s); });

    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); });
    }, { passive: true });
  }

  // In the publication list, show each year once
  var prev = null;
  document.querySelectorAll(".pub-year").forEach(function (el) {
    var y = el.textContent.trim();
    if (y === prev) el.classList.add("is-repeat");
    prev = y;
  });
})();

// Student comments carousel: rotates to the next comment every 3 seconds.
// Rotation pauses while the mouse is over it, while it has keyboard focus,
// when it's scrolled out of view, or when the visitor presses Pause.
// With "reduce motion" turned on it starts paused. Buttons, swiping and
// trackpad scrolling also move between comments.
(function () {
  "use strict";
  var carousel = document.querySelector(".carousel");
  if (!carousel) return;
  var track = carousel.querySelector(".carousel-track");
  var slides = track.querySelectorAll(".quote");
  var count = carousel.querySelector(".carousel-count");
  var playBtn = carousel.querySelector(".carousel-play");
  var total = slides.length;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var INTERVAL = 3000;

  var playing = !reduce, hovering = false, focused = false, visible = false, timer = null;

  slides.forEach(function (s, i) { s.setAttribute("aria-label", (i + 1) + " of " + total); });

  function current() {
    return Math.round(track.scrollLeft / track.clientWidth);
  }
  function go(i) {
    var from = current();
    var n = (i + total) % total;
    // Jump straight across when wrapping, instead of sliding past every comment
    var wraps = Math.abs(n - from) > 1;
    track.scrollTo({ left: n * track.clientWidth, behavior: (reduce || wraps) ? "auto" : "smooth" });
  }
  function updateCount() {
    count.textContent = (Math.min(current(), total - 1) + 1) + " of " + total;
  }
  function schedule() {
    clearInterval(timer);
    timer = null;
    if (playing && !hovering && !focused && visible && !document.hidden) {
      timer = setInterval(function () { go(current() + 1); }, INTERVAL);
    }
    // Only announce the counter when the visitor is in control
    count.setAttribute("aria-live", playing ? "off" : "polite");
    if (playBtn) {
      playBtn.classList.toggle("is-paused", !playing);
      playBtn.setAttribute("aria-label", playing ? "Pause comments" : "Play comments");
      playBtn.setAttribute("aria-pressed", String(!playing));
    }
  }

  carousel.querySelectorAll(".carousel-btn[data-dir]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      go(current() + Number(btn.getAttribute("data-dir")));
      schedule(); // restart the 3-second clock
    });
  });
  if (playBtn) {
    playBtn.addEventListener("click", function () { playing = !playing; schedule(); });
  }

  carousel.addEventListener("mouseenter", function () { hovering = true; schedule(); });
  carousel.addEventListener("mouseleave", function () { hovering = false; schedule(); });
  carousel.addEventListener("focusin", function (e) {
    focused = e.target.matches(":focus-visible"); schedule();
  });
  carousel.addEventListener("focusout", function () { focused = false; schedule(); });
  document.addEventListener("visibilitychange", schedule);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting; schedule();
    }, { threshold: 0.4 }).observe(carousel);
  } else {
    visible = true;
  }

  var pending = false;
  track.addEventListener("scroll", function () {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; updateCount(); });
  }, { passive: true });

  updateCount();
  schedule();
})();

// Respect "reduce motion": stop the traveling dots in the intro diagram.
(function () {
  var tri = document.querySelector(".tri");
  if (tri && tri.pauseAnimations && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    tri.pauseAnimations();
  }
})();

// Trophy links: replay the highlight on the award line each time one is clicked.
(function () {
  document.querySelectorAll(".award-link").forEach(function (a) {
    a.addEventListener("click", function () {
      var target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      target.classList.remove("is-flash");
      void target.offsetWidth; // restart the animation
      target.classList.add("is-flash");
    });
  });
})();

// Opening sentence types itself out while the diagram builds.
// Screen readers get the full sentence at once; with "reduce motion" on, no typing.
(function () {
  var el = document.querySelector("[data-typewriter]");
  if (!el) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var text = el.textContent.trim();
  var startDelay = 300;   // ms, starts with the first diagram circle
  var perChar = 22;       // ms per character (about 3.3 s for the sentence)

  el.setAttribute("aria-label", text);
  el.textContent = "";
  var typed = document.createElement("span");
  var caret = document.createElement("span");
  var rest = document.createElement("span");
  typed.setAttribute("aria-hidden", "true");
  rest.setAttribute("aria-hidden", "true");
  caret.setAttribute("aria-hidden", "true");
  caret.className = "tw-caret";
  rest.className = "tw-rest";
  rest.textContent = text;
  el.appendChild(typed);
  el.appendChild(caret);
  el.appendChild(rest);

  var i = 0;
  function step() {
    i += 1;
    typed.textContent = text.slice(0, i);
    rest.textContent = text.slice(i);
    if (i < text.length) {
      // Pause slightly after punctuation so it reads naturally
      var ch = text.charAt(i - 1);
      setTimeout(step, ch === "," ? perChar * 6 : perChar);
    } else {
      rest.remove();
      caret.classList.add("is-done");
      setTimeout(function () { caret.remove(); }, 3300);
    }
  }
  setTimeout(step, startDelay);
})();

// Scenes between sections: play when scrolled into view, reset once fully
// out of view so they play again next time. With "reduce motion" on, they
// simply show the finished scene.
(function () {
  var scenes = document.querySelectorAll(".scene");
  if (!scenes.length || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.intersectionRatio >= 0.5) e.target.classList.add("is-playing");
      else if (!e.isIntersecting) e.target.classList.remove("is-playing");
    });
  }, { threshold: [0, 0.5] });

  scenes.forEach(function (s) {
    s.classList.add("is-armed");
    io.observe(s);
  });
})();
