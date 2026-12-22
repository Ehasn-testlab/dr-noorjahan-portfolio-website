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
  // Reading progress line under the top menu.
  const bar = document.createElement("span");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  $("#nav").append(bar);
  const progress = () => {
    const max = root.scrollHeight - innerHeight;
    bar.style.scale = `${max > 0 ? Math.min(1, scrollY / max) : 0} 1`;
  };
  addEventListener("scroll", progress, { passive: true });
  addEventListener("resize", progress);
  new ResizeObserver(progress).observe(document.body);

  // Underline that slides to the current menu item (wide screens).
  const line = document.createElement("span");
  line.className = "menu-line";
  line.setAttribute("aria-hidden", "true");
  menu.append(line);
  const underline = () => {
    const a = menu.querySelector("a.active");
    line.style.width = `${a ? a.offsetWidth : 0}px`;
    if (a && a.offsetWidth) line.style.translate = `${a.offsetLeft}px 0`;
  };
  new MutationObserver(underline).observe(menu, { subtree: true, attributes: true, attributeFilter: ["class"] });
  new ResizeObserver(underline).observe(menu);
  document.fonts.ready.then(underline);
  underline();

  $("#year").textContent = new Date().getFullYear();
})();
