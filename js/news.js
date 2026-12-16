/* ============================================================
   红途中国 · 文旅资讯 news.js
   分类 Tab / 关键词搜索 / 分页 / 真实新闻外链（新窗口打开）
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var tabsBox = document.getElementById("newsTabs");
    var listBox = document.getElementById("newsList");
    var searchInput = document.getElementById("newsSearch");
    var searchBtn = document.getElementById("searchBtn");
    var pagination = document.getElementById("newsPagination");
    if (!listBox || typeof NEWS === "undefined") return;

    var PAGE_SIZE = 6;
    var state = { cat: "全部", kw: "", page: 1 };

    /* 分类 Tab */
    var cats = ["全部"].concat(NEWS.map(function (n) { return n.cat; })
      .filter(function (v, i, arr) { return arr.indexOf(v) === i; }));
    tabsBox.innerHTML = cats.map(function (c, i) {
      return '<button class="' + (i === 0 ? "active" : "") + '" data-cat="' + c + '">' + c + "</button>";
    }).join("");

    function filtered() {
      var kw = state.kw.trim().toLowerCase();
      return NEWS.filter(function (n) {
        var okCat = state.cat === "全部" || n.cat === state.cat;
        var okKw = !kw || n.title.toLowerCase().indexOf(kw) > -1 || n.summary.toLowerCase().indexOf(kw) > -1;
        return okCat && okKw;
      });
    }

    function itemHTML(n) {
      var d = n.date.split("-");
      return '<a class="news-item" href="' + n.url + '" target="_blank" rel="noopener noreferrer">' +
        '<div class="news-date-box"><div class="d">' + d[2] + '</div><div class="ym">' + d[0] + "-" + d[1] + "</div></div>" +
        '<div class="news-main">' +
          "<h3>" + n.title + "</h3>" +
          "<p>" + n.summary + "</p>" +
          '<span class="news-source">来源：' + (n.source || "权威媒体") + " · 点击阅读原文 ↗</span>" +
        "</div>" +
        '<span class="tag tag-gold cat">' + n.cat + "</span>" +
      "</a>";
    }

    function render() {
      var data = filtered();
      var totalPages = Math.max(1, Math.ceil(data.length / PAGE_SIZE));
      if (state.page > totalPages) state.page = totalPages;

      if (data.length === 0) {
        listBox.innerHTML = '<div class="empty-tip">没有找到相关资讯，换个关键词试试。</div>';
        pagination.innerHTML = "";
        return;
      }

      var start = (state.page - 1) * PAGE_SIZE;
      listBox.innerHTML = data.slice(start, start + PAGE_SIZE).map(itemHTML).join("");

      var html = "";
      if (totalPages > 1) {
        html += '<button data-page="prev"' + (state.page === 1 ? " disabled" : "") + ">上一页</button>";
        for (var i = 1; i <= totalPages; i++) {
          html += '<button data-page="' + i + '" class="' + (i === state.page ? "active" : "") + '">' + i + "</button>";
        }
        html += '<button data-page="next"' + (state.page === totalPages ? " disabled" : "") + ">下一页</button>";
      }
      pagination.innerHTML = html;
    }

    /* Tab 切换 */
    tabsBox.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-cat]");
      if (!btn) return;
      tabsBox.querySelectorAll("button").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      state.cat = btn.dataset.cat;
      state.page = 1;
      render();
    });

    /* 搜索（防抖） */
    var timer = null;
    function doSearch() {
      state.kw = searchInput.value;
      state.page = 1;
      render();
    }
    searchInput.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(doSearch, 300);
    });
    searchBtn.addEventListener("click", doSearch);

    /* 分页 */
    pagination.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-page]");
      if (!btn || btn.disabled) return;
      var totalPages = Math.max(1, Math.ceil(filtered().length / PAGE_SIZE));
      if (btn.dataset.page === "prev") state.page = Math.max(1, state.page - 1);
      else if (btn.dataset.page === "next") state.page = Math.min(totalPages, state.page + 1);
      else state.page = parseInt(btn.dataset.page, 10);
      render();
      window.scrollTo({ top: document.querySelector(".search-bar").offsetTop - 100, behavior: "smooth" });
    });

    render();
  });
})();
