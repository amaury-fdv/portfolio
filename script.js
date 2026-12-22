// Amaury Froidville · Portfolio v2
// Met en évidence le lien de la nav qui correspond à la section visible.
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(
    'nav a[href^="#"]:not([href="#top"]):not([href="#contact"])',
  );
  const sections = [...links]
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if (!("IntersectionObserver" in window) || !sections.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => {
          const on = a.getAttribute("href") === "#" + e.target.id;
          a.classList.toggle("is-active", on);
          on
            ? a.setAttribute("aria-current", "true")
            : a.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((s) => io.observe(s));
});
