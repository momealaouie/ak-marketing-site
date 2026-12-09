/* ================================================================
   AK Media — client page (client.html)
   Vercel serves client.html for every /clients/<slug> (vercel.json).
   This file finds that slug in CLIENTS (data.js) and builds the page:
   year they joined, results, review, videos. Every text goes in
   data-en / data-sv; legal.js (loaded after this file) shows the
   visitor's language and runs the flag button.
   ================================================================ */

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const tr = (en, sv) => `data-en="${esc(en)}" data-sv="${esc(sv)}"`;

const slug = location.pathname.replace(/\/+$/, "").split("/").pop();
const client = CLIENTS.find((c) => c.slug === slug);

if (!client) {
  location.replace("/404.html");
} else {
  renderClient(client);
}

function renderClient(c) {
  const videos = VIDEOS.filter((v) => v.client === c.slug);
  const categories = [...new Set(videos.map((v) => v.category))];
  const madeEn = categories.map((k) => CATEGORY_LABELS.en[k]).join(", ");
  const madeSv = categories.map((k) => CATEGORY_LABELS.sv[k]).join(", ");

  const title = document.querySelector("title");
  title.dataset.en = title.dataset.sv = `${c.name} | AK Media`;
  document.querySelector('meta[name="description"]').content =
    `${c.name}, client of AK Media since ${c.since}: results and the films we made together.`;
  const canonical = document.createElement("link");
  canonical.rel = "canonical";
  canonical.href = `https://www.akmediaz.com/clients/${c.slug}`;
  document.head.appendChild(canonical);

  const hero = `
    <section class="client-hero">
      <div class="container">
        <a class="client-back" href="/#results" ${tr("All clients", "Alla kunder")}></a>
        <div class="client-head">
          <div class="client-head-logo${c.light ? " light" : ""}">
            <img class="${c.logoClass || ""}" src="/${c.logo}" alt="${esc(c.name)} logo">
          </div>
          <div>
            <h1>${c.name}</h1>
            <dl class="client-facts">
              <div><dt ${tr("Client since", "Kund sedan")}></dt><dd>${c.since}</dd></div>
              ${categories.length ? `<div><dt ${tr("What we made", "Vad vi gjort")}></dt><dd ${tr(madeEn, madeSv)}></dd></div>` : ""}
            </dl>
            <a class="btn btn-ghost" href="${c.url}" target="_blank" rel="noopener" ${tr("Visit their website", "Besök deras hemsida")}></a>
          </div>
        </div>
      </div>
    </section>`;

  const r = c.results;
  const resultsCase = r ? `
    <div class="case">
      <div class="reel-bar"><span>${c.name}</span><span ${tr("Results", "Resultat")}></span></div>
      <div class="case-body">
        <img class="case-proof" src="/${r.proof}" alt="${esc(r.proofAlt)}">
        <ul class="case-stats">
          ${r.stats.map((s) => `<li><strong>${s.value}</strong><span ${tr(s.en, s.sv)}></span></li>`).join("")}
        </ul>
      </div>
    </div>` : "";

  const review = c.review ? `
    <blockquote class="review-card client-review">
      <p ${tr(c.review.en, c.review.sv)}></p>
      <footer>${c.review.author}</footer>
    </blockquote>` : "";

  const results = r || c.review ? `
    <section class="client-results">
      <div class="container">
        <h2 ${tr("Results", "Resultat")}></h2>
        ${resultsCase}
        ${review}
      </div>
    </section>` : "";

  // Same cards as the work gallery on the home page (poster first, video on play)
  const work = videos.length ? `
    <section class="preview client-work">
      <div class="container">
        <h2 ${tr("Projects", "Projekt")}></h2>
        <div class="video-grid">
          ${videos.map((v) => `
            <div class="video-card${v.wide ? " wide" : ""}">
              ${v.src
                ? `<video src="/${v.src}" poster="/${v.src.replace(".mp4", ".jpg")}" controls preload="none" playsinline></video>`
                : `<div class="video-placeholder"><span class="play-icon"></span><span ${tr(CATEGORY_LABELS.en.soon, CATEGORY_LABELS.sv.soon)}></span></div>`}
              <div class="video-meta">
                <h3>${v.title}</h3>
                <span ${tr(CATEGORY_LABELS.en[v.category], CATEGORY_LABELS.sv[v.category])}></span>
              </div>
            </div>`).join("")}
        </div>
      </div>
    </section>` : "";

  const cta = `
    <section class="contact client-cta">
      <div class="container">
        <h2 ${tr("Ready to grow?", "Redo att växa?")}></h2>
        <p class="contact-sub" ${tr("Tell us about your brand and we'll get back to you within 24 hours.", "Berätta om ert varumärke så återkommer vi inom 24 timmar.")}></p>
        <a class="btn btn-green" href="/#contact" ${tr("Contact us", "Kontakta oss")}></a>
      </div>
    </section>`;

  document.getElementById("clientPage").innerHTML = hero + results + work + cta;
}
