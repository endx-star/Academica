document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".custom-navbar .nav-link");
  const navbarCollapse = document.getElementById("mainNavbar");
  const activeColor = "#127DD7";

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      // Reset active state and inline color on all nav links
      navLinks.forEach((item) => {
        item.classList.remove("active");
        item.style.color = "";
      });

      // Set active state and #127DD7 color on clicked nav link
      this.classList.add("active");
      this.style.color = activeColor;

      // Close mobile menu after clicking a link
      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });
});