// Behaviour shared by every page: colour tone, mobile menu, nav shadow, footer year.
(() => {
  const $ = (s) => document.querySelector(s);
  const root = document.documentElement;
  const read = () => { try { return localStorage.getItem("theme"); } catch { return null; } };
  root.dataset.theme = read() === "cool" ? "cool" : "blue";
  $("#theme").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "cool" ? "blue" : "cool";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  });

  const burger = $("#burger"), menu = $("#menu");
  const setMenu = (open) => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 8), { passive: true });
  $("#year").textContent = new Date().getFullYear();
})();
