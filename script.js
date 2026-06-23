/* =========================================================
   Jarif Ahmed — Portfolio interactivity
   No build step required — vanilla JS, GitHub Pages safe.
   ========================================================= */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        navToggle.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Active section highlight in nav ---------- */
  var sections = document.querySelectorAll("section[id]");
  var navAnchors = document.querySelectorAll(".nav-links a");

  function setActiveLink() {
    var scrollPos = window.scrollY + 120;
    var currentId = null;

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navAnchors.forEach(function (a) {
      var target = a.getAttribute("href").replace("#", "");
      a.classList.toggle("is-active", target === currentId);
    });
  }

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  if (prefersReducedMotion) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Skill bar fill on scroll ---------- */
  var skillRows = document.querySelectorAll(".skill-row");

  if ("IntersectionObserver" in window) {
    var skillObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var fill = entry.target.querySelector(".skill-fill");
            var level = entry.target.getAttribute("data-level") || 0;
            if (fill) fill.style.width = level + "%";
            skillObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    skillRows.forEach(function (row) { skillObserver.observe(row); });
  } else {
    skillRows.forEach(function (row) {
      var fill = row.querySelector(".skill-fill");
      var level = row.getAttribute("data-level") || 0;
      if (fill) fill.style.width = level + "%";
    });
  }

  /* ---------- Hero terminal typing effect ---------- */
  var heroTerm = document.getElementById("heroTerm");
  var roles = [
    "whoami",
    "cybersecurity & network security specialist",
    "computer science student",
    "academic researcher"
  ];

  if (heroTerm && !prefersReducedMotion) {
    var roleIndex = 0;
    var charIndex = 0;
    var deleting = false;

    function typeLoop() {
      var current = "> " + roles[roleIndex];
      var displayText = deleting
        ? current.substring(0, charIndex--)
        : current.substring(0, charIndex++);

      heroTerm.innerHTML = displayText + '<span class="caret"></span>';

      var delay = deleting ? 35 : 55;

      if (!deleting && charIndex === current.length + 1) {
        delay = 1400;
        deleting = true;
      } else if (deleting && charIndex < 0) {
        deleting = false;
        charIndex = 0;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 400;
      }

      setTimeout(typeLoop, delay);
    }

    typeLoop();
  }

  /* ---------- Contact form ---------- */
  var contactForm = document.getElementById("contactForm");
  var formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = document.getElementById("cf-name").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var message = document.getElementById("cf-message").value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "// please fill in every field before sending.";
        return;
      }

      // GitHub Pages serves static files only, so there is no backend here.
      // This opens the visitor's email client with the message pre-filled.
      // To collect submissions directly on your site instead, connect this
      // form to a service like Formspree or EmailJS — see README.md.
      var subject = encodeURIComponent("Portfolio contact from " + name);
      var body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
      window.location.href = "mailto:jarif.ahmed@example.com?subject=" + subject + "&body=" + body;

      formStatus.textContent = "// opening your email client to send this message...";
      contactForm.reset();
    });
  }
})();
