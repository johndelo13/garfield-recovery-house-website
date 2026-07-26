// Garfield Recovery House — shared site behavior

document.addEventListener("DOMContentLoaded", function () {
  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("nav.main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
      var expanded = nav.classList.contains("open");
      toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  // Highlight the current page in the nav
  var links = document.querySelectorAll("nav.main-nav a");
  var current = window.location.pathname.replace(/^\/|\/$/g, "");
  links.forEach(function (link) {
    var href = link.getAttribute("href").replace(/^\/|\/$/g, "");
    if (href === current) {
      link.classList.add("active");
    }
  });

  // Contact form: submits to Formspree (see README) so messages email
  // straight to admissions. Uses fetch so we can show an inline status
  // message instead of leaving the page.
  var form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.querySelector("#form-status");
      var submitBtn = form.querySelector("button[type=submit]");
      if (submitBtn) submitBtn.disabled = true;

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
        .then(function (response) {
          if (response.ok) {
            status.textContent =
              "Thanks for reaching out! Admissions will follow up with you shortly.";
            form.reset();
          } else {
            return response.json().then(function (data) {
              var msg =
                data && data.errors
                  ? data.errors.map(function (err) { return err.message; }).join(", ")
                  : "Something went wrong sending your message.";
              status.textContent = msg + " Please call or email us directly instead.";
            });
          }
        })
        .catch(function () {
          status.textContent =
            "Something went wrong sending your message. Please call or email us directly instead.";
        })
        .finally(function () {
          status.style.display = "block";
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }

  // Footer year
  var yearEl = document.querySelector("#current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
