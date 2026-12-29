(async boot => {
  const {signal,stop} = boot;
  try {
    await boot.ready;
    if (!boot.start && !signal.aborted) await new Promise(resolve => { boot.draw = resolve });
    if (signal.aborted || document.hidden || scrollY || location.hash ||
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        (!boot.again && localStorage.getItem("studioIntro"))) return stop();
    const left = boot.end - performance.now();
    if (left < 655) return stop(true);
    const layer = boot.layer;
    const height = matchMedia("(pointer: coarse)").matches ? Math.max(innerHeight + 60,screen.height) : innerHeight;
    layer.style.setProperty("--distance",height + 70 + "px");
    layer.style.setProperty("--time",Math.min(1650,left - 55) + "ms");
    if (!boot.again) localStorage.setItem("studioIntro","1");
    clearTimeout(boot.timer);
    boot.timer = setTimeout(stop,left);
    layer.querySelector(".roll").onanimationend = () => stop();
    layer.classList.add("run");
  } catch { stop(true) }
})(document.currentScript);
