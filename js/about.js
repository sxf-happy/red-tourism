/* ============================================================
   红途中国 · 关于我们 about.js
   主题关注度饼图 / 表单选项卡 / 景点线索表 / 内容反馈表
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {

    /* 饼图：各内容板块访问占比 */
    var pieEl = document.getElementById("pieChart");
    if (pieEl && typeof echarts !== "undefined") {
      var pie = echarts.init(pieEl);
      pie.setOption({
        tooltip: { trigger: "item", formatter: "{b}<br/>占比：{d}%" },
        legend: { bottom: 0, textStyle: { color: "#6f655b" }, itemWidth: 14, itemHeight: 10 },
        color: ["#b02a2a", "#c8a24b", "#8f1f1f", "#d97742", "#9a6a24"],
        series: [{
          name: "访问占比",
          type: "pie",
          radius: ["38%", "66%"],
          center: ["50%", "44%"],
          avoidLabelOverlap: true,
          itemStyle: { borderColor: "#fffdf8", borderWidth: 2 },
          label: { formatter: "{b}\n{d}%", color: "#6f655b", fontSize: 12 },
          data: [
            { value: 30, name: "景点查询" },
            { value: 24, name: "红色故事" },
            { value: 18, name: "推荐线路" },
            { value: 16, name: "资讯阅读" },
            { value: 12, name: "线索反馈" }
          ]
        }]
      });
      window.addEventListener("resize", function () { pie.resize(); });
    }

    /* ---------- 表单选项卡 ---------- */
    var tabs = document.querySelectorAll(".form-tab");
    var panels = document.querySelectorAll(".form-panel");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var target = tab.dataset.tab;
        tabs.forEach(function (t) { t.classList.toggle("active", t === tab); });
        panels.forEach(function (p) {
          p.classList.toggle("active", p.id === "panel-" + target);
        });
      });
    });

    /* ---------- 通用校验 ---------- */
    function setError(form, field, msg) {
      var group = field.closest(".form-group");
      if (!group) return;
      group.classList.toggle("invalid", !!msg);
      var errorEl = group.querySelector(".error-msg");
      if (errorEl) errorEl.textContent = msg || "";
    }

    function isPhone(v) { return /^1[3-9]\d{9}$/.test(v); }
    function isEmail(v) { return /^[\w.+-]+@[\w-]+\.[\w.]+$/.test(v); }

    function bindLiveValidate(form, rules) {
      Object.keys(rules).forEach(function (name) {
        var field = form.elements[name];
        if (!field) return;
        var evt = field.tagName === "SELECT" ? "change" : "blur";
        field.addEventListener(evt, function () {
          setError(form, field, rules[name](field.value.trim()));
        });
      });
    }

    function showSuccess(form, successBox) {
      form.style.display = "none";
      successBox.classList.add("show");
    }

    function resetForm(form, successBox, resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        form.style.display = "";
        successBox.classList.remove("show");
        form.querySelectorAll(".form-group.invalid").forEach(function (g) { g.classList.remove("invalid"); });
      });
    }

    /* ---------- 红色景点线索推荐表 ---------- */
    var spotForm = document.getElementById("spotForm");
    var spotSuccess = document.getElementById("spotSuccess");
    if (spotForm) {
      var spotRules = {
        spotName: function (v) {
          if (!v) return "请输入景点名称";
          if (v.length < 2) return "景点名称至少 2 个字符";
          return "";
        },
        spotRegion: function (v) { return v ? "" : "请选择所在地区"; },
        spotSource: function (v) { return v ? "" : "请选择线索来源"; },
        spotReason: function (v) {
          if (!v) return "请填写推荐理由";
          if (v.length < 10) return "推荐理由至少 10 个字";
          return "";
        },
        spotPhone: function (v) {
          if (v && !isPhone(v)) return "请输入正确的 11 位手机号";
          return "";
        }
      };
      bindLiveValidate(spotForm, spotRules);

      spotForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var ok = true;
        Object.keys(spotRules).forEach(function (name) {
          var field = spotForm.elements[name];
          var msg = spotRules[name](field.value.trim());
          setError(spotForm, field, msg);
          if (msg) ok = false;
        });
        if (!ok) {
          var firstInvalid = spotForm.querySelector(".form-group.invalid input, .form-group.invalid select, .form-group.invalid textarea");
          if (firstInvalid) firstInvalid.focus();
          return;
        }
        showSuccess(spotForm, spotSuccess);
      });
      resetForm(spotForm, spotSuccess, document.getElementById("spotReset"));
    }

    /* ---------- 网站内容反馈表 ---------- */
    var fbForm = document.getElementById("feedbackForm");
    var fbSuccess = document.getElementById("feedbackSuccess");
    if (fbForm) {
      var fbRules = {
        fbTitle: function (v) {
          if (!v) return "请输入反馈标题";
          if (v.length < 2) return "标题至少 2 个字符";
          return "";
        },
        fbContent: function (v) {
          if (!v) return "请填写详细内容";
          if (v.length < 10) return "详细内容至少 10 个字";
          return "";
        },
        fbContact: function (v) {
          if (v && !isPhone(v) && !isEmail(v)) return "请输入正确的手机号或邮箱";
          return "";
        }
      };
      bindLiveValidate(fbForm, fbRules);

      fbForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var ok = true;

        var typeChecked = fbForm.querySelector('input[name="fbType"]:checked');
        var typeError = document.getElementById("fbTypeError");
        if (!typeChecked) {
          if (typeError) typeError.textContent = "请选择反馈类型";
          ok = false;
        } else if (typeError) {
          typeError.textContent = "";
        }

        Object.keys(fbRules).forEach(function (name) {
          var field = fbForm.elements[name];
          var msg = fbRules[name](field.value.trim());
          setError(fbForm, field, msg);
          if (msg) ok = false;
        });

        if (!ok) {
          var firstInvalid = fbForm.querySelector(".form-group.invalid input, .form-group.invalid textarea");
          if (firstInvalid) firstInvalid.focus();
          return;
        }
        showSuccess(fbForm, fbSuccess);
      });
      resetForm(fbForm, fbSuccess, document.getElementById("feedbackReset"));
    }
  });
})();
