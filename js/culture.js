/* ============================================================
   红途中国 · 红色文化 culture.js
   历史时间线 / 精神谱系 / 视频占位提示
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {

    /* 时间线 */
    var timeline = document.getElementById("timeline");
    if (timeline && typeof TIMELINE !== "undefined") {
      timeline.innerHTML = TIMELINE.map(function (t) {
        return '<div class="tl-item reveal visible">' +
          '<div class="tl-year">' + t.year + "</div>" +
          '<div class="tl-card"><h3>' + t.title + "</h3><p>" + t.desc + "</p></div>" +
        "</div>";
      }).join("");
    }

    /* 精神谱系 */
    var spiritGrid = document.getElementById("spiritGrid");
    if (spiritGrid && typeof SPIRITS !== "undefined") {
      spiritGrid.innerHTML = SPIRITS.map(function (s) {
        return '<div class="spirit-card reveal visible"><h3>' + s.name + "</h3><p>" + s.desc + "</p></div>";
      }).join("");
    }

    /* 宣传片：点击封面后加载本地 promo.mp4 */
    var videoBox = document.getElementById("videoBox");
    var toast = document.getElementById("toast");
    var toastTimer = null;

    function showToast(msg) {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2600);
    }

    if (videoBox) {
      function playPromo() {
        var video = document.createElement("video");
        video.src = "media/video/promo.mp4";
        video.poster = "images/about/flag.jpg";
        video.controls = true;
        video.autoplay = true;
        video.setAttribute("playsinline", "");
        video.style.width = "100%";
        video.style.height = "100%";
        video.style.objectFit = "cover";
        /* 点击播放/暂停等控制条时不冒泡，避免播放器被重建 */
        video.addEventListener("click", function (e) { e.stopPropagation(); });
        video.addEventListener("error", function () {
          showToast("宣传片加载失败，请确认 media/video/promo.mp4 已随项目提供。");
        });
        videoBox.innerHTML = "";
        videoBox.appendChild(video);
        video.play().catch(function () {
          /* 浏览器拦截自动播放时，用户可直接点击播放器的播放键 */
        });
      }
      videoBox.addEventListener("click", playPromo);
      videoBox.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); playPromo(); }
      });
    }
  });
})();
