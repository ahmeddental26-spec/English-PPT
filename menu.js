(function () {
  function initMenu() {
    const button = document.querySelector(".menu-toggle");
    const menu = document.getElementById("site-menu");
    if (!button || !menu) return;

    function setOpen(open) {
      menu.classList.toggle("open", open);
      menu.inert = !open;
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    button.addEventListener("click", () => {
      setOpen(button.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setOpen(false);
    });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    setOpen(false);
  }

  function initMythToggles() {
    const mythButtons = document.querySelectorAll(".myth-btn");
    if (!mythButtons.length) return;

    mythButtons.forEach((btn) => {
      const stamp = btn.querySelector(".stamp");

      btn.addEventListener("click", () => {
        const isRevealed = btn.classList.toggle("revealed");
        btn.setAttribute("aria-expanded", String(isRevealed));
        if (stamp) {
          stamp.setAttribute("aria-hidden", String(!isRevealed));
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMenu();
    initMythToggles();
  });
})();
