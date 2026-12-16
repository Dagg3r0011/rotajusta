(function () {
  "use strict";
  var cfg = window.ROTAJUSTA_CONFIG || {};

  // Ano do rodape
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Menu movel
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("menu-principal");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Botao Google Play: link apenas quando houver URL oficial configurada
  if (cfg.playStoreUrl) {
    document.querySelectorAll("[data-play-button]").forEach(function (el) {
      var a = document.createElement("a");
      a.href = cfg.playStoreUrl;
      a.className = el.className;
      a.textContent = "Baixar na Google Play";
      a.rel = "noopener";
      el.replaceWith(a);
    });
    document.querySelectorAll("[data-play-status]").forEach(function (el) {
      el.textContent = "Disponível na Google Play.";
    });
  }

  // E-mail de suporte: mailto apenas quando configurado
  if (cfg.supportEmail) {
    document.querySelectorAll("[data-support-button]").forEach(function (el) {
      var a = document.createElement("a");
      a.href = "mailto:" + cfg.supportEmail;
      a.className = el.className;
      a.textContent = "Escrever para " + cfg.supportEmail;
      el.replaceWith(a);
    });
    document.querySelectorAll("[data-support-email-text]").forEach(function (el) {
      el.innerHTML = "Escreva para <strong></strong>.";
      el.querySelector("strong").textContent = cfg.supportEmail;
    });
  }
})();
