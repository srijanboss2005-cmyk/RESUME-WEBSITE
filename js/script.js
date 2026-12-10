$(function () {
  const $menuToggle = $(".menu-toggle");
  const $navLinks = $(".nav-links");

  $menuToggle.on("click", function () {
    const isExpanded = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!isExpanded));
    $(this).attr("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
    $navLinks.toggleClass("is-open", !isExpanded);
  });

  $navLinks.find("a").on("click", function () {
    $menuToggle.attr({ "aria-expanded": "false", "aria-label": "Open navigation menu" });
    $navLinks.removeClass("is-open");
  });

  $(".current-year").text(new Date().getFullYear());

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  const skillPanel = document.querySelector(".skill-panel");
  const progressBars = document.querySelectorAll(".progress-fill");
  if (skillPanel && progressBars.length) {
    const animateSkills = function () {
      progressBars.forEach(function (bar) { bar.style.width = bar.dataset.width; });
    };
    if ("IntersectionObserver" in window) {
      const skillsObserver = new IntersectionObserver(function (entries, observer) {
        if (entries[0].isIntersecting) {
          animateSkills();
          observer.disconnect();
        }
      }, { threshold: 0.25 });
      skillsObserver.observe(skillPanel);
    } else {
      animateSkills();
    }
  }

  $(".print-button").on("click", function () {
    window.print();
  });

  const $form = $("#contact-form");
  if ($form.length) {
    const validators = {
      name: function (value) { return value.trim().length >= 2 ? "" : "Please enter at least 2 characters."; },
      email: function (value) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Please enter a valid email address."; },
      subject: function (value) { return value.trim().length >= 3 ? "" : "Please enter a subject (at least 3 characters)."; },
      message: function (value) { return value.trim().length >= 10 ? "" : "Please enter at least 10 characters."; }
    };

    function validateField(fieldName) {
      const $field = $form.find("[name='" + fieldName + "']");
      const error = validators[fieldName]($field.val());
      $("#" + fieldName + "-error").text(error);
      $field.toggleClass("invalid", Boolean(error)).attr("aria-invalid", String(Boolean(error)));
      return !error;
    }

    Object.keys(validators).forEach(function (fieldName) {
      $form.find("[name='" + fieldName + "']").on("blur input", function () {
        if ($(this).hasClass("invalid") || $(this).val().trim()) {
          validateField(fieldName);
        }
      });
    });

    $form.on("submit", function (event) {
      event.preventDefault();
      $("#form-status").text("");
      const isValid = Object.keys(validators).map(validateField).every(Boolean);
      if (!isValid) {
        $form.find(".invalid").first().trigger("focus");
        return;
      }

      const name = $form.find("[name='name']").val().trim();
      const email = $form.find("[name='email']").val().trim();
      const subject = $form.find("[name='subject']").val().trim();
      const message = $form.find("[name='message']").val().trim();
      const body = "From: " + name + " (" + email + ")\n\n" + message;
      const mailto = "mailto:do@example.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

      $("#form-status").text("Your message is ready in your email app. If it didn’t open, email do@example.com.");
      window.location.href = mailto;
    });
  }
});
