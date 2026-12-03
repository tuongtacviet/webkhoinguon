(() => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
      toggle.setAttribute("aria-label", open ? "Mở menu điều hướng" : "Đóng menu điều hướng");
      const icon = toggle.querySelector("use");
      if (icon) icon.setAttribute("href", open ? "#i-menu" : "#i-close");
    });
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Mở menu điều hướng");
        const icon = toggle.querySelector("use");
        if (icon) icon.setAttribute("href", "#i-menu");
      });
    });
  }
  const year = document.querySelector("[data-current-year]");
  if (year) year.textContent = new Date().getFullYear();

  /* Lightbox gallery: mo bang NHAN DUP (dblclick); nhan don khong mo. */
  const galleries = document.querySelectorAll(".gallery");
  if (galleries.length) {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Xem ảnh lớn");
    lb.innerHTML = '<button type="button" class="lightbox-close" aria-label="Đóng">\u00d7</button>'
      + '<button type="button" class="lightbox-prev" aria-label="Ảnh trước">\u2039</button>'
      + '<img alt="">'
      + '<button type="button" class="lightbox-next" aria-label="Ảnh sau">\u203a</button>'
      + '<p class="lightbox-caption"></p>';
    document.body.appendChild(lb);
    const lbImg = lb.querySelector("img");
    const lbCap = lb.querySelector(".lightbox-caption");
    let items = [];
    let idx = 0;
    function openLb(i) {
      idx = (i + items.length) % items.length;
      const it = items[idx];
      lbImg.src = it.src;
      lbImg.alt = it.alt;
      lbCap.textContent = it.caption;
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
    function closeLb() {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
    }
    galleries.forEach((g) => {
      const figs = Array.from(g.querySelectorAll("figure"));
      figs.forEach((fig) => {
        const img = fig.querySelector("img");
        if (!img) return;
        img.addEventListener("dblclick", () => {
          items = figs.map((f) => {
            const im = f.querySelector("img");
            const cap = f.querySelector("figcaption");
            return { src: im.getAttribute("src"), alt: im.getAttribute("alt") || "", caption: cap ? cap.textContent : "" };
          });
          openLb(figs.indexOf(fig));
        });
      });
    });
    lb.querySelector(".lightbox-close").addEventListener("click", closeLb);
    lb.querySelector(".lightbox-prev").addEventListener("click", (e) => { e.stopPropagation(); openLb(idx - 1); });
    lb.querySelector(".lightbox-next").addEventListener("click", (e) => { e.stopPropagation(); openLb(idx + 1); });
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") openLb(idx - 1);
      if (e.key === "ArrowRight") openLb(idx + 1);
    });
  }
})();
