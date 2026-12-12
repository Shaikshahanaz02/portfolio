// Update the footer year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Close the mobile navigation after selecting a section.
document.querySelectorAll(".navbar .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("mainNav");
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
