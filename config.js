// =========================================================================
// CẤU HÌNH KẾT NỐI GOOGLE APPS SCRIPT — GẠO ƠI! ST25 (LIVE & DEV/TEST)
// Tự động nhận diện repo gao-oi-st25_devtest (hoặc tham số ?env=dev)
// =========================================================================
// 1. Link Web App (/exec) của bảng tính LIVE (Quan_Ly_Dai_Ly_Gao_ST25_AppSheet):
window.GAO_OI_WEB_APP_URL_LIVE = "https://script.google.com/macros/s/AKfycbymuTqoVpIGAwUG9xnktW_hkXB7xafZQjX_b2JMMnz13yWNbA2hnfyL9dYS1ts_3D5gVg/exec";

// 2. Link Web App (/exec) của bảng tính DEV/TEST (Quan_Ly_Dai_Ly_Gao_ST25_DEV_TEST):
window.GAO_OI_WEB_APP_URL_DEV  = "https://script.google.com/macros/s/AKfycbxm5NA_JkJCTG_Rg-YrSXSEQMNFRBvXZc10dIb14_nbKTfQXD4PlBM-PQ-A21utSy9G/exec";

(function() {
  var search = window.location.search || "";
  var path = (window.location.pathname || "").toLowerCase();
  var env = "";
  try {
    env = (new URLSearchParams(search).get("env") || "").trim().toLowerCase();
  } catch (e) {}

  var isDevRepo = (path.indexOf("devtest") !== -1 || path.indexOf("_dev") !== -1 || path.indexOf("-dev") !== -1);
  var isDevParam = (env === "dev" || env === "test");
  var isDev = isDevRepo || isDevParam;
  window.GAO_OI_ENV = isDev ? "dev" : "live";

  var liveUrl = (window.GAO_OI_WEB_APP_URL_LIVE || "").trim();
  var devUrl  = (window.GAO_OI_WEB_APP_URL_DEV || "").trim();

  if (liveUrl.indexOf("http") !== 0) liveUrl = "";
  if (devUrl.indexOf("http") !== 0) devUrl = "";

  window.GAO_OI_WEB_APP_URL = isDev ? devUrl : liveUrl;

  if (isDev && !window.__GAO_OI_DEV_BANNER_READY) {
    window.__GAO_OI_DEV_BANNER_READY = true;
    var applyDevChrome = function() {
      if (!document.body) return;
      if (!document.getElementById("gaoOiDevEnvBar")) {
        var bar = document.createElement("div");
        bar.id = "gaoOiDevEnvBar";
        bar.style.cssText =
          "background:linear-gradient(90deg,#1e3a8a,#2563eb);color:#fef08a;" +
          "text-align:center;font-size:12px;font-weight:900;padding:7px 12px;" +
          "letter-spacing:0.25px;border-bottom:2px solid #facc15;position:relative;z-index:90;";
        bar.textContent = "🧪 MÔI TRƯỜNG DEV / TEST & ĐÀO TẠO — Dữ liệu tách biệt hoàn toàn với bản LIVE";
        document.body.insertBefore(bar, document.body.firstChild);
      }
      // Nếu chạy qua ?env=dev trên repo LIVE thì giữ ?env=dev khi chuyển trang
      if (!isDevRepo && isDevParam) {
        document.querySelectorAll('a[href="admin.html"], a[href="index.html"]').forEach(function(a) {
          a.setAttribute("href", a.getAttribute("href") + "?env=dev");
        });
      }
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", applyDevChrome);
    } else {
      applyDevChrome();
    }
  }
})();
