/* ============================================================
   红途中国 · 景点筛选 / 分页 filter.js
   卡片为 <a> 链接，点击进入 detail.html 详情页
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var grid = document.getElementById("spotGrid");
    var countEl = document.getElementById("resultCount");
    var pagination = document.getElementById("pagination");
    if (!grid || typeof SPOTS === "undefined") return;

    var PAGE_SIZE = 9;
    var state = { region: "全部", period: "全部", type: "全部", page: 1 };

    /* 支持导航下拉 ?region=华北 */
    var params = new URLSearchParams(location.search);
    if (params.get("region")) state.region = params.get("region");

    /* 时期兼容：建国初期并入新中国建设 */
    function matchPeriod(s, p) {
      if (p === "全部") return true;
      if (p === "新中国建设") return s.period === "新中国建设" || s.period === "建国初期";
      return s.period === p;
    }

    function getFiltered() {
      return SPOTS.filter(function (s) {
        return (state.region === "全部" || s.region === state.region) &&
               matchPeriod(s, state.period) &&
               (state.type === "全部" || s.type === state.type);
      });
    }

    function cardHTML(s) {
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
          '<div class="spot-foot"><span class="hot">热度 <b>' + s.hot + '</b></span>' +
          '<span class="tag tag-gold">查看详情</span></div>' +
        '</div>' +
      '</a>';
    }

    function render() {
      var list = getFiltered();
      var totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
      if (state.page > totalPages) state.page = totalPages;

      countEl.innerHTML = "共找到 <b>" + list.length + "</b> 个景点";

      if (list.length === 0) {
        grid.innerHTML = '<div class="empty-tip">没有符合条件的景点，请调整筛选条件。</div>';
      } else {
        var start = (state.page - 1) * PAGE_SIZE;
        grid.innerHTML = list.slice(start, start + PAGE_SIZE).map(cardHTML).join("");
      }
      renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
      if (totalPages <= 1) { pagination.innerHTML = ""; return; }
      var html = '<button data-page="prev"' + (state.page === 1 ? " disabled" : "") + '>上一页</button>';
      for (var i = 1; i <= totalPages; i++) {
        html += '<button data-page="' + i + '" class="' + (i === state.page ? "active" : "") + '">' + i + '</button>';
      }
      html += '<button data-page="next"' + (state.page === totalPages ? " disabled" : "") + '>下一页</button>';
      pagination.innerHTML = html;
    }

    /* 筛选按钮事件委托 */
    document.querySelectorAll(".filter-row").forEach(function (row) {
      var group = row.dataset.group;
      row.querySelectorAll(".filter-options button").forEach(function (btn) {
        btn.addEventListener("click", function () {
          row.querySelectorAll("button").forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
          state[group] = btn.dataset.value;
          state.page = 1;
          render();
        });
      });
    });

    /* 分页事件 */
    pagination.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-page]");
      if (!btn || btn.disabled) return;
      var totalPages = Math.max(1, Math.ceil(getFiltered().length / PAGE_SIZE));
      var p = btn.dataset.page;
      if (p === "prev") state.page = Math.max(1, state.page - 1);
      else if (p === "next") state.page = Math.min(totalPages, state.page + 1);
      else state.page = parseInt(p, 10);
      render();
      document.querySelector(".filter-panel").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    /* 初始化按钮高亮（URL 参数） */
    if (state.region !== "全部") {
      var regionRow = document.querySelector('.filter-row[data-group="region"]');
      if (regionRow) {
        regionRow.querySelectorAll("button").forEach(function (b) {
          b.classList.toggle("active", b.dataset.value === state.region);
        });
      }
    }

    render();
  });
})();
