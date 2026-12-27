(async boot => {
  const {signal, stop, paper} = boot;
  const until = type => new Promise(resolve =>
    document.addEventListener(type, resolve, {once:true, signal}));
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  try {
    if (document.readyState != "complete" && !document.querySelector(".site-nav.js"))
      await until("DOMContentLoaded");
    if (signal.aborted || scrollY || location.hash) return stop();
    const photo = document.querySelector(".hero-shot img");
    const ready = photo.decode();
    ready.catch(boot.stop);
    await boot.ink.decode();
    if (signal.aborted) return;
    clearTimeout(boot.blank);
    const layer = boot.layer = document.createElement("div");
    layer.id = "draft";
    layer.inert = true;
    layer.setAttribute("aria-hidden","true");
    const roll = layer.appendChild(document.createElement("div"));
    const sheet = roll.appendChild(document.createElement("div"));
    roll.className = "roll";
    sheet.className = "sheet";
    const copy = document.createElement("template");
    copy.innerHTML = [".site-nav",".hero","#tours"].map(q => document.querySelector(q).outerHTML).join("");
    for (const node of copy.content.querySelectorAll("[id]")) node.removeAttribute("id");
    for (const img of copy.content.querySelectorAll("img")) img.replaceWith(document.createElement("i"));
    sheet.append(copy.content);
    paper.textContent = `
#draft {
  --blue:color-mix(in srgb,var(--action) 76%,var(--highlight));
  --rule:color-mix(in srgb,var(--highlight) 22%,transparent);
  --arc:clamp(7px,1.2vw,22px);
  --lead:calc(var(--arc) + 5px);
  position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:99;
  transition:opacity .15s;
}
#draft * {
  color:var(--blue);border-color:var(--blue);background:none;
  box-shadow:none;transition:none;pointer-events:none;
}
#draft .roll {
  position:absolute;inset:calc(-1 * var(--lead)) 0 0;overflow:hidden;
  border-radius:50% 50% 0 0 / var(--arc) var(--arc) 0 0;
  --travel:calc(100% + 70px);
}
#draft .sheet {
  position:absolute;inset:0;padding-top:var(--lead);overflow:hidden;
  background:linear-gradient(90deg,var(--rule) 1px,transparent 1px) center top/24px 24px,
    linear-gradient(var(--rule) 1px,transparent 1px) center top/24px 24px var(--bg);
  --travel:calc(-100% - 70px);
}
#draft h1,#draft h2 {
  color:transparent;-webkit-text-stroke:1px var(--action);
}
#draft h2 {-webkit-text-stroke-width:.75px}
#draft :is(.menu,.contact-btn,.hero-label,.btn) {background:var(--bg)}
@media(min-width:70.01em){
  #draft .hero-shot::before {
    inset:-6px auto -6px -40px;width:32px;opacity:.56;
    background:linear-gradient(currentColor,currentColor) 8px center/1px 100% no-repeat,
      linear-gradient(currentColor,currentColor) left 5px/100% 1px no-repeat,
      linear-gradient(currentColor,currentColor) left bottom 5px/100% 1px no-repeat,
      linear-gradient(135deg,transparent 45%,currentColor 46% 54%,transparent 55%) 3px top/11px 11px no-repeat,
      linear-gradient(135deg,transparent 45%,currentColor 46% 54%,transparent 55%) 3px bottom/11px 11px no-repeat
  }
}
#draft .hero-shot::after {
  border:1px solid var(--blue);border-image:none;border-radius:5px;
  inset:calc(var(--frame) - 1px);clip-path:none
}
#draft i {
  display:block;width:100%;aspect-ratio:16/9;background:var(--action);
  mask:url("${boot.ink.src}") top left/100% auto no-repeat;
}
#draft .hero-shot i {clip-path:inset(8px round 4px)}
#draft .work-media i {aspect-ratio:3/2;mask-size:300% auto;mask-position:0 var(--row,71.68%)}
#draft .work-card:nth-child(2) i {mask-position:50% var(--row,71.68%)}
#draft .work-card:nth-child(3) i {mask-position:100% var(--row,71.68%)}
#draft .work-card:nth-child(4) i {mask-position:0 100%}
#draft .work-card:nth-child(5) i {mask-position:50% 100%}
@media(max-width:36em){
  #draft {--row:0%}
  #draft .hero-shot i {clip-path:inset(3px round 3px);mask-size:300% auto;mask-position:100% 86.486%}
  #draft .hero-shot::after {inset:3px 3px auto;width:auto;border-radius:3px}
}
@media print,(prefers-reduced-motion:reduce){#draft{display:none}}
#draft.run .roll {
  box-shadow:0 -1px 0 var(--surface),0 -4px 6px var(--highlight),
    0 -12px 22px var(--highlight),0 -28px 45px var(--accent-soft);
}
#draft.run :is(.roll,.sheet) {animation:unroll var(--time) cubic-bezier(.32,.245,.67,.62) both}
@keyframes unroll {to {transform:translateY(var(--travel))}}
`;
    document.body.append(layer);
    const hold = Math.min(400, Math.max(260, boot.end - performance.now() - 1420));
    await Promise.all([ready, wait(hold), boot.visible]);
    while (document.hidden) await until("visibilitychange");
    if (signal.aborted || scrollY || location.hash || localStorage.getItem("studioIntro")) return stop();
    const left = boot.end - performance.now();
    if (left < 1360) return stop(true);
    layer.style.setProperty("--time", Math.min(1650, left - 60) + "ms");
    localStorage.setItem("studioIntro","1");
    clearTimeout(boot.timer);
    boot.timer = setTimeout(stop, left);
    roll.onanimationend = () => stop();
    layer.className = "run";
  } catch { boot.stop(true) }
})(document.currentScript);
