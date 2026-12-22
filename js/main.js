(() => {
  const data = window.SITE;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  $("#facts").innerHTML = data.facts.map((f) => `<div class="fact"><b>${esc(f.value)}</b><span>${esc(f.label)}</span></div>`).join("");
  $("#timeline").innerHTML = data.timeline.map((t) => `
    <li class="step reveal${t.current ? " current" : ""}">
      <span class="step-dot" aria-hidden="true">${t.icon}</span>
      <div class="step-card">
        <p class="step-meta"><span>${esc(t.type)}</span>${t.current ? "<b>Current</b>" : ""}</p>
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.text)}</p>
        ${t.period ? `<small>${esc(t.period)}</small>` : ""}
      </div>
    </li>`).join("");
  $("#services").innerHTML = data.services.map((s) => `<article class="card reveal"><span class="icon" aria-hidden="true">${s.icon}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join("");
  $("#places").innerHTML = data.places.map((p) => `
    <article class="card place reveal">
      <span class="tag">${esc(p.type)}</span>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.role)}</p>
      <p>📍 ${esc(p.address)}</p>
      <p>🕒 <strong>${esc(p.hoursText)}</strong></p>
      ${p.phone ? `<p>📞 ${esc(p.phoneLabel)}: <a href="tel:${esc(p.phone)}">${esc(p.phone)}</a></p>` : ""}
      <p class="links"><a href="${esc(p.url)}" target="_blank" rel="noopener">Website ↗</a>
      <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + ", " + p.address)}" target="_blank" rel="noopener">Directions ↗</a></p>
    </article>`).join("");
  // Publications: counts, a large card for the newest paper, smaller cards for the rest.
  const years = data.publications.map((p) => p.year);
  const stats = [
    [data.publications.length, "Publications"],
    [new Set(data.publications.map((p) => p.journal)).size, "Journals"],
    [`${Math.min(...years)}–${String(Math.max(...years)).slice(2)}`, "Published"]
  ];
  const paper = (p, latest) => `
    <a class="pub${latest ? " pub-latest" : ""}" href="${esc(p.url)}" target="_blank" rel="noopener">
      <p class="pub-meta">${latest ? "Latest · " : ""}${esc(p.journal)}, ${p.year}</p>
      <h3>${esc(p.short)}</h3>
      <p>${esc(p.summary)}</p>
      <p class="pub-full">${esc(p.title)}</p>
      ${p.image ? `<img src="${esc(p.image)}" alt="" width="600" height="360" loading="lazy">` : ""}
      <span class="pub-read">Read paper ↗</span>
    </a>`;
  const [latest, ...older] = data.publications;
  $("#publications").innerHTML = `
    <div class="pub-stats reveal">${stats.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div>
    <div class="pub-grid">
      <div class="reveal pub-main">${paper(latest, true)}</div>
      <div class="pub-side">${older.map((p) => `<div class="reveal">${paper(p)}</div>`).join("")}</div>
    </div>`;

  // Current day and hour in Dhaka, whatever the visitor's time zone.
  const dhaka = () => {
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Dhaka", weekday: "long", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).map((p) => [p.type, p.value]));
    return { day: DAY_NAMES.indexOf(parts.weekday), hour: Number(parts.hour) + Number(parts.minute) / 60, iso: `${parts.year}-${parts.month}-${parts.day}` };
  };

  // Chamber status line in the hero.
  const chamber = data.places.find((p) => p.schedule.length);
  if (chamber) {
    const now = dhaka();
    const slot = chamber.schedule[0];
    const today = slot.days.includes(now.day);
    let text;
    if (today && now.hour >= slot.from && now.hour < slot.to) text = "Chamber hours are on now";
    else if (today && now.hour < slot.from) text = "Chamber is today";
    else {
      let n = 1;
      while (!slot.days.includes((now.day + n) % 7)) n++;
      text = "Next chamber";
    }
    $("#status").textContent = `${text} · ${chamber.hoursText} · ${chamber.name}`;
  }

  // Appointment request: prepared in the browser only.
  const form = $("#form"), select = $("#placeSelect"), result = $("#result"), error = $("#formError");
  const bookable = data.places.filter((p) => p.bookable);
  select.innerHTML = bookable.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");
  form.elements.date.min = dhaka().iso;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const place = bookable.find((p) => p.id === f.get("place"));
    const day = new Date(f.get("date") + "T00:00:00Z").getUTCDay();
    error.hidden = true;
    result.hidden = true;
    if (place.schedule.length && !place.schedule.some((s) => s.days.includes(day))) {
      error.textContent = `${place.name} chamber hours are ${place.hoursText}. Please choose a matching date.`;
      error.hidden = false;
      return;
    }
    $("#summary").textContent = [
      "Appointment request: Dr. Mst Nurjahan Begum",
      `Patient: ${f.get("name")}`,
      `Mobile: ${f.get("phone")}`,
      `Chamber: ${place.name}`,
      `Date: ${f.get("date")} (${DAY_NAMES[day]})`,
      `Reason: ${f.get("reason") || "-"}`
    ].join("\n");
    $("#callBtn").href = `tel:${place.phone}`;
    $("#callBtn").textContent = `Call ${place.phone} to confirm`;
    result.hidden = false;
  });
  form.addEventListener("input", () => { result.hidden = true; error.hidden = true; });
  $("#copyBtn").addEventListener("click", async (e) => {
    try { await navigator.clipboard.writeText($("#summary").textContent); e.target.textContent = "Copied ✓"; }
    catch { e.target.textContent = "Select the text to copy"; }
    setTimeout(() => (e.target.textContent = "Copy details"), 2000);
  });

  // Gallery viewer. Escape closes it; arrow keys and buttons move between photos.
  const box = $("#lightbox"), shots = [...document.querySelectorAll(".shot")];
  let current = 0;
  const showShot = (i) => {
    current = (i + shots.length) % shots.length;
    const img = shots[current].querySelector("img"), view = box.querySelector("img");
    view.src = img.src;
    view.alt = img.alt;
    box.querySelector("p").textContent = shots[current].querySelector("figcaption").lastChild.textContent;
  };
  shots.forEach((shot, i) => shot.querySelector("button").addEventListener("click", () => { showShot(i); box.showModal(); }));
  box.addEventListener("click", (e) => {
    const step = e.target.dataset.step;
    if (step) showShot(current + Number(step));
    else if (e.target === box || e.target.closest(".lb-close")) box.close();
  });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") showShot(current - 1);
    if (e.key === "ArrowRight") showShot(current + 1);
  });

  // Highlight the section in view.
  const root = document.documentElement;
  const links = [...document.querySelectorAll("#menu a[href^='#']")];
  const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.hash === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  // Reveal on scroll.
  // Cards that come into view together appear one after another.
  const reveal = new IntersectionObserver((entries) => {
    const counts = new Map();
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const group = en.target.closest("#services, #publications, #highlights, #timeline");
      if (group) {
        const n = counts.get(group) || 0;
        counts.set(group, n + 1);
        en.target.style.setProperty("--delay", `${n * 0.12}s`);
      }
      en.target.classList.add("in");
      // The staggered cards stay observed so they can replay.
      if (!group) reveal.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
  root.classList.add("js");

  // Reset staggered cards once they are well off screen. The margin stops flicker at the edges.
  const reset = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) return;
    en.target.style.removeProperty("--delay");
    en.target.classList.remove("in");
  }), { rootMargin: "80px 0px" });
  document.querySelectorAll(":is(#services, #publications, #highlights, #timeline) .reveal").forEach((el) => reset.observe(el));

  // The hero entrance replays when you scroll back to it.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const hero = $("#home");
    new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) hero.classList.add("away");
      else if (en.intersectionRatio >= 0.3) hero.classList.remove("away");
    }, { threshold: [0, 0.3] }).observe(hero);
  }

  // Arriving from another page with #section: jump once the page has its full height.
  // The short delay lets the browser finish its own restore of the scroll position first.
  addEventListener("load", () => setTimeout(() => {
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: "instant" });
  }, 150));

  // The big name scrolls more slowly than the portrait.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const name = $(".watermark");
    addEventListener("scroll", () => {
      if (scrollY < innerHeight * 1.5) name.style.setProperty("--depth", `${scrollY * 0.35}px`);
    }, { passive: true });
  }

  // Timeline line fills up to the middle of the screen as the page scrolls.
  const timeline = $("#timeline");
  const fill = () => {
    const box = timeline.getBoundingClientRect();
    timeline.style.setProperty("--progress", Math.min(1, Math.max(0, (innerHeight * 0.65 - box.top) / box.height)));
  };
  addEventListener("scroll", fill, { passive: true });
  addEventListener("resize", fill);
  fill();
})();
