// ==UserScript==
// @name         我的共享脚本
// @namespace    xiaopingguo520999-collab
// @version      1.0.0
// @description  测试共享和自动更新
// @match        https://example.com/*
// @updateURL    https://raw.githubusercontent.com/xiaopingguo520999-collab/my-script/main/helper.user.js
// @downloadURL  https://raw.githubusercontent.com/xiaopingguo520999-collab/my-script/main/helper.user.js
// @grant        none
// ==/UserScript==

(function () {
  'use strict';
  const tip = document.createElement('div');
  tip.textContent = '共享脚本运行成功 1.0.0';
  tip.style.cssText = 'position:fixed;top:80px;right:20px;padding:12px 20px;background:#1d4ed8;color:#fff;border-radius:8px;z-index:99999';
  document.body.appendChild(tip);
})();
