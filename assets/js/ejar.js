(function () {
  "use strict";

  function showMessage(form, type, text) {
    var message = form.querySelector(".form-message");
    if (!message) {
      message = document.createElement("p");
      message.className = "form-message";
      form.appendChild(message);
    }
    message.className = "form-message " + type;
    message.textContent = text;
  }

  document.querySelectorAll("[data-validate-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var requiredFields = form.querySelectorAll("[required]");
      var valid = true;

      requiredFields.forEach(function (field) {
        if (!field.value.trim()) {
          valid = false;
          field.classList.add("field-error");
        } else {
          field.classList.remove("field-error");
        }
      });

      var honeypot = form.querySelector('[name="website"]');
      if (honeypot && honeypot.value) {
        showMessage(form, "error", "Your submission could not be processed.");
        return;
      }

      if (!valid) {
        showMessage(form, "error", "Please complete the required fields before submitting.");
        return;
      }

      showMessage(form, "success", form.getAttribute("data-success-message") || "Thank you. Your request has been received.");
      form.reset();
    });
  });

  document.querySelectorAll("[data-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");
      var group = button.closest("[data-filter-group]");
      if (!group) return;

      group.querySelectorAll("[data-filter]").forEach(function (item) {
        item.classList.remove("active");
      });
      button.classList.add("active");

      group.querySelectorAll("[data-category]").forEach(function (card) {
        var categories = card.getAttribute("data-category").split(" ");
        card.hidden = filter !== "all" && categories.indexOf(filter) === -1;
      });
    });
  });

  document.querySelectorAll("[data-lightbox]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var overlay = document.querySelector(".lightbox-overlay");
      if (!overlay) return;
      overlay.querySelector("img").src = trigger.getAttribute("data-lightbox");
      overlay.querySelector("img").alt = trigger.querySelector("img") ? trigger.querySelector("img").alt : "EJAR SOLUTIONS gallery preview";
      overlay.classList.add("active");
    });
  });

  document.querySelectorAll("[data-lightbox-close]").forEach(function (close) {
    close.addEventListener("click", function () {
      close.closest(".lightbox-overlay").classList.remove("active");
    });
  });

  document.querySelectorAll(".faq-question").forEach(function (button) {
    button.addEventListener("click", function () {
      var expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      button.nextElementSibling.hidden = expanded;
    });
  });

  document.querySelectorAll("[data-lang-switch]").forEach(function (switcher) {
    switcher.addEventListener("change", function () {
      document.documentElement.lang = switcher.value;
      localStorage.setItem("ejar-language", switcher.value);
    });
  });

  var savedLanguage = localStorage.getItem("ejar-language");
  if (savedLanguage) {
    document.documentElement.lang = savedLanguage;
    document.querySelectorAll("[data-lang-switch]").forEach(function (switcher) {
      switcher.value = savedLanguage;
    });
  }
})();
