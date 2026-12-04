(function () {
  var h = document.querySelector(".site-nav");
  if (!h) return;
  var b = h.querySelector(".menu");
  var br = h.querySelector(".brand");
  var ct = h.querySelector(".contact-btn");
  var nv = h.querySelector("nav");
  h.classList.add("js");

  function set(o) {
    h.classList.toggle("open", o);
    if (b) {
      b.setAttribute("aria-expanded", o);
      b.textContent = o ? "Close" : "Menu";
    }
  }

  if (b) {
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      set(!h.classList.contains("open"));
    });
  }
  h.querySelectorAll(".links a, .contact-btn").forEach(function (a) {
    a.addEventListener("click", function () { set(false); });
  });
  document.addEventListener("click", function (e) {
    if (!h.contains(e.target)) set(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && h.classList.contains("open")) {
      set(false);
      if (b) b.focus();
    }
  });

  function overlap(a, b) {
    return Math.abs(a.top - b.top) < 20 && a.right > b.left - 8 && a.left < b.right + 8;
  }

  function fit() {
    if (!br || !ct || !nv) return;
    h.classList.remove("stacked");
    var bR = br.getBoundingClientRect();
    var cR = ct.getBoundingClientRect();
    var nR = nv.getBoundingClientRect();
    if (overlap(bR, nR) || overlap(bR, cR) || overlap(nR, cR)) {
      h.classList.add("stacked");
    }
  }

  fit();
  window.addEventListener("resize", fit);
  if ("ResizeObserver" in window) {
    var ro = new ResizeObserver(fit);
    if (br) ro.observe(br);
    if (nv) ro.observe(nv);
    if (ct) ro.observe(ct);
  }
})();
