// Albert Venture Design — front-end interactions
(function () {
  "use strict";

  // Mobile nav toggle
  var toggle = document.getElementById("navToggle");
  var navEl = document.querySelector(".site-nav");
  if (toggle && navEl) {
    toggle.addEventListener("click", function () {
      var open = navEl.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Close mobile nav on link click
  if (navEl) {
    navEl.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        navEl.classList.remove("open");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (panel) panel.hidden = expanded;
    });
  });

  // Reveal on scroll
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("in");
    });
  }

  // Revenue Leak Calculator
  var calc = document.getElementById("leakCalc");
  if (calc) {
    var fmt = function (n) { return Math.round(n).toLocaleString("en-US"); };
    var compute = function () {
      var calls = parseFloat(calc.querySelector("#lc-calls").value) || 0;
      var miss = parseFloat(calc.querySelector("#lc-miss").value) || 0;
      var conv = parseFloat(calc.querySelector("#lc-conv").value) || 0;
      var val = parseFloat(calc.querySelector("#lc-value").value) || 0;
      var missed = calls * (miss / 100);
      var lost = missed * (conv / 100);
      var rev = lost * val;
      var missedEl = document.getElementById("lc-missed");
      var lostEl = document.getElementById("lc-lost");
      var revEl = document.getElementById("lc-revenue");
      if (missedEl) missedEl.textContent = fmt(missed);
      if (lostEl) lostEl.textContent = fmt(lost);
      if (revEl) revEl.textContent = "$" + fmt(rev);
    };
    calc.addEventListener("input", compute);
    compute();
  }

  // Broad reveal-on-scroll for content blocks
  var revealTargets = document.querySelectorAll(".card, .sec-head, .process-step, .price-card, .calc, .scenario, .market-strip, .pf-img, .pf-hero, .feature-list, .cap-list, .hiw, .stat-band");
  if ("IntersectionObserver" in window && revealTargets.length) {
    var rio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, idx) {
          if (entry.isIntersecting) {
            var el = entry.target;
            el.style.transitionDelay = (Math.min(idx, 6) * 60) + "ms";
            el.classList.add("in");
            rio.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
      rio.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("in"); });
  }

  // Contact / audit form (no backend — demo handler)
  document.querySelectorAll("form[data-demo]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var required = form.querySelectorAll("[required]");
      var ok = true;
      required.forEach(function (f) {
        if (!f.value.trim()) {
          ok = false;
          f.style.borderColor = "#ff6b6b";
        } else {
          f.style.borderColor = "";
        }
      });
      var msg = form.querySelector(".form-status");
      if (!ok) {
        if (msg) msg.textContent = "Please complete the required fields.";
        return;
      }
      if (msg) {
        msg.style.color = "var(--gold)";
        msg.textContent = "Thank you — your request was received. This is a demo form; connect it to your CRM to go live.";
      }
      form.reset();
    });
  });
})();
