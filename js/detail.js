/* ============================================================
   红途中国 · 景点详情 detail.js
   根据 ?id= 渲染历史背景、看点、百度外链、同区域相关景点
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    if (typeof SPOTS === "undefined") return;

    var params = new URLSearchParams(location.search);
    var id = parseInt(params.get("id"), 10);
    var s = SPOTS.find(function (x) { return x.id === id; });

    var hero = document.getElementById("detailHero");
    var heroImg = document.getElementById("detailHeroImg");
    var titleEl = document.getElementById("dTitle");
    var crumb = document.getElementById("crumbName");
    var metaEl = document.getElementById("dMeta");
    var tagsEl = document.getElementById("dTags");
    var introEl = document.getElementById("dIntro");
    var hlEl = document.getElementById("dHighlights");
    var infoEl = document.getElementById("dInfo");
    var relatedEl = document.getElementById("relatedList");
    var baiduSearch = document.getElementById("baiduSearch");
    var baiduBaike = document.getElementById("baiduBaike");

    if (!s) {
      titleEl.textContent = "未找到该景点";
      introEl.textContent = "景点编号无效或已被移除，请返回列表重新选择。";
      hlEl.innerHTML = "";
      infoEl.innerHTML = "";
      relatedEl.innerHTML = "";
      baiduSearch.href = "https://www.baidu.com/";
      baiduBaike.href = "https://baike.baidu.com/";
      return;
    }

    document.title = s.name + " · 红途中国";
    crumb.textContent = s.name;
    titleEl.textContent = s.name;

    /* 头图：有图用图片，无图用区域渐变 */
    if (s.image) {
      heroImg.style.backgroundImage = 'url("' + s.image + '")';
      heroImg.classList.add("has-img");
    } else {
      heroImg.className = "detail-hero-img region-" + s.region;
    }

    metaEl.innerHTML =
      "<span>📍 " + s.province + " · " + s.city + "</span>" +
      "<span>🏷 " + s.type + "</span>" +
      "<span>🕰 " + s.period + "</span>" +
      "<span>🔥 热度 " + s.hot + "</span>";

    tagsEl.innerHTML = s.tags.map(function (t) {
      return '<span class="tag tag-gold">' + t + "</span>";
    }).join("");

    introEl.textContent = s.intro || s.desc;

    hlEl.innerHTML = (s.highlights || []).map(function (h) {
      return "<li><span class='hl-dot'></span>" + h + "</li>";
    }).join("");

    infoEl.innerHTML =
      "<li><span>所在地区</span><b>" + s.region + " · " + s.province + " " + s.city + "</b></li>" +
      "<li><span>历史时期</span><b>" + s.period + "</b></li>" +
      "<li><span>主题类型</span><b>" + s.type + "</b></li>" +
      "<li><span>关键词</span><b>" + s.tags.join("、") + "</b></li>" +
      "<li><span>热度指数</span><b>" + s.hot + " / 100</b></li>";

    /* 百度搜索与百科外链（新窗口） */
    var kw = encodeURIComponent(s.name);
    baiduSearch.href = "https://www.baidu.com/s?wd=" + kw;
    baiduBaike.href = "https://baike.baidu.com/search?word=" + kw;

    /* 同区域相关景点（最多 3 个，排除自己） */
    var related = SPOTS.filter(function (x) {
      return x.region === s.region && x.id !== s.id;
    }).slice(0, 3);

    if (related.length === 0) {
      relatedEl.innerHTML = '<p class="related-empty">该区域暂无其他推荐景点。</p>';
    } else {
      relatedEl.innerHTML = related.map(function (r) {
        return '<a class="related-item" href="detail.html?id=' + r.id + '">' +
          '<span class="related-name">' + r.name + "</span>" +
          '<span class="related-meta">' + r.province + " · " + r.type + "</span>" +
        "</a>";
      }).join("");
    }

    window.scrollTo(0, 0);
  });
})();
