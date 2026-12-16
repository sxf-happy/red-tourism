/* ============================================================
   红途中国 · 公共交互 main.js
   导航吸顶 / 移动端菜单 / 下拉 / 返回顶部 / 滚动淡入 / 数字滚动
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var header = document.querySelector(".site-header");
    var backTop = document.querySelector(".back-top");
    var navToggle = document.querySelector(".nav-toggle");
    var navMenu = document.querySelector(".nav-menu");

    /* 滚动：导航阴影 + 返回顶部 */
    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle("scrolled", y > 10);
      if (backTop) backTop.classList.toggle("show", y > 400);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    /* 移动端汉堡菜单 + 下拉展开 */
    if (navToggle && navMenu) {
      navToggle.addEventListener("click", function () {
        navToggle.classList.toggle("open");
        navMenu.classList.toggle("open");
      });

      navMenu.querySelectorAll(".has-dropdown > a").forEach(function (a) {
        a.addEventListener("click", function (e) {
          if (window.innerWidth <= 992) {
            e.preventDefault();
            a.parentElement.classList.toggle("open");
          }
        });
      });

      navMenu.querySelectorAll("a").forEach(function (a) {
        if (!a.parentElement.classList.contains("has-dropdown")) {
          a.addEventListener("click", function () {
            navToggle.classList.remove("open");
            navMenu.classList.remove("open");
          });
        }
      });
    }

    /* 当前页导航高亮 */
    var page = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-menu > li > a").forEach(function (a) {
      var href = (a.getAttribute("href") || "").split("?")[0];
      if (href === page) a.classList.add("active");
    });

    /* 滚动进入视口淡入 */
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("visible"); });
    }

    /* 数字滚动 */
    var counters = document.querySelectorAll("[data-count]");
    if (counters.length) {
      var runCounter = function (el) {
        var target = parseFloat(el.dataset.count);
        var decimals = parseInt(el.dataset.decimals || "0", 10);
        var duration = 1600;
        var start = null;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          var val = target * eased;
          el.textContent = val.toLocaleString("zh-CN", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
          });
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      };
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            runCounter(en.target);
            cio.unobserve(en.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { cio.observe(el); });
    }

    /* 页脚年份 */
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  });
})();
