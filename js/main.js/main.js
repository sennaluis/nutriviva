// Scroll Reveal (aparecer no scroll)
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Parallax leve em imagens
window.addEventListener("scroll", () => {
  const parallax = document.querySelectorAll("[data-parallax]");
  parallax.forEach((img) => {
    const speed = parseFloat(img.dataset.parallax || "0.12");
    const y = window.scrollY * speed;
    img.style.transform = `translateY(${y}px) scale(1.08)`;
  });
});
