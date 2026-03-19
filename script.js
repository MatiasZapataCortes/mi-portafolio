// Año actual en el footer
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll suave para los enlaces del navbar
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const y =
      target.getBoundingClientRect().top + window.scrollY - 72; // compensa el header

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  });
});