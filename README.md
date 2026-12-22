# dr-noorjahan-portfolio-website

Portfolio site for Dr. Mst Nurjahan Begum. Plain HTML, CSS and JavaScript; no build step.

## Run locally

    python3 -m http.server 8321

Then open http://localhost:8321

## Editing

- Blog articles: `js/posts.js` (the current ones are samples; `blog.html` has a `noindex` tag to remove once real posts are in)
- Chambers, hours, services, publications: `js/data.js`
- FAQ (home page and `faq.html`): `js/faqs.js`
- Headline and biography text: `index.html`
- Photos: `assets/*.webp`. Get permission from the other people pictured before publishing, and never publish identifiable patients. The originals are not stored in this repository.

The appointment form only prepares a message in the browser; it does not send or store anything.
