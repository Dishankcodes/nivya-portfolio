/* ==========================================================
   Project case-study page: renders the page's project from
   window.PROJECTS (data.js) using <body data-slug>. Theme, navbar,
   menu and the board lightbox come from ../../script.js.
   ========================================================== */
(function () {
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // Intrinsic image sizes, so the browser reserves space before images load (no layout shift).
  const SIZES = {
    "messymirrorsss.jpg": [1600, 1000],
    "ecoloop.jpg": [1440, 900],
    "studenthub.jpg": [1440, 900],
    "reorbit-web-overview.jpg": [1536, 1024],
    "reorbit-admin.jpg": [1536, 1024],
    "reorbit-web-screens.jpg": [1312, 1199],
    "app-user-1.jpg": [1312, 1199],
    "app-user-2.jpg": [1312, 1199],
    "app-artist.jpg": [1312, 1199],
    "studenthub-admin-dashboard.jpg": [1440, 900],
    "studenthub-manage-courses.jpg": [1440, 900],
    "studenthub-manage-students.jpg": [1440, 900],
    "studenthub-manage-instructors.jpg": [1440, 900],
    "studenthub-teacher-profile.jpg": [1440, 900],
    "studenthub-student-login.jpg": [1440, 900],
  };
  const dims = (src) => {
    const s = SIZES[String(src).split("/").pop()];
    return s ? ` width="${s[0]}" height="${s[1]}"` : "";
  };

  const projects = window.PROJECTS || [];
  const slug = document.body.dataset.slug;
  const p = projects.find((x) => x.slug === slug);
  const root = document.getElementById("project");
  if (!root) return;
  // "More work" and the footer stay hidden until the case study is in place (see style.css).
  const ready = () => document.querySelector(".pd-page")?.classList.add("ready");

  if (!p) {
    root.innerHTML = `<div class="pd-head"><h1 class="pd-title">Not found</h1>
      <p class="pd-summary">This project doesn't exist. <a class="inline-link" href="../../index.html#work">See all work</a>.</p></div>`;
    console.error("Unknown project slug:", slug);
    document.title = "Not found · Nivya Maniyar";
    document.querySelector(".pd-others")?.remove();
    ready();
    return;
  }

  const link = (l) =>
    `<a href="${esc(l.url)}" target="_blank" rel="noopener" class="btn ${l.primary ? "btn-primary" : "btn-ghost"}"><i class="${esc(l.icon)}"></i> ${esc(l.label)}</a>`;
  const list = (items) => `<ul class="did">${items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

  const section = (s) => {
    let b = "";
    if (s.paragraphs) b += s.paragraphs.map((t) => `<p>${esc(t)}</p>`).join("");
    if (s.steps) b += `<ol class="pd-steps">${s.steps.map((t) => `<li><span>${esc(t)}</span></li>`).join("")}</ol>`;
    if (s.list) b += list(s.list);
    if (s.groups)
      b += `<div class="pd-groups">${s.groups
        .map((g) => `<div class="card pd-group"><h3>${esc(g.title)}</h3>${list(g.items)}</div>`)
        .join("")}</div>`;
    if (s.palette)
      b += `<div class="pd-palette" style="margin-top:18px">${s.palette
        .map(
          (c) =>
            `<div class="swatch"><span style="background:${esc(c.hex)}"></span><div>${esc(c.name)}<code>${esc(c.hex)}</code></div></div>`,
        )
        .join("")}</div>`;
    if (s.gallery)
      b += `<div class="pd-gallery" style="margin-top:18px">${s.gallery
        .map(
          (g) => `<button class="card board" data-full="${esc(g.src)}" data-title="${esc(g.title)}">
            <img src="${esc(g.src)}" alt=""${dims(g.src)} loading="lazy" decoding="async" />
            <span class="board-cap"><strong>${esc(g.title)}</strong><small>${esc(g.note || "")}</small></span></button>`,
        )
        .join("")}</div>`;
    return `<section class="pd-section"><h2>${esc(s.title)}</h2>${b}</section>`;
  };

  root.innerHTML = `
    <a href="../../index.html#work" class="pd-back"><i class="fa-solid fa-arrow-left"></i> All work</a>
    <header class="pd-head">
      <div class="pd-meta"><span>${esc(p.year)}</span><span class="pd-sep"></span><span>${esc(p.type)}</span></div>
      <h1 class="pd-title">${esc(p.name)}</h1>
      <p class="pd-tagline">${esc(p.tagline)}</p>
      <p class="pd-summary">${esc(p.summary)}</p>
      <div class="pd-links">${p.links.map(link).join("")}</div>
    </header>
    <figure class="pd-shot"><img src="${esc(p.image)}" alt="${esc(p.imageAlt)}"${dims(p.image)} fetchpriority="high" decoding="async" /></figure>
    <div class="pd-layout">
      <aside class="card pd-aside">
        <div><h3>My role</h3><div class="val">${esc(p.role)}</div></div>
        <div><h3>Team</h3><div class="val">${esc(p.team)}</div></div>
        <div><h3>Year</h3><div class="val">${esc(p.year)}</div></div>
        <div><h3>Tools</h3><div class="tag-row">${p.tools.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div></div>
      </aside>
      <div class="pd-body">${p.sections.map(section).join("")}</div>
    </div>`;

  const others = document.getElementById("otherProjects");
  if (others)
    others.innerHTML = projects
      .filter((x) => x.slug !== slug)
      .map(
        (x) => `<a class="card other-card" href="../${esc(x.slug)}/">
          <img src="${esc(x.image)}" alt=""${dims(x.image)} loading="lazy" decoding="async" />
          <span class="other-info"><span class="other-name">${esc(x.name)}</span><span class="other-type">${esc(x.type)}</span></span>
          <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`,
      )
      .join("");

  document.title = `${p.name} · Nivya Maniyar`;
  ready();
})();
