(async boot => {
  const {signal,stop} = boot;
  try {
    await boot.ready;
    if (signal.aborted || document.hidden || scrollY || location.hash || localStorage.getItem("studioIntro")) return stop();
    const left = boot.end - performance.now();
    if (left < 1255) return stop(true);
    const layer = boot.layer;
    layer.style.setProperty("--time",Math.min(1650,left - 55) + "ms");
    localStorage.setItem("studioIntro","1");
    clearTimeout(boot.timer);
    boot.timer = setTimeout(stop,left);
    layer.querySelector(".roll").onanimationend = () => stop();
    layer.classList.add("run");
  } catch { stop(true) }
})(document.currentScript);
