// Reveal sections on scroll
(() => {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  els.forEach((el) => io.observe(el));
})();

// Live GitHub numbers: any element with data-gh="<owner/repo>:<field>" is
// refreshed from the public API. The static value in the HTML is the fallback.
(async () => {
  const nodes = [...document.querySelectorAll("[data-gh]")];
  if (!nodes.length) return;
  const repos = [...new Set(nodes.map((n) => n.dataset.gh.split(":")[0]))];
  const fmt = (n) => n.toLocaleString("en-US");

  for (const repo of repos) {
    try {
      const [info, releases] = await Promise.all([
        fetch(`https://api.github.com/repos/${repo}`).then((r) => (r.ok ? r.json() : null)),
        fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`).then((r) => (r.ok ? r.json() : null)),
      ]);
      const values = {};
      if (info) values.stars = fmt(info.stargazers_count);
      if (Array.isArray(releases) && releases.length) {
        values.releases = fmt(releases.length);
        values.downloads = fmt(
          releases.reduce((s, r) => s + r.assets.reduce((a, x) => a + x.download_count, 0), 0)
        );
        values.latest = releases[0].tag_name;
      }
      for (const n of nodes) {
        const [r, field] = n.dataset.gh.split(":");
        if (r === repo && values[field] != null) n.textContent = values[field];
      }
    } catch {
      /* keep the static fallback */
    }
  }
})();
