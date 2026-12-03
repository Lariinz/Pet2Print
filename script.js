
(function () {
  var N = 24;

  function pixels(test) {
    var rects = "";
    for (var y = 0; y < N; y++) {
      for (var x = 0; x < N; x++) {
        if (test(x + 0.5, y + 0.5)) {
          rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
        }
      }
    }
    return '<svg viewBox="0 0 ' + N + ' ' + N + '" shape-rendering="crispEdges" fill="#1A1A1A" aria-hidden="true">' + rects + '</svg>';
  }

  function roundBox(px, py, hx, hy, r) {
    var qx = Math.abs(px) - hx + r;
    var qy = Math.abs(py) - hy + r;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) +
      Math.min(Math.max(qx, qy), 0) - r;
  }

  var icons = {

    ig: pixels(function (x, y) {
      var px = x - 12;
      var py = y - 12;

      var outer = roundBox(px, py, 10.5, 10.5, 5) <= 0;
      var inner = roundBox(px, py, 8.5, 8.5, 3) <= 0;

      if (outer && !inner) return true;

      var d = Math.hypot(px, py);

      if (d >= 3.5 && d <= 5.5) return true;

      return Math.hypot(x - 17.5, y - 6.5) <= 1.4;
    }),

    fb: pixels(function (x, y) {
      var stem = x >= 10 && x <= 13.5 && y >= 7 && y <= 21;
      var hook = x >= 13 && x <= 18 && y >= 4.5 && y <= 8;
      var bar = x >= 8 && x <= 16.5 && y >= 12 && y <= 15.5;

      return stem || hook || bar;
    }),

    tt: pixels(function (x, y) {
      var head = Math.hypot(x - 10.5, y - 17) <= 4.8;
      var stem = x >= 13 && x <= 16.5 && y >= 3 && y <= 17.5;
      var flag = x >= 13 && x <= 19 && y >= 3 && y <= 6.5;

      return head || stem || flag;
    }),

    angry: pixels(function (x, y) {
      var cx = x - 12;
      var cy = y - 12;
      var d = Math.hypot(cx, cy);

      if (d >= 8.5 && d <= 10.5) return true;

      var leftEye =
        x >= 7 && x <= 9 &&
        y >= 10 && y <= 12;

      var rightEye =
        x >= 15 && x <= 17 &&
        y >= 10 && y <= 12;

      if (leftEye || rightEye) return true;

      var leftBrow =
        x >= 6 && x <= 10 &&
        y >= 6 && y <= 8 &&
        y >= 8 - (x - 6) * 0.5;

      var rightBrow =
        x >= 14 && x <= 18 &&
        y >= 6 && y <= 8 &&
        y >= 6 + (x - 14) * 0.5;

      if (leftBrow || rightBrow) return true;

      var mouthMap = [
        "0111110",
        "1100011",
        "1100011"
      ];

      var mx0 = 9;
      var my0 = 16;
      var ix = Math.floor(x) - mx0;
      var iy = Math.floor(y) - my0;

      var mouth =
        iy >= 0 &&
        iy < mouthMap.length &&
        ix >= 0 &&
        ix < mouthMap[iy].length &&
        mouthMap[iy][ix] === "1";

      if (mouth) return true;

      return false;
    })
  };

  document.querySelectorAll("[data-icon]").forEach(function (el) {
    el.innerHTML = icons[el.getAttribute("data-icon")] || "";
  });

  var angryFaceContainer = document.getElementById("angryFace");

  if (angryFaceContainer) {
    angryFaceContainer.innerHTML = icons.angry;
  }

  var modal = document.getElementById("readModal");
  var closeBtn = document.getElementById("closeModal");

  var closeIcons = document.querySelectorAll(
    ".win:not(.modal-win) .btns span:last-child"
  );

  closeIcons.forEach(function (btn) {
    btn.style.cursor = "pointer";

    btn.addEventListener("click", function () {
      if (modal) {
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      if (modal) {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
      }
    });
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
      }
    });
  }

})();
