// Podstrona piosenki: teledysk ładuje się z YouTube dopiero po kliknięciu (do tego czasu zero obcych połączeń i cookies),
// przed premierą zamiast filmu jest znaczek „Premiera …”; przycisk drukowania tekstu.
(() => {
  const f = document.querySelector(".film");
  if (f) {
    const po = new Date() >= new Date(f.dataset.premiera), b = f.querySelector("button");
    if (!po) { f.querySelector(".znaczek").hidden = false; b.disabled = true; }
    else {
      const a = document.querySelector("[data-yt-link]"); if (a) a.href = `https://youtu.be/${f.dataset.yt}`;
      b.addEventListener("click", () => {
        const i = document.createElement("iframe");
        i.src = `https://www.youtube-nocookie.com/embed/${f.dataset.yt}?autoplay=1&rel=0`;
        i.title = b.getAttribute("aria-label"); i.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; i.allowFullscreen = true;
        b.replaceWith(i);
      });
    }
  }
  const d = document.querySelector("[data-drukuj]");
  if (d) d.addEventListener("click", () => print());
})();
