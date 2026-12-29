function playIntro(layer, again, stop) {
  try {
    if (document.hidden || scrollY || location.hash ||
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        (!again && localStorage.getItem("studioIntro"))) return stop();
    const height = matchMedia("(pointer: coarse)").matches ? Math.max(innerHeight + 60,screen.height) : innerHeight;
    layer.style.setProperty("--distance",height + 70 + "px");
    layer.style.setProperty("--time","1650ms");
    if (!again) localStorage.setItem("studioIntro","1");
    layer.querySelector(".roll").onanimationend = stop;
    layer.classList.add("run");
  } catch { stop() }
}
