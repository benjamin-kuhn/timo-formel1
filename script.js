window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  /* ===========================
     PARALLAX (mehrere Layer)
     =========================== */
  document.querySelectorAll(".parallax-layer").forEach(layer => {
    const speed = parseFloat(layer.dataset.speed) || 0.3;
    layer.style.transform = `translateY(${scrollY * speed}px)`;
  });

  /* ===========================
     OVERLAY-ABDUNKELUNG
     =========================== */
  document.querySelectorAll(".overlay").forEach(overlay => {
    const maxDarkness = 0.6;
    const scrollLimit = 500;
    const opacity = Math.min(scrollY / scrollLimit, maxDarkness);
    overlay.style.background = `rgba(0, 0, 0, ${opacity})`;
  });
});

/* ===========================
   FAVICON DARK / LIGHT
   =========================== */
const setFavicon = () => {
  let link = document.querySelector("link[rel='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }

  const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  link.href = isDark
    ? "images/favicon-dark.png"
    : "images/favicon-light.png";
};

setFavicon();
window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", setFavicon);





const scrollIndicator = document.querySelector(".scroll-indicator");
const hero1 = document.querySelector(".hero-1");

window.addEventListener("scroll", () => {
  if (!scrollIndicator || !hero1) return;

  const scrollY = window.scrollY;
  const heroHeight = hero1.offsetHeight;

  const fadeStart = heroHeight * 0.02;
  const fadeEnd   = heroHeight * 0.1;

  let opacity = 1;

  if (scrollY >= fadeStart) {
    opacity = 1 - (scrollY - fadeStart) / (fadeEnd - fadeStart);
  }

  opacity = Math.max(0, Math.min(1, opacity));

  scrollIndicator.style.opacity = opacity;
});


