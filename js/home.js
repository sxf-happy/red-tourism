/* ============================================================
   红途中国 · 首页数据渲染 home.js
   统计数字 / 精选景点 / 资讯外链 / ECharts 图表（含CSS降级）
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {

    /* 首页背景音乐：点击悬浮按钮播放/暂停（浏览器要求用户交互后才能出声） */
    var musicFab = document.getElementById("musicFab");
    var bgMusic = document.getElementById("bgMusic");
    if (musicFab && bgMusic) {
      musicFab.addEventListener("click", function () {
        if (bgMusic.paused) {
          bgMusic.play().then(function () {
            musicFab.classList.add("playing");
            musicFab.setAttribute("aria-label", "暂停背景音乐");
          }).catch(function () {});
        } else {
          bgMusic.pause();
          musicFab.classList.remove("playing");
          musicFab.setAttribute("aria-label", "播放背景音乐");
        }
      });
    }

    /* 数字滚动 */
    function animateCounters(scope) {
      scope.querySelectorAll("[data-count]").forEach(function (el) {
        var target = parseFloat(el.dataset.count);
        var decimals = parseInt(el.dataset.decimals || "0", 10);
        var duration = 1600;
        var start = null;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toLocaleString("zh-CN", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
          });
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }

    /* 统计数据 */
    var statsGrid = document.getElementById("statsGrid");
    if (statsGrid && typeof STATS !== "undefined") {
      statsGrid.innerHTML = STATS.map(function (s) {
        return '<div class="stat-item">' +
          '<div class="num"><span data-count="' + s.value + '" data-decimals="' + (s.decimals || 0) + '">0</span><small>' + s.suffix + '</small></div>' +
          '<div class="label">' + s.label + '</div>' +
          '</div>';
      }).join("");
      animateCounters(statsGrid);
    }

    /* 景点卡片（有图显示图片，hover 放大 + 遮罩；点击进入详情页） */
    function spotCard(s) {
      var tags = s.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join("");
      var img = s.image ? '<img class="cover-img" src="' + s.image + '" alt="' + s.name + '" loading="lazy">' : "";
      return '<a class="spot-card" href="detail.html?id=' + s.id + '">' +
        '<div class="spot-cover region-' + s.region + '">' +
          img +
          '<span class="cover-region">' + s.province + ' · ' + s.city + '</span>' +
          '<span class="cover-hot">热度 ' + s.hot + '</span>' +
          '<span class="cover-name">' + s.name + '</span>' +
          '<span class="cover-mask"><span class="mask-btn">查看详情</span></span>' +
        '</div>' +
        '<div class="spot-body">' +
          '<h3>' + s.name + '</h3>' +
          '<div class="spot-meta">' + s.type + ' · ' + s.period + '</div>' +
          '<p>' + s.desc + '</p>' +
          '<div class="spot-tags">' + tags + '</div>' +
        '</div>' +
      '</a>';
    }

    var featured = document.getElementById("featuredSpots");
    if (featured && typeof SPOTS !== "undefined") {
      var top = SPOTS.slice().sort(function (a, b) { return b.hot - a.hot; }).slice(0, 8);
      featured.innerHTML = top.map(spotCard).join("");
    }

    /* 资讯卡片：真实新闻外链，新窗口打开 */
    function newsCard(n) {
      var d = n.date.split("-");
      return '<a class="news-card" href="' + n.url + '" target="_blank" rel="noopener noreferrer">' +
        '<div class="news-date"><span class="day">' + d[2] + '</span><span class="ym">' + d[0] + '-' + d[1] + '</span></div>' +
        '<h3>' + n.title + '</h3>' +
        '<p>' + n.summary + '</p>' +
        '<span class="news-more">阅读原文 · ' + (n.source || "权威媒体") + ' ↗</span>' +
      '</a>';
    }

    var newsBox = document.getElementById("featuredNews");
    if (newsBox && typeof NEWS !== "undefined") {
      newsBox.innerHTML = NEWS.slice(0, 3).map(newsCard).join("");
    }

    /* 图表：ECharts 优先，失败时 CSS 条形图降级 */
    function cssFallback(lineEl, barEl) {
      if (lineEl) {
        lineEl.innerHTML = '<div class="css-bars">' +
          [["2022", 8.2], ["2023", 9.5], ["2024", 10.8], ["2025", 12.1], ["2026", 12.8]]
            .map(function (r) {
              return '<div class="css-bar-row"><span>' + r[0] + '</span>' +
                '<div class="css-bar-track"><div class="css-bar-fill" data-w="' + (r[1] / 13 * 100) + '"></div></div>' +
                '<span class="css-bar-val">' + r[1] + '</span></div>';
            }).join("") + '</div>';
      }
      if (barEl) {
        barEl.innerHTML = '<div class="css-bars">' +
          [["华东", 27], ["华北", 24], ["华中", 22], ["西南", 19], ["西北", 17], ["东北", 15]]
            .map(function (r) {
              return '<div class="css-bar-row"><span>' + r[0] + '</span>' +
                '<div class="css-bar-track"><div class="css-bar-fill" data-w="' + (r[1] / 27 * 100) + '"></div></div>' +
                '<span class="css-bar-val">' + r[1] + '</span></div>';
            }).join("") + '</div>';
      }
      document.querySelectorAll(".css-bar-fill").forEach(function (el) {
        setTimeout(function () { el.style.width = el.dataset.w + "%"; }, 100);
      });
    }

    var lineEl = document.getElementById("lineChart");
    var barEl = document.getElementById("barChart");

    if (typeof echarts === "undefined" || !lineEl || !barEl) {
      cssFallback(lineEl, barEl);
      return;
    }

    var lineChart = echarts.init(lineEl);
    lineChart.setOption({
      grid: { left: 50, right: 24, top: 36, bottom: 36 },
      tooltip: { trigger: "axis", valueFormatter: function (v) { return v + " 亿人次"; } },
      xAxis: {
        type: "category", boundaryGap: false,
        data: ["2022", "2023", "2024", "2025", "2026"],
        axisLine: { lineStyle: { color: "#d8cbb6" } },
        axisLabel: { color: "#6f655b" }
      },
      yAxis: {
        type: "value", name: "亿人次",
        nameTextStyle: { color: "#9a8f82" },
        splitLine: { lineStyle: { color: "#efe7d8" } },
        axisLabel: { color: "#9a8f82" }
      },
      series: [{
        name: "接待人次", type: "line", smooth: true, symbolSize: 8,
        data: [8.2, 9.5, 10.8, 12.1, 12.8],
        lineStyle: { width: 3, color: "#b02a2a" },
        itemStyle: { color: "#b02a2a" },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: "rgba(176,42,42,.28)" },
            { offset: 1, color: "rgba(176,42,42,.02)" }
          ])
        }
      }]
    });

    var barChart = echarts.init(barEl);
    barChart.setOption({
      grid: { left: 50, right: 30, top: 30, bottom: 36 },
      tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
      xAxis: {
        type: "category",
        data: ["华东", "华北", "华中", "西南", "西北", "东北"],
        axisLine: { lineStyle: { color: "#d8cbb6" } },
        axisLabel: { color: "#6f655b" }
      },
      yAxis: {
        type: "value", name: "处",
        nameTextStyle: { color: "#9a8f82" },
        splitLine: { lineStyle: { color: "#efe7d8" } },
        axisLabel: { color: "#9a8f82" }
      },
      series: [{
        type: "bar", barWidth: "46%",
        data: [27, 24, 22, 19, 17, 15],
        itemStyle: {
          borderRadius: [6, 6, 0, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: "#c8a24b" },
            { offset: 1, color: "#b02a2a" }
          ])
        },
        label: { show: true, position: "top", color: "#8f1f1f", fontWeight: 600 }
      }]
    });

    window.addEventListener("resize", function () {
      lineChart.resize();
      barChart.resize();
    });
  });
})();
