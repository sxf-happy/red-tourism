/* ============================================================
   红途中国 · Banner 轮播 carousel.js
   预加载 / 交叉淡入淡出 / 箭头 / 圆点 / 进度条 / 悬停暂停 / 触摸滑动
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var car = document.getElementById("carousel");
    if (!car) return;

    var slides = Array.prototype.slice.call(car.querySelectorAll(".slide"));
    var dotsWrap = car.querySelector(".car-dots");
    var prevBtn = car.querySelector(".prev");
    var nextBtn = car.querySelector(".next");
    var progress = car.querySelector(".car-progress span");
    var current = 0;
    var timer = null;
    var INTERVAL = 3000;

    /* 预加载全部轮播图，避免首次切换时空白；加载失败则隐藏 img 露出渐变底 */
    slides.forEach(function (s) {
      var img = s.querySelector(".slide-img");
      if (!img) return;
      var pre = new Image();
      pre.src = img.src;
      img.addEventListener("error", function () {
        img.style.display = "none";
      });
    });

    /* 生成圆点 */
    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.setAttribute("aria-label", "切换到第 " + (i + 1) + " 张");
      if (i === 0) dot.className = "active";
      dot.addEventListener("click", function () {
        go(i);
        restart();
      });
      dotsWrap.appendChild(dot);
    });
    var dots = dotsWrap.querySelectorAll("button");

    function restartProgress() {
      if (!progress) return;
      progress.style.animation = "none";
      void progress.offsetWidth;
      progress.style.animation = "";
    }

    function go(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        var active = i === current;
        s.classList.toggle("active", active);
        if (active) {
          var img = s.querySelector(".slide-img");
          if (img && img.decode) {
            img.decode().catch(function () {});
          }
        }
      });
      dots.forEach(function (d, i) { d.classList.toggle("active", i === current); });
      restartProgress();
    }
    function next() { go(current + 1); }
    function prev() { go(current - 1); }

    function start() {
      stop();
      timer = setInterval(next, INTERVAL);
      restartProgress();
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      if (progress) progress.style.animationPlayState = "paused";
    }
    function resume() {
      if (timer) return;
      timer = setInterval(next, INTERVAL);
      if (progress) progress.style.animationPlayState = "running";
    }
    function restart() {
      stop();
      start();
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { prev(); restart(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { next(); restart(); });

    car.addEventListener("mouseenter", stop);
    car.addEventListener("mouseleave", resume);

    /* 触摸滑动（移动端） */
    var touchX = 0;
    car.addEventListener("touchstart", function (e) {
      touchX = e.touches[0].clientX;
    }, { passive: true });
    car.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 48) { dx < 0 ? next() : prev(); restart(); }
    }, { passive: true });

    /* 向下滚动提示：平滑滚动到下一板块 */
    var hint = car.querySelector(".scroll-hint");
    if (hint) {
      hint.addEventListener("click", function () {
        var hero = car.closest(".hero");
        var next = hero ? hero.nextElementSibling : null;
        if (next) next.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    start();
  });
})();
