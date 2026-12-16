/* ============================================================
   红途中国 · 推荐线路 routes.js
   分类 Tab / 城市实景封面线路卡片 / 行程折叠面板（公益推荐，无价格）
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var tabsBox = document.getElementById("routeTabs");
    var listBox = document.getElementById("routeList");
    if (!tabsBox || !listBox || typeof ROUTES === "undefined") return;

    /* 每条线路对应城市的标志性实景照片 */
    var ROUTE_IMG = {
      1: "images/spots/spot-21.jpg", // 延安
      2: "images/spots/spot-8.jpg",  // 井冈山
      3: "images/spots/spot-18.jpg", // 遵义
      4: "images/spots/spot-3.jpg",   // 西柏坡
      5: "images/spots/spot-6.jpg",  // 嘉兴南湖红船
      6: "images/spots/spot-26.jpg"  // 丹东鸭绿江断桥
    };

    var currentTag = "全部";

    /* 生成分类 Tab */
    var tags = ["全部"].concat(ROUTES.map(function (r) { return r.tag; })
      .filter(function (v, i, arr) { return arr.indexOf(v) === i; }));

    tabsBox.innerHTML = tags.map(function (t, i) {
      return '<button class="' + (i === 0 ? "active" : "") + '" data-tag="' + t + '">' + t + "</button>";
    }).join("");

    function routeHTML(r) {
      var highlights = r.highlights.map(function (h) { return "<span>" + h + "</span>"; }).join("");
      var schedule = r.schedule.map(function (s) {
        return '<div class="acc-item">' +
          '<button class="acc-header" type="button">' +
            '<span class="acc-title"><span class="day-badge">' + s.d + "</span>" + s.t + "</span>" +
            '<span class="acc-arrow">▼</span>' +
          "</button>" +
          '<div class="acc-body"><div class="acc-inner">' + s.desc + "</div></div>" +
        "</div>";
      }).join("");

      var coverImg = ROUTE_IMG[r.id] || "";
      var cover =
        '<div class="route-cover">' +
          (coverImg
            ? '<img class="route-cover-img" src="' + coverImg + '" alt="' + r.title + '" loading="lazy">'
            : "") +
          '<div class="route-cover-mask"></div>' +
          '<span class="days">' + r.days + '<small>天</small></span>' +
          '<span class="region">' + r.region + "</span>" +
        "</div>";

      return '<article class="route-card reveal visible">' +
        '<div class="route-head">' +
          cover +
          '<div class="route-info">' +
            "<h3>" + r.title + "</h3>" +
            '<p class="summary">' + r.summary + "</p>" +
            '<div class="route-highlights">' + highlights + "</div>" +
            '<div class="route-meta">' +
              "<span>热度 " + r.hot + "</span>" +
              '<span class="tag tag-gold">' + r.tag + "</span>" +
            "</div>" +
          "</div>" +
          '<div class="route-action">' +
            '<span class="route-free">公益推荐 · 非商业预订</span>' +
            '<span class="route-tip">出行前请核实景区开放、门票与交通信息</span>' +
          "</div>" +
        "</div>" +
        '<div class="accordion">' + schedule + "</div>" +
      "</article>";
    }

    function render() {
      var data = currentTag === "全部" ? ROUTES : ROUTES.filter(function (r) { return r.tag === currentTag; });
      listBox.innerHTML = data.map(routeHTML).join("");
      bindAccordion();
    }

    /* 折叠面板 */
    function bindAccordion() {
      listBox.querySelectorAll(".acc-header").forEach(function (header) {
        header.addEventListener("click", function () {
          var item = header.parentElement;
          var body = item.querySelector(".acc-body");
          var isOpen = item.classList.contains("open");

          if (isOpen) {
            body.style.maxHeight = null;
            item.classList.remove("open");
          } else {
            body.style.maxHeight = body.scrollHeight + "px";
            item.classList.add("open");
          }
        });
      });
    }

    /* Tab 切换 */
    tabsBox.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-tag]");
      if (!btn) return;
      tabsBox.querySelectorAll("button").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      currentTag = btn.dataset.tag;
      render();
    });

    /* 窗口尺寸变化时重算展开高度 */
    window.addEventListener("resize", function () {
      listBox.querySelectorAll(".acc-item.open .acc-body").forEach(function (body) {
        body.style.maxHeight = body.scrollHeight + "px";
      });
    });

    render();
  });
})();
