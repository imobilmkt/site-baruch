/* ===================================================================
   BARUCH · Benedito Amaral — comportamento geral do site
   =================================================================== */

(function () {
  "use strict";

  // Ano corrente no rodapé
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menu mobile
  var menuToggle = document.getElementById("menuToggle");
  var mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Formulário de contato — placeholder funcional via mailto até existir backend/Formspree
  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = contactForm.name.value.trim();
      var email = contactForm.email.value.trim();
      var phone = contactForm.phone.value.trim();
      var message = contactForm.message.value.trim();

      var subject = encodeURIComponent("Contato pelo site — " + name);
      var body = encodeURIComponent(
        "Nome: " + name + "\n" +
        "E-mail: " + email + "\n" +
        "Telefone: " + phone + "\n\n" +
        message
      );

      window.location.href = "mailto:beneditorealtor@gmail.com?subject=" + subject + "&body=" + body;
    });
  }
})();
