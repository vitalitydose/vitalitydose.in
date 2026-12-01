/* =========================================
   VITALITY DOSE — GLOBAL SCRIPT
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  const loadComponent = async (selector, url, callback) => {
    const el = document.querySelector(selector);
    if (!el) return;
    try {
      const res = await fetch(url);
      if (res.ok) {
        el.innerHTML = await res.text();
        if (callback) callback();
      }
    } catch (err) {
      console.error(`Failed to load ${url}:`, err);
    }
  };

  loadComponent("#site-header", "/assets/components/header.html", () => {
    const btn = document.getElementById("vd-menu-toggle");
    const nav = document.getElementById("vd-nav-menu");
    if (btn && nav) {
      btn.addEventListener("click", () => nav.classList.toggle("open"));
    }

    const path = window.location.pathname;
    document.querySelectorAll(".vd-nav a").forEach((link) => {
      const href = link.getAttribute("href");
      if (
        href === path ||
        (href === "/" && (path === "/" || path === "/index.html")) ||
        (href !== "/" && path.startsWith(href))
      ) {
        link.classList.add("active");
      }
    });
  });

  loadComponent("#site-footer", "/assets/components/footer.html", () => {
    const yr = document.getElementById("vd-year");
    if (yr) yr.textContent = new Date().getFullYear();
  });

  const waBtn = document.createElement("a");
  waBtn.className = "vd-wa-float";
  waBtn.href =
    "https://wa.me/917019890619?text=" +
    encodeURIComponent("Hi Coach Niranjan, I'd like to book a Body Composition Analysis (BCA) session at Vitality Dose.");
  waBtn.target = "_blank";
  waBtn.rel = "noopener noreferrer";
  waBtn.textContent = "WhatsApp Coach";
  document.body.appendChild(waBtn);
});
