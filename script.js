(function () {
  // Icone pixel disegnate a codice: una griglia 24x24 di quadratini
  var N = 24;

  function pixels(test) {
    var rects = "";
    for (var y = 0; y < N; y++) {
      for (var x = 0; x < N; x++) {
        if (test(x + 0.5, y + 0.5)) rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
      }
    }
    return '<svg viewBox="0 0 ' + N + ' ' + N + '" shape-rendering="crispEdges" fill="#1A1A1A" aria-hidden="true">' + rects + '</svg>';
  }

  // Distanza da un rettangolo arrotondato (per i contorni)
  function roundBox(px, py, hx, hy, r) {
    var qx = Math.abs(px) - hx + r, qy = Math.abs(py) - hy + r;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
  }

  var icons = {
    // Instagram: quadrato arrotondato, cerchio al centro, puntino in alto a destra
    ig: pixels(function (x, y) {
      var px = x - 12, py = y - 12;
      var outer = roundBox(px, py, 10.5, 10.5, 5) <= 0;
      var inner = roundBox(px, py, 8.5, 8.5, 3) <= 0;
      if (outer && !inner) return true;
      var d = Math.hypot(px, py);
      if (d >= 3.5 && d <= 5.5) return true;
      return Math.hypot(x - 17.5, y - 6.5) <= 1.4;
    }),
    // Facebook: la "f" pixel
    fb: pixels(function (x, y) {
      var stem = x >= 10 && x <= 13.5 && y >= 7 && y <= 21;
      var hook = x >= 13 && x <= 18 && y >= 4.5 && y <= 8;
      var bar = x >= 8 && x <= 16.5 && y >= 12 && y <= 15.5;
      return stem || hook || bar;
    }),
    // TikTok: la nota musicale pixel
    tt: pixels(function (x, y) {
      var head = Math.hypot(x - 10.5, y - 17) <= 4.8;
      var stem = x >= 13 && x <= 16.5 && y >= 3 && y <= 17.5;
      var flag = x >= 13 && x <= 19 && y >= 3 && y <= 6.5;
      return head || stem || flag;
    })
  };

  document.querySelectorAll("[data-icon]").forEach(function (el) {
    el.innerHTML = icons[el.getAttribute("data-icon")] || "";
  });
})();
