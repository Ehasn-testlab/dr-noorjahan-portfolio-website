(() => {
  const posts = window.POSTS;
  const list = document.querySelector("#postList"), view = document.querySelector("#postView");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const minutes = (p) => Math.max(1, Math.round([p.intro, ...p.sections.flatMap((s) => [s.title, s.text, ...s.points])].join(" ").split(/\s+/).length / 200));
  const meta = (p) => [p.date, `${minutes(p)} min read`, p.sample ? "Sample article" : ""].filter(Boolean).join(" · ");
  const card = (p) => `
    <a class="post-card" href="#${esc(p.slug)}">
      <img class="post-art" src="${esc(p.image)}" alt="" width="600" height="480">
      <span class="tag">${esc(p.tag)}</span>
      <h2>${esc(p.title)}</h2>
      <p>${esc(p.excerpt)}</p>
      <small>${esc(meta(p))}</small>
    </a>`;

  list.innerHTML = posts.map(card).join("");

  // The third and fourth cards carry an icon tile, on alternating sides.
  const section = (s, i) => {
    const side = i === 2 ? "tile-right" : i === 3 ? "tile-left" : "";
    return `
    <section class="point ${side}">
      <div class="point-card">
        <h2><span>${i + 1}.</span> ${esc(s.title)}</h2>
        <p>${esc(s.text)}</p>
        <ul>${s.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>
      ${side ? `<div class="point-tile" aria-hidden="true">${s.icon}</div>` : ""}
    </section>`;
  };

  const article = (post, i) => `
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="index.html">Home</a><span aria-hidden="true">›</span><a href="blog.html">Blog</a><span aria-hidden="true">›</span><b aria-current="page">${esc(post.tag)}</b>
    </nav>
    <div class="article-top">
      <div>
        <span class="tag">${esc(post.tag)}</span>
        <h1>${esc(post.title)}</h1>
        <p class="post-meta">${esc(meta(post))}</p>
        <p class="article-intro">${esc(post.intro)}</p>
        ${post.sample ? '<p class="sample-note">Sample text for layout purposes. It has not been written or reviewed by Dr. Begum.</p>' : ""}
      </div>
      <img src="${esc(post.image)}" alt="" width="600" height="480">
    </div>
    ${post.sections.map(section).join("")}
    <p class="notice">General information only, not medical advice. In an emergency call <a href="tel:999">999</a> or go to the nearest hospital.</p>
    <div class="related">
      <h2>Keep reading</h2>
      <div class="posts">${[1, 2].map((n) => card(posts[(i + n) % posts.length])).join("")}</div>
    </div>`;

  // blog.html#slug shows one article; no hash shows the list.
  const show = () => {
    const i = posts.findIndex((p) => "#" + p.slug === location.hash);
    const post = posts[i];
    if (location.hash === "#main") return; // skip link, not an article
    document.querySelector("#blogHome").hidden = !!post;
    view.hidden = !post;
    document.title = post ? `${post.title} | Blog` : "Blog | Dr. Mst Nurjahan Begum";
    if (post) view.innerHTML = article(post, i);
    scrollTo({ top: 0, behavior: "instant" });
  };
  addEventListener("hashchange", show);
  show();
})();
