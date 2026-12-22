// Shivam Kumar — Independent Web Studio
// Lightweight, dependency-free interactions only.

(function () {
  const WHATSAPP_NUMBER = "919142841324";

  // Mobile menu toggle
  const toggle = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector(".mobile-nav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
      });
    });
  }

  // WhatsApp inquiry form (opens real WhatsApp chat with clean summary)
  const form = document.getElementById("whatsapp-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const business = form.elements.business.value.trim();
      const city = form.elements.city.value.trim();
      const note = form.elements.note.value.trim();

      const lines = [
        "Namaste Shivam,",
        name ? `Mera naam ${name} hai.` : null,
        business ? `Business type: ${business}` : null,
        city ? `City: ${city}` : null,
        note ? `Requirement: ${note}` : "Mujhe apni website ke baare mein baat karni hai.",
      ].filter(Boolean);

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  // Keep footer year current
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
