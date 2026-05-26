/**
 * GSS AI Chatbot — Script Embed Widget
 * Embed on any website via: <script src="https://your-cdn.com/embed.js" async></script>
 */
(function () {
  "use strict";

  const BOT_URL = "https://your-deployed-bot-url.com";
  const WIDGET_ID = "gss-ai-chatbot-widget";
  const Z_INDEX = 2147483646;

  if (document.getElementById(WIDGET_ID)) return;

  const host = document.createElement("div");
  host.id = WIDGET_ID;

  Object.assign(host.style, {
    position: "fixed",
    bottom: "0",
    right: "0",
    zIndex: String(Z_INDEX),
    pointerEvents: "none",
  });

  const shadow = host.attachShadow({ mode: "open" });

  const iconChat =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  const iconClose =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

  shadow.innerHTML =
    "<style>" +
    ":host{all:initial;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;font-size:16px;line-height:1.5;-webkit-font-smoothing:antialiased}" +
    "*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}" +
    ".gss-wrap{position:fixed;bottom:24px;right:24px;display:flex;flex-direction:column;align-items:flex-end;gap:16px;pointer-events:none}" +
    ".gss-panel{width:min(400px,calc(100vw - 48px));height:min(600px,calc(100vh - 120px));background:#fff;border-radius:16px;box-shadow:0 4px 6px -1px rgba(0,0,0,.08),0 20px 40px -8px rgba(0,0,0,.18);display:flex;flex-direction:column;overflow:hidden;pointer-events:auto;transform-origin:bottom right;opacity:0;transform:scale(.88) translateY(12px);visibility:hidden;transition:opacity .28s cubic-bezier(.4,0,.2,1),transform .28s cubic-bezier(.4,0,.2,1),visibility .28s}" +
    ".gss-panel.is-open{opacity:1;transform:scale(1) translateY(0);visibility:visible}" +
    ".gss-header{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:linear-gradient(135deg,#1e3a5f 0%,#2563eb 100%);color:#fff;flex-shrink:0}" +
    ".gss-header-text{min-width:0}" +
    ".gss-header-title{font-size:15px;font-weight:600;letter-spacing:.01em}" +
    ".gss-header-sub{font-size:12px;opacity:.85;margin-top:2px}" +
    ".gss-close{display:flex;align-items:center;justify-content:center;width:32px;height:32px;border:none;border-radius:8px;background:rgba(255,255,255,.15);color:#fff;cursor:pointer;transition:background .15s ease;flex-shrink:0}" +
    ".gss-close:hover{background:rgba(255,255,255,.28)}" +
    ".gss-close:focus-visible{outline:2px solid #fff;outline-offset:2px}" +
    ".gss-close svg{width:18px;height:18px;display:block}" +
    ".gss-frame-wrap{flex:1;min-height:0;background:#f8fafc}" +
    ".gss-frame{width:100%;height:100%;border:none;display:block}" +
    ".gss-bubble{width:60px;height:60px;border-radius:50%;border:none;cursor:pointer;pointer-events:auto;background:linear-gradient(135deg,#1e3a5f 0%,#2563eb 100%);color:#fff;box-shadow:0 4px 14px rgba(37,99,235,.45),0 2px 6px rgba(0,0,0,.12);display:flex;align-items:center;justify-content:center;transition:transform .22s cubic-bezier(.4,0,.2,1),box-shadow .22s ease,opacity .2s ease}" +
    ".gss-bubble:hover{transform:scale(1.06);box-shadow:0 6px 20px rgba(37,99,235,.5),0 4px 10px rgba(0,0,0,.14)}" +
    ".gss-bubble:active{transform:scale(.96)}" +
    ".gss-bubble:focus-visible{outline:3px solid #93c5fd;outline-offset:3px}" +
    ".gss-bubble.is-hidden{opacity:0;transform:scale(.6);pointer-events:none}" +
    ".gss-bubble svg{width:28px;height:28px;display:block}" +
    "@media (max-width:480px){.gss-wrap{bottom:16px;right:16px}.gss-panel{width:calc(100vw - 32px);height:calc(100vh - 100px);border-radius:12px}.gss-bubble{width:56px;height:56px}}" +
    "</style>" +
    '<div class="gss-wrap">' +
    '<section class="gss-panel" role="dialog" aria-modal="true" aria-label="AI Assistant">' +
    '<header class="gss-header">' +
    '<div class="gss-header-text">' +
    '<div class="gss-header-title">AI Assistant</div>' +
    '<div class="gss-header-sub">Ask me anything</div>' +
    "</div>" +
    '<button type="button" class="gss-close" aria-label="Close chat">' +
    iconClose +
    "</button>" +
    "</header>" +
    '<div class="gss-frame-wrap">' +
    '<iframe class="gss-frame" title="AI Chatbot" loading="lazy" allow="clipboard-read; clipboard-write"></iframe>' +
    "</div>" +
    "</section>" +
    '<button type="button" class="gss-bubble" aria-label="Open chat" aria-expanded="false">' +
    iconChat +
    "</button>" +
    "</div>";

  const panel = shadow.querySelector(".gss-panel");
  const bubble = shadow.querySelector(".gss-bubble");
  const closeBtn = shadow.querySelector(".gss-close");
  const iframe = shadow.querySelector(".gss-frame");

  let isOpen = false;
  let iframeLoaded = false;

  function loadIframe() {
    if (iframeLoaded) return;
    iframe.src = BOT_URL;
    iframeLoaded = true;
  }

  function openChat() {
    if (isOpen) return;
    isOpen = true;
    loadIframe();
    panel.classList.add("is-open");
    bubble.classList.add("is-hidden");
    bubble.setAttribute("aria-expanded", "true");
    closeBtn.focus();
  }

  function closeChat() {
    if (!isOpen) return;
    isOpen = false;
    panel.classList.remove("is-open");
    bubble.classList.remove("is-hidden");
    bubble.setAttribute("aria-expanded", "false");
    bubble.focus();
  }

  bubble.addEventListener("click", openChat);
  closeBtn.addEventListener("click", closeChat);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen) closeChat();
  });

  function mount() {
    document.body.appendChild(host);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
