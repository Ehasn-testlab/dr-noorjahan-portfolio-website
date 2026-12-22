// "Read Articles" tiles on the home page: the first three posts from posts.js.
(() => {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  document.querySelector("#highlights").innerHTML = window.POSTS.slice(0, 3).map((p) => `
    <a class="tile reveal" href="blog.html#${esc(p.slug)}">
      <img src="${esc(p.image)}" alt="" width="600" height="480" loading="lazy">
      <span class="tile-text">
        <h3>${esc(p.title)}</h3>
        ${p.sample ? "<small>Sample article</small>" : ""}
        <span class="tile-btn">Read More <span aria-hidden="true">↗</span></span>
      </span>
    </a>`).join("");
})();
