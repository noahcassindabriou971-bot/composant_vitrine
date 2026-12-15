document.addEventListener("DOMContentLoaded", () => {
  // 1. Menu burger mobile accessible
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector("#primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      navToggle.setAttribute(
        "aria-label",
        isExpanded ? "Ouvrir le menu principal" : "Fermer le menu principal"
      );
      primaryNav.classList.toggle("is-open", !isExpanded);
    });
  }

  // 2. Sous-menus déroulants accessibles (clic + touche Échap)
  const navButtons = document.querySelectorAll(".nav-link[aria-controls]");

  function closeAllSubmenus(exceptButton = null) {
    navButtons.forEach((btn) => {
      if (btn !== exceptButton) {
        btn.setAttribute("aria-expanded", "false");
        const menuId = btn.getAttribute("aria-controls");
        const submenu = document.getElementById(menuId);
        if (submenu) submenu.classList.remove("is-open");
      }
    });
  }

  navButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      closeAllSubmenus(button);

      button.setAttribute("aria-expanded", String(!isExpanded));
      const submenu = document.getElementById(button.getAttribute("aria-controls"));
      if (submenu) submenu.classList.toggle("is-open", !isExpanded);
    });
  });

  document.addEventListener("click", () => closeAllSubmenus());

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllSubmenus();
    }
  });

  // 3. Filtrage dynamique des actualités par catégorie
  const filterButtons = document.querySelectorAll(".filter-btn");
  const newsCards = document.querySelectorAll(".news-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      newsCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  // 4. Bouton "Copier le lien" avec retour vocal pour lecteurs d'écran
  const copyButtons = document.querySelectorAll(".copy-link-btn");
  const copyFeedback = document.getElementById("copy-feedback");

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const shareUrl = window.location.href;
      try {
        await navigator.clipboard.writeText(shareUrl);
        if (copyFeedback) {
          copyFeedback.textContent = `Lien copié pour « ${btn.dataset.shareTitle} ».`;
        }
      } catch {
        if (copyFeedback) {
          copyFeedback.textContent = "Impossible de copier automatiquement le lien.";
        }
      }
    });
  });
});