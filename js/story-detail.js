/* ============================================================
   红途中国 · 红色故事详情 story-detail.js
   读取 ?id= 渲染故事全文、信息侧栏与更多故事
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var params = new URLSearchParams(window.location.search);
    var id = parseInt(params.get("id"), 10);
    var st = (typeof STORIES !== "undefined")
      ? STORIES.find(function (x) { return x.id === id; })
      : null;

    var titleEl = document.getElementById("dTitle");
    var bodyEl = document.getElementById("dBody");

    if (!st) {
      titleEl.textContent = "未找到该故事";
      bodyEl.innerHTML = '<p class="related-empty">故事不存在或链接有误，请返回故事列表重新选择。</p>';
      return;
    }

    document.title = st.title + " · 红途中国";

    var heroImg = document.getElementById("detailHeroImg");
    if (st.image) {
      heroImg.style.backgroundImage = 'url("' + st.image + '")';
      heroImg.classList.add("has-img");
    }

    document.getElementById("crumbName").textContent = st.title;
    titleEl.textContent = st.title;

    document.getElementById("dMeta").innerHTML =
      "<span>🕰 " + st.period + "</span>" +
      "<span>📍 " + st.place + "</span>";

    document.getElementById("dTags").innerHTML = (st.tags || []).map(function (t) {
      return '<span class="tag">' + t + "</span>";
    }).join("");

    bodyEl.innerHTML = st.body.map(function (p) {
      return "<p>" + p + "</p>";
    }).join("");

    document.getElementById("dInfo").innerHTML =
      "<li><span>历史时期</span><b>" + st.period + "</b></li>" +
      "<li><span>发生地点</span><b>" + st.place + "</b></li>" +
      "<li><span>故事标签</span><b>" + (st.tags || []).join("、") + "</b></li>";

    var more = STORIES.filter(function (x) { return x.id !== st.id; });
    document.getElementById("relatedList").innerHTML = more.map(function (x) {
      return '<a class="related-item" href="story-detail.html?id=' + x.id + '">' +
        '<span class="related-name">' + x.title + "</span>" +
        '<span class="related-meta">' + x.period + " · " + x.place + "</span>" +
        "</a>";
    }).join("");

    var searchBtn = document.getElementById("baiduSearch");
    if (searchBtn) {
      searchBtn.href = "https://www.baidu.com/s?wd=" +
        encodeURIComponent(st.title + " 红色故事");
    }

    window.scrollTo(0, 0);
  });
})();
