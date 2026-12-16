/* ============================================================
   红途中国 · 红色故事 stories.js
   故事卡片（配图 + “阅读全文”超链接到独立详情页）
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var grid = document.getElementById("storyGrid");
    if (!grid || typeof STORIES === "undefined") return;

    function cardHTML(st) {
      var tags = (st.tags || []).map(function (t) {
        return '<span class="tag">' + t + "</span>";
      }).join("");

      var cover = st.image
        ? '<a class="story-cover" href="story-detail.html?id=' + st.id +
          '" aria-label="阅读《' + st.title + '》">' +
          '<img src="' + st.image + '" alt="' + st.title + '" loading="lazy"></a>'
        : '<a class="story-cover story-cover-fallback" href="story-detail.html?id=' + st.id + '">' +
          "<span>" + st.period + "</span></a>";

      return '<article class="story-card">' +
        cover +
        '<div class="story-card-body">' +
          '<div class="story-card-top">' +
            '<span class="story-period">' + st.period + "</span>" +
            '<span class="story-place">📍 ' + st.place + "</span>" +
          "</div>" +
          "<h3>" + st.title + "</h3>" +
          "<p>" + st.summary + "</p>" +
          '<div class="story-card-foot">' + tags +
            '<a class="story-read" href="story-detail.html?id=' + st.id + '">阅读全文 →</a>' +
          "</div>" +
        "</div>" +
      "</article>";
    }

    grid.innerHTML = STORIES.map(cardHTML).join("");
  });
})();
