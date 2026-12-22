(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas"), x = c.getContext("2d");
  c.setAttribute("aria-hidden", "true");
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:20";
  document.querySelector(".tree-stage") || document.body.append(c);
  const size = () => { c.width = innerWidth; c.height = innerHeight; };
  size(); addEventListener("resize", size);
  const flocos = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 2.2 + .6 }));
  (function cair(t = 0) {
    x.clearRect(0, 0, c.width, c.height);
    for (const f of flocos) {
      f.y = (f.y + f.r * .00045) % 1;
      x.fillStyle = `rgba(255,255,255,${f.r / 3.2})`;
      x.beginPath();
      x.arc(f.x * c.width + Math.sin(t / 1400 + f.r * 9) * 12, f.y * c.height, f.r, 0, 7);
      x.fill();
    }
    if (c.isConnected) requestAnimationFrame(cair);
  })();
  document.querySelectorAll(".tree-gift").forEach(a => a.addEventListener("click", e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    a.classList.add("saindo");
    setTimeout(() => { location.href = a.href; }, 450);
  }));
  addEventListener("pageshow", () => document.querySelectorAll(".saindo").forEach(a => a.classList.remove("saindo")));
})();
