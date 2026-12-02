(function () {
  var LINKS = {
    "farmhouse-front.jpg": {
      spot: "foyer 1",
      yaw: -10,
      pitch: -6,
      mode: "",
      label: "View in 360"
    },
    "farmhouse-rear.jpg": {
      spot: "pool 2",
      yaw: 174.3,
      pitch: -4,
      mode: "",
      label: "View in 360"
    },
    "farmhouse-rear-dusk.jpg": {
      spot: "pool 2",
      yaw: 174.3,
      pitch: -4,
      mode: "dusk",
      label: "View in 360"
    },
    "farmhouse-pool.jpg": {
      spot: "pool 1",
      yaw: 46.6,
      pitch: -5,
      mode: "",
      label: "View in 360"
    },
    "farmhouse-kitchen-finishes.jpg": {
      spot: "kitchen 2",
      yaw: 71.9,
      pitch: -4,
      mode: "",
      label: "View this kitchen in 360 (finish A)"
    },
    "farmhouse-kitchen-finish-a.jpg": {
      spot: "kitchen 2",
      yaw: 71.9,
      pitch: -4,
      mode: "",
      label: "View in 360"
    },
    "farmhouse-kitchen-finish-b.jpg": {
      spot: "kitchen 2",
      yaw: 71.9,
      pitch: -4,
      mode: "",
      label: "View this kitchen in 360 (finish A)"
    },
    "farmhouse-living.jpg": {
      spot: "living 2",
      yaw: 95,
      pitch: -26,
      mode: "",
      label: "View in 360"
    },
    "farmhouse-kitchen.jpg": {
      spot: "kitchen 2",
      yaw: 71.9,
      pitch: -4,
      mode: "",
      label: "View in 360"
    },
    "farmhouse-kitchen-range.jpg": {
      spot: "kitchen 2",
      yaw: 106.5,
      pitch: -6.84,
      mode: "",
      label: "View in 360"
    },
    "farmhouse-dining.jpg": {
      spot: "dining 1",
      yaw: 20,
      pitch: -10,
      mode: "",
      label: "View in 360"
    },
    "farmhouse-primary-bedroom.jpg": {
      spot: "primary bed 1",
      yaw: -106,
      pitch: -5.14,
      mode: "",
      label: "View in 360"
    },
    "farmhouse-primary-bath.jpg": {
      spot: "primary bath 1",
      yaw: 45,
      pitch: -13.74,
      mode: "",
      label: "View in 360"
    },
    "farmhouse-primary-vanity.jpg": {
      spot: "primary bath 1",
      yaw: 149.5,
      pitch: -8,
      mode: "",
      label: "View in 360"
    },
    "farmhouse-fire-pit-dusk.jpg": {
      spot: "fire pit 1",
      yaw: 100,
      pitch: -30,
      mode: "dusk",
      label: "View in 360"
    },
    "farmhouse-deck-dusk.jpg": {
      spot: "deck 1",
      yaw: 75.4,
      pitch: -12,
      mode: "dusk",
      label: "View in 360"
    }
  };

  function fileOf(src) {
    var path = String(src || "").split("?")[0];
    var name = path.split("/").pop();
    return name.replace(/-card(?=\.)/, "");
  }

  function tourHref(link) {
    var url = "/tours/farmhouse/?spot=" + encodeURIComponent(link.spot) +
      "&yaw=" + encodeURIComponent(link.yaw) +
      "&pitch=" + encodeURIComponent(link.pitch);
    if (link.mode) url += "&mode=" + encodeURIComponent(link.mode);
    return url;
  }

  function badge(media) {
    if (!media || media.querySelector(".view360-badge")) return;
    var span = document.createElement("span");
    span.className = "view360-badge";
    span.setAttribute("aria-hidden", "true");
    span.textContent = "360";
    media.appendChild(span);
  }

  function mark(selector, mediaSelector) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), function (card) {
      var img = card.querySelector("img");
      if (!img) return;
      var link = LINKS[fileOf(img.getAttribute("src") || "")];
      if (!link) return;
      badge(card.querySelector(mediaSelector));
    });
  }

  mark(".render-card", ".render-media");
  mark(".gallery-tile", ".gallery-media");

  var button = document.getElementById("lb360");
  var photo = document.getElementById("lbImg");
  if (!button || !photo) return;

  function sync() {
    var link = LINKS[fileOf(photo.getAttribute("src") || "")];
    if (!link) {
      button.hidden = true;
      button.removeAttribute("href");
      button.textContent = "View in 360";
      return;
    }
    button.href = tourHref(link);
    button.textContent = link.label || "View in 360";
    button.hidden = false;
  }

  new MutationObserver(sync).observe(photo, { attributes: true, attributeFilter: ["src"] });
  sync();
})();
