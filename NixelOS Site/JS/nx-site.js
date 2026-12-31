(function () {
  'use strict';
  var SRC = document.currentScript && document.currentScript.src;
  var ROOT = SRC
    ? new URL('../', SRC).href
    : new URL(/\/(Auth|comunicate)\/[^\/]*$/i.test(location.pathname) ? '../' : './', location.href).href;

  var ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="18" height="18" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"></path></svg>';
  var ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"></path></svg>';

  var css = [
    '.toplink:has(>svg:only-child){padding:8px;margin:-8px}',
    '.news-card,.user-card,.chat-msg,.os-card,.faq-post,.hl-card,.cl-group,.download-card,.status-card{contain:layout style}',
    '.news-card,.user-card,.faq-post{content-visibility:auto;contain-intrinsic-size:auto 260px}',
    '.topbar,#particles,.menu-scrim,.nx-modal-card{transform:translate3d(0,0,0);backface-visibility:hidden}',
    'body::before{will-change:transform}',
    '.side-menu:not(.is-open),.nx-modal-bg:not(.open),.nx-rules-overlay:not(.on){-webkit-backdrop-filter:none!important;backdrop-filter:none!important}',
    ':root[data-opt="max"] #particles{display:none!important}',
    ':root[data-opt="max"] body::before{animation:none!important}',
    ':root[data-opt="max"] *,:root[data-opt="max"] *::before,:root[data-opt="max"] *::after{animation:none!important;transition:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important}',
    ':root[data-opt="max"] .reveal,:root[data-opt="max"] .reveal-auto,:root[data-opt="max"] .page-heading,:root[data-opt="max"] .intro,:root[data-opt="max"] .download-card,:root[data-opt="max"] .telegram-note{opacity:1!important;transform:none!important;filter:none!important}',
    ':root[data-opt="high"] #particles{display:none!important}',
    ':root[data-opt="high"] body::before{animation:none!important}',
    ':root[data-opt="high"] *,:root[data-opt="high"] *::before,:root[data-opt="high"] *::after{animation-duration:0.01ms!important;animation-iteration-count:1!important}',
    ':root[data-opt="high"] .topbar,:root[data-opt="high"] .side-menu,:root[data-opt="high"] .chat-card,:root[data-opt="high"] .download-card,:root[data-opt="high"] .news-card,:root[data-opt="high"] .os-card,:root[data-opt="high"] .status-card,:root[data-opt="high"] .nx-modal-bg,:root[data-opt="high"] .cselect-list{-webkit-backdrop-filter:blur(4px)!important;backdrop-filter:blur(4px)!important;box-shadow:none!important}',
    ':root[data-opt="med"] #particles{opacity:.28!important}',
    ':root[data-opt="med"] .topbar,:root[data-opt="med"] .side-menu,:root[data-opt="med"] .chat-card,:root[data-opt="med"] .download-card,:root[data-opt="med"] .news-card,:root[data-opt="med"] .os-card,:root[data-opt="med"] .status-card,:root[data-opt="med"] .cselect-list{-webkit-backdrop-filter:blur(7px)!important;backdrop-filter:blur(7px)!important;box-shadow:0 8px 24px rgba(0,0,0,.16)!important}',
    ':root[data-opt="low"] #particles{opacity:.55!important}',
    ':root[data-opt="low"] .chat-card,:root[data-opt="low"] .download-card,:root[data-opt="low"] .news-card,:root[data-opt="low"] .os-card,:root[data-opt="low"] .status-card{-webkit-backdrop-filter:blur(11px)!important;backdrop-filter:blur(11px)!important}',

    '.nx-toggle-slot{display:inline-block;width:44px;height:44px;flex:0 0 auto;pointer-events:none;visibility:hidden}',
    '.menu-toggle.nx-liquid-toggle{position:fixed!important;z-index:52!important;margin:0!important;width:44px!important;height:44px!important;border-radius:50%!important;border:1px solid rgba(255,255,255,.16);background:rgba(20,22,36,.72);color:var(--text,#f5f5f7);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 4px 16px rgba(0,0,0,.22);transition:background 220ms ease,border-color 220ms ease,box-shadow 220ms ease,transform 200ms cubic-bezier(.2,.8,.2,1)!important;transform:translate3d(0,0,0)}',
    ':root[data-theme="light"] .menu-toggle.nx-liquid-toggle{border-color:rgba(20,24,60,.16);background:rgba(248,250,255,.86);box-shadow:0 4px 16px rgba(20,24,60,.12)}',
    '.menu-toggle.nx-liquid-toggle:hover{background:rgba(128,112,255,.2);border-color:rgba(150,140,255,.45)}',
    '.menu-toggle.nx-liquid-toggle:active{transform:translate3d(0,0,0) scale(.92)!important}',
    '.menu-toggle.nx-liquid-toggle.nx-merged,.menu-toggle.nx-liquid-toggle[aria-expanded="true"]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}',
    '.menu-toggle.nx-liquid-toggle.nx-merged:hover,.menu-toggle.nx-liquid-toggle[aria-expanded="true"]:hover{background:transparent!important;border-color:transparent!important;transform:translate3d(0,0,0) scale(1.08)!important}',
    '.nx-burger{position:relative;display:block;width:20px;height:16px;pointer-events:none}',
    '.nx-burger span{position:absolute;left:0;width:100%;height:2px;border-radius:999px;background:currentColor;transform-origin:center;transition:transform 320ms cubic-bezier(.22,1,.36,1),opacity 200ms ease,top 320ms cubic-bezier(.22,1,.36,1);will-change:transform,opacity}',
    '.nx-burger span:nth-child(1){top:1px}',
    '.nx-burger span:nth-child(2){top:7px}',
    '.nx-burger span:nth-child(3){top:13px}',
    '.menu-toggle[aria-expanded="true"] .nx-burger span:nth-child(1){top:7px;transform:rotate(45deg)}',
    '.menu-toggle[aria-expanded="true"] .nx-burger span:nth-child(2){opacity:0;transform:scaleX(0)}',
    '.menu-toggle[aria-expanded="true"] .nx-burger span:nth-child(3){top:7px;transform:rotate(-45deg)}',

    '.nx-menu-goo{position:fixed;inset:0;width:100vw;height:100dvh;z-index:41;pointer-events:none;display:none;overflow:visible;transform:translate3d(0,0,0)}',
    '.nx-menu-goo.is-active{display:block}',
    '.nx-menu-goo-path{fill:rgba(18,20,34,.92);stroke:rgba(255,255,255,.15);stroke-width:1.25;filter:drop-shadow(-18px 0 32px rgba(0,0,0,.42))}',
    ':root[data-theme="light"] .nx-menu-goo-path{fill:rgba(248,250,255,.94);stroke:rgba(20,24,60,.14);filter:drop-shadow(-18px 0 32px rgba(20,24,60,.18))}',
    ':root[data-opt="high"] .nx-menu-goo-path,:root[data-opt="max"] .nx-menu-goo-path{filter:none}',

    '.side-menu.nx-liquid-menu{z-index:42!important;border-radius:28px 0 0 28px!important;border-left:0!important;background:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;transform:none!important;transition:opacity 200ms ease,visibility 260ms ease!important;will-change:opacity}',
    '.side-menu.nx-liquid-menu:not(.is-open){opacity:0!important;visibility:hidden!important;pointer-events:none!important}',
    '.side-menu.nx-liquid-menu.is-open{opacity:1!important;visibility:visible!important;pointer-events:auto!important}',
    '.side-menu.nx-liquid-menu .menu-close{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:0!important;opacity:0!important;pointer-events:none!important;overflow:hidden!important;border:0!important}',
    '.side-menu.nx-liquid-menu .menu-head{padding-right:52px}',
    '.side-menu.nx-liquid-menu .nx-m-item{opacity:0;transform:translate3d(28px,0,0);transition:opacity 300ms cubic-bezier(.2,.85,.25,1),transform 340ms cubic-bezier(.2,.85,.25,1);will-change:transform,opacity}',
    '.side-menu.nx-liquid-menu.is-open .nx-m-item{opacity:1;transform:translate3d(0,0,0);transition-delay:var(--nx-md,0ms)}',
    '.side-menu.nx-liquid-menu:not(.is-open) .nx-m-item{transition-duration:150ms;transition-delay:0ms!important}',
    ':root[data-opt="max"] .side-menu.nx-liquid-menu{background:rgba(18,20,34,.96)!important;border-left:1px solid rgba(255,255,255,.15)!important}',
    ':root[data-opt="max"][data-theme="light"] .side-menu.nx-liquid-menu{background:rgba(248,250,255,.97)!important;border-left:1px solid rgba(20,24,60,.15)!important}',
    ':root[data-opt="max"] .side-menu.nx-liquid-menu .nx-m-item{opacity:1!important;transform:none!important}',
    ':root[data-opt="max"] .nx-menu-goo{display:none!important}',

    '.nx-set-row.nx-row-col{flex-direction:column;align-items:stretch;gap:10px}',
    '.nx-opt-seg{width:100%;justify-content:space-between}',
    '.nx-opt-seg button{flex:1 1 0;justify-content:center;padding:7px 4px;font-size:11.5px}',
    '@media(max-width:460px){.nx-opt-seg button{font-size:10.5px;padding:7px 2px}}',
    '.nx-search{position:relative;flex:1 1 auto;max-width:420px;min-width:0;margin:0 16px}',
    '.nx-sbox{display:flex;align-items:center;gap:8px;height:38px;padding:0 12px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);color:#e8ebff;transition:border-color .2s,background .2s,box-shadow .2s}',
    '.nx-sbox:focus-within{border-color:rgba(130,150,255,.7);background:rgba(255,255,255,.1);box-shadow:0 0 0 3px rgba(79,111,255,.2)}',
    '.nx-sbox svg{flex:none;width:17px;height:17px;opacity:.75}',
    '.nx-sbox input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:inherit;font:inherit;font-size:14px}',
    '.nx-sbox input::placeholder{color:inherit;opacity:.55}',
    '.nx-sbox input::-webkit-search-cancel-button{display:none}',
    '.nx-res{position:absolute;top:calc(100% + 8px);left:0;right:0;min-width:min(420px,calc(100vw - 28px));max-height:min(70vh,520px);overflow:auto;padding:6px;border-radius:16px;border:1px solid rgba(255,255,255,.14);background:rgba(16,18,30,.97);box-shadow:0 20px 60px rgba(0,0,0,.5);display:none;z-index:60}',
    '.nx-res.open{display:block}',
    '.nx-item{display:block;padding:10px 12px;border-radius:11px;color:#e8ebff;text-decoration:none;cursor:pointer}',
    '.nx-item:hover,.nx-item.act{background:rgba(110,130,255,.2)}',
    '.nx-page{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#9fb0ff;margin-bottom:3px}',
    '.nx-snip{font-size:13.5px;line-height:1.45;opacity:.92;overflow-wrap:anywhere}',
    '.nx-snip b{color:#fff;background:rgba(110,130,255,.45);border-radius:3px;padding:0 2px;font-weight:700}',
    '.nx-empty{padding:14px 12px;font-size:13.5px;opacity:.7}',
    ':root[data-theme="light"] .nx-sbox{border-color:rgba(20,24,60,.18);background:rgba(20,24,60,.05);color:#1a1d33}',
    ':root[data-theme="light"] .nx-sbox:focus-within{border-color:#4a5bd8;background:#fff;box-shadow:0 0 0 3px rgba(74,91,216,.18)}',
    ':root[data-theme="light"] .nx-res{background:rgba(252,253,255,.98);border-color:rgba(20,24,60,.14);box-shadow:0 20px 60px rgba(20,24,60,.22)}',
    ':root[data-theme="light"] .nx-item{color:#1a1d33}',
    ':root[data-theme="light"] .nx-item:hover,:root[data-theme="light"] .nx-item.act{background:rgba(74,91,216,.12)}',
    ':root[data-theme="light"] .nx-page{color:#4a5bd8}',
    ':root[data-theme="light"] .nx-snip b{color:#1a1d33;background:rgba(74,91,216,.25)}',
    'mark.nx-hl{background:rgba(255,214,90,.75);color:#111;border-radius:3px;padding:0 2px;box-shadow:0 0 0 4px rgba(255,214,90,.35);transition:background .6s,box-shadow .6s}',
    'mark.nx-hl.fade{background:transparent;box-shadow:none;color:inherit}',
    '@media(max-width:620px){.nx-search{margin:0 8px}.nx-sbox input{font-size:16px}.topbar .brand-name{display:none}}',
    '.nx-settings-trigger{width:100%;background:none;border:0;text-align:left;cursor:pointer;font-family:inherit}',
    '.nx-modal-bg{position:fixed;inset:0;z-index:120;display:grid;place-items:center;padding:16px;background:rgba(5,6,12,.7);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);opacity:0;visibility:hidden;transition:opacity 280ms cubic-bezier(.2,.8,.2,1),visibility 280ms ease}',
    '.nx-modal-bg.open{opacity:1;visibility:visible}',
    '.nx-modal-card{width:min(490px,100%);max-height:90vh;overflow:auto;padding:24px;border-radius:22px;border:1px solid rgba(151,166,255,.32);background:linear-gradient(145deg,rgba(24,27,48,.97),rgba(13,15,26,.98));color:#f5f5f7;box-shadow:0 24px 70px rgba(0,0,0,.55);font-family:"Comfortaa",sans-serif;text-align:left;transform:translateY(20px) scale(.94);opacity:0;transition:transform 340ms cubic-bezier(.2,.85,.25,1),opacity 280ms ease,background 260ms ease,color 260ms ease,border-color 260ms ease;will-change:transform,opacity}',
    '.nx-modal-bg.open .nx-modal-card{transform:translateY(0) scale(1);opacity:1}',
    ':root[data-theme="light"] .nx-modal-card{background:linear-gradient(145deg,rgba(255,255,255,.99),rgba(238,242,255,.98));color:#14162a;border-color:rgba(74,91,216,.24);box-shadow:0 24px 70px rgba(20,24,60,.2)}',
    '.nx-modal-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}',
    '.nx-modal-head h2{margin:0;font-size:20px;line-height:1.25;letter-spacing:-.02em}',
    '.nx-modal-x{width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:inherit;display:grid;place-items:center;cursor:pointer;font-size:16px;flex:none;transition:transform 200ms ease,background 200ms ease,border-color 200ms ease}',
    '.nx-modal-x:hover{background:rgba(133,151,255,.22);border-color:rgba(151,166,255,.6);transform:rotate(90deg)}',
    ':root[data-theme="light"] .nx-modal-x{border-color:rgba(20,24,60,.16);background:rgba(20,24,60,.05)}',
    '.nx-set-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:15px 0;border-bottom:1px solid rgba(255,255,255,.09);opacity:0;transform:translateY(10px);transition:opacity 320ms cubic-bezier(.2,.8,.2,1),transform 320ms cubic-bezier(.2,.8,.2,1)}',
    '.nx-modal-bg.open .nx-set-row{opacity:1;transform:translateY(0)}',
    '.nx-modal-bg.open .nx-set-row:nth-of-type(2){transition-delay:60ms}',
    '.nx-modal-bg.open .nx-set-row:nth-of-type(3){transition-delay:120ms}',
    '.nx-modal-bg.open .nx-set-row:nth-of-type(4){transition-delay:180ms}',
    '.nx-set-row:last-child{border-bottom:0;padding-bottom:2px}',
    ':root[data-theme="light"] .nx-set-row{border-bottom-color:rgba(20,24,60,.1)}',
    '.nx-set-info{min-width:0;flex:1 1 auto}',
    '.nx-set-label{display:block;font-size:14.5px;font-weight:700;margin-bottom:3px}',
    '.nx-set-desc{display:block;font-size:12px;opacity:.7;line-height:1.45}',
    '.nx-seg{position:relative;display:inline-flex;flex-direction:row;flex-wrap:nowrap;align-items:center;gap:2px;padding:3px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);flex:0 0 auto;white-space:nowrap}',
    ':root[data-theme="light"] .nx-seg{border-color:rgba(20,24,60,.14);background:rgba(20,24,60,.05)}',
    '.nx-seg-thumb{position:absolute;top:3px;bottom:3px;left:0;width:0;border-radius:999px;background:linear-gradient(135deg,#7888ff,#a46bff);box-shadow:0 3px 12px rgba(120,110,255,.42);pointer-events:none;transition:transform 300ms cubic-bezier(.2,.85,.25,1),width 300ms cubic-bezier(.2,.85,.25,1)}',
    '.nx-seg button{position:relative;z-index:1;border:0;border-radius:999px;padding:7px 12px;background:transparent;color:inherit;font:700 12.5px "Comfortaa",sans-serif;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:5px;transition:color 220ms ease}',
    '.nx-seg button.on{color:#fff}',
    '@media(max-width:460px){.nx-set-row.nx-row-seg{flex-direction:column;align-items:stretch;gap:10px}.nx-set-row.nx-row-seg .nx-seg{width:100%;justify-content:space-between}.nx-set-row.nx-row-seg .nx-seg button{flex:1 1 0;justify-content:center}}',
    '.nx-toggle{position:relative;width:52px;height:30px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.1);cursor:pointer;flex:none;transition:background .24s,border-color .24s}',
    '.nx-toggle::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.3);transition:transform 260ms cubic-bezier(.2,.85,.25,1)}',
    '.nx-toggle[aria-checked="true"]{background:linear-gradient(135deg,#7888ff,#a46bff);border-color:transparent}',
    '.nx-toggle[aria-checked="true"]::after{transform:translateX(22px)}',
    ':root[data-theme="light"] .nx-toggle{border-color:rgba(20,24,60,.2);background:rgba(20,24,60,.12)}',
    '.nx-oobe-steps{display:flex;gap:6px;justify-content:center;margin-bottom:18px}',
    '.nx-oobe-dot{width:28px;height:5px;border-radius:999px;background:rgba(255,255,255,.16);transition:background 260ms ease,transform 260ms ease}',
    '.nx-oobe-dot.on{background:linear-gradient(90deg,#7888ff,#a46bff);transform:scaleX(1.06)}',
    ':root[data-theme="light"] .nx-oobe-dot{background:rgba(20,24,60,.14)}',
    '.nx-oobe-body{animation:nx-oobe-in 300ms cubic-bezier(.2,.85,.25,1) both}',
    '@keyframes nx-oobe-in{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}',
    '.nx-oobe-title{margin:0 0 8px;font-size:22px;text-align:center;letter-spacing:-.02em}',
    '.nx-oobe-sub{margin:0 0 20px;font-size:13.5px;opacity:.75;text-align:center;line-height:1.55}',
    '.nx-oobe-opts{display:grid;gap:10px;margin-bottom:20px}',
    '.nx-oobe-opts.cols2{grid-template-columns:1fr 1fr}',
    '.nx-oobe-opt{display:flex;align-items:center;justify-content:center;gap:10px;padding:14px 16px;border-radius:16px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.05);color:inherit;font:700 14px "Comfortaa",sans-serif;cursor:pointer;transition:border-color 200ms ease,background 200ms ease,transform 180ms ease,box-shadow 200ms ease}',
    '.nx-oobe-opt:hover{border-color:rgba(151,166,255,.6);transform:translateY(-2px)}',
    '.nx-oobe-opt.on{border-color:#8f9bff;background:linear-gradient(135deg,rgba(110,130,255,.28),rgba(164,107,255,.22));box-shadow:0 8px 22px rgba(96,110,255,.22)}',
    ':root[data-theme="light"] .nx-oobe-opt{border-color:rgba(20,24,60,.15);background:rgba(20,24,60,.04)}',
    ':root[data-theme="light"] .nx-oobe-opt.on{border-color:#4a5bd8;background:rgba(74,91,216,.14)}',
    '.nx-oobe-actions{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap}',
    '.nx-oobe-btn{min-height:42px;padding:0 18px;border-radius:12px;border:1px solid rgba(151,166,255,.4);background:linear-gradient(135deg,#6678ff,#935bff);color:#fff;font:700 13.5px "Comfortaa",sans-serif;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;flex:1 1 auto;transition:transform 180ms ease,box-shadow 180ms ease}',
    '.nx-oobe-btn:hover{transform:translateY(-1px);box-shadow:0 8px 22px rgba(102,120,255,.35)}',
    '.nx-oobe-btn.ghost{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.18);color:inherit}',
    ':root[data-theme="light"] .nx-oobe-btn.ghost{background:rgba(20,24,60,.06);border-color:rgba(20,24,60,.16)}'
  ].join('\n');
  var st = document.createElement('style');
  st.id = 'nx-site-css';
  st.textContent = css;
  document.head.appendChild(st);

  var PAGES = [
    { f: 'index.html', t: { en: 'Home', ru: 'Главная', uk: 'Головна' }, d: { en: 'NixelOS main page, overview and socials', ru: 'Главная страница NixelOS, обзор и соцсети', uk: 'Головна сторінка NixelOS, огляд та соцмережі' } },
    { f: 'downloads.html', t: { en: 'Downloads', ru: 'Загрузки', uk: 'Завантаження' }, d: { en: 'Download NixelOS builds and changelogs', ru: 'Скачать сборки NixelOS и список изменений', uk: 'Завантажити збірки NixelOS та список змін' } },
    { f: 'news.html', t: { en: 'News', ru: 'Новости', uk: 'Новини' }, d: { en: 'Latest NixelOS and NXBoot updates', ru: 'Последние новости NixelOS и NXBoot', uk: 'Останні новини NixelOS та NXBoot' } },
    { f: 'faq.html', t: { en: 'FAQ', ru: 'FAQ', uk: 'FAQ' }, d: { en: 'Frequently asked questions about NixelOS', ru: 'Частые вопросы о NixelOS', uk: 'Часті запитання про NixelOS' } },
    { f: 'comunicate/Users.html', t: { en: 'Users', ru: 'Пользователи', uk: 'Користувачі' }, d: { en: 'NixelOS community members and friends', ru: 'Участники сообщества NixelOS и друзья', uk: 'Учасники спільноти NixelOS та друзі' } },
    { f: 'comunicate/chat.html', t: { en: 'OS Chat', ru: 'Чат ОС', uk: 'Чат ОС' }, d: { en: 'Live NixelOS community chat', ru: 'Живой чат сообщества NixelOS', uk: 'Живий чат спільноти NixelOS' } }
  ];

  var UI = {
    en: {
      ph: 'Search the whole site',
      none: 'Nothing found',
      loading: 'Loading…',
      settings: 'Settings',
      setTitle: 'Site Settings',
      setLang: 'Language',
      setLangDesc: 'Choose interface language',
      setTheme: 'Theme',
      setThemeDesc: 'Switch between dark and light mode',
      dark: 'Dark',
      light: 'Light',
      setNotif: 'Notifications',
      setNotifDesc: 'Friend request alerts on this device',
      setOpt: 'Optimization',
      opt_max: 'Max', opt_high: 'High', opt_med: 'Medium', opt_low: 'Low', opt_min: 'Min',
      optd_max: 'Maximum optimization: no effects, animations, or blur',
      optd_high: 'Light blur and minimal basic effects',
      optd_med: 'Animations, light blur, and selected effects',
      optd_low: 'More animations, blur, and visual effects',
      optd_min: 'Full effects — default site appearance',
      oobeWelcome: 'Welcome to NixelOS!',
      oobeLangSub: 'Choose your preferred language to get started.',
      oobeThemeTitle: 'Choose your theme',
      oobeThemeSub: 'Pick the look that feels right for your eyes.',
      oobeAccTitle: 'Join the community',
      oobeAccSub: 'Sign in to chat, add friends, and customize your profile — or skip for now.',
      oobeNext: 'Next',
      oobeBack: 'Back',
      oobeLogin: 'Log in / Sign up',
      oobeSkip: 'Skip',
      oobeDone: 'Continue'
    },
    ru: {
      ph: 'Поиск по всему сайту',
      none: 'Ничего не найдено',
      loading: 'Загрузка…',
      settings: 'Настройки',
      setTitle: 'Настройки сайта',
      setLang: 'Язык',
      setLangDesc: 'Выберите язык интерфейса',
      setTheme: 'Тема',
      setThemeDesc: 'Переключение тёмной и светлой темы',
      dark: 'Тёмная',
      light: 'Светлая',
      setNotif: 'Уведомления',
      setNotifDesc: 'Уведомления о запросах в друзья',
      setOpt: 'Оптимизация',
      opt_max: 'Макс.', opt_high: 'Высоко', opt_med: 'Средне', opt_low: 'Низко', opt_min: 'Мин.',
      optd_max: 'Максимальная оптимизация: без эффектов, анимаций и размытия',
      optd_high: 'Немного размытия и минимум базовых эффектов',
      optd_med: 'Анимации, немного размытия и часть эффектов',
      optd_low: 'Больше анимаций, размытия и визуальных эффектов',
      optd_min: 'Максимум эффектов — стандартный вид сайта',
      oobeWelcome: 'Добро пожаловать в NixelOS!',
      oobeLangSub: 'Выберите удобный язык интерфейса.',
      oobeThemeTitle: 'Выберите тему',
      oobeThemeSub: 'Тёмная или светлая — можно изменить позже в настройках.',
      oobeAccTitle: 'Вход в аккаунт',
      oobeAccSub: 'Войдите, чтобы общаться в чате и добавлять друзей, или пропустите этот шаг.',
      oobeNext: 'Далее',
      oobeBack: 'Назад',
      oobeLogin: 'Войти / Регистрация',
      oobeSkip: 'Пропустить',
      oobeDone: 'Продолжить'
    },
    uk: {
      ph: 'Пошук по всьому сайту',
      none: 'Нічого не знайдено',
      loading: 'Завантаження…',
      settings: 'Налаштування',
      setTitle: 'Налаштування сайту',
      setLang: 'Мова',
      setLangDesc: 'Оберіть мову інтерфейсу',
      setTheme: 'Тема',
      setThemeDesc: 'Перемикання темної та світлої теми',
      dark: 'Темна',
      light: 'Світла',
      setNotif: 'Сповіщення',
      setNotifDesc: 'Сповіщення про запити в друзі',
      setOpt: 'Оптимізація',
      opt_max: 'Макс.', opt_high: 'Високо', opt_med: 'Середньо', opt_low: 'Низько', opt_min: 'Мін.',
      optd_max: 'Максимальна оптимізація: без ефектів, анімацій і розмиття',
      optd_high: 'Трошки розмиття і деякі базові ефекти',
      optd_med: 'Анімації, трохи розмиття і частина ефектів',
      optd_low: 'Більше анімацій, розмиття та ефектів',
      optd_min: 'Максимум ефектів — звичайний вигляд сайту',
      oobeWelcome: 'Вітаємо в NixelOS!',
      oobeLangSub: 'Оберіть зручну мову інтерфейсу для початку.',
      oobeThemeTitle: 'Оберіть тему',
      oobeThemeSub: 'Темна або світла — завжди можна змінити в налаштуваннях.',
      oobeAccTitle: 'Вхід в акаунт',
      oobeAccSub: 'Увійдіть, щоб спілкуватися в чаті та додавати друзів, або пропустіть цей крок.',
      oobeNext: 'Далі',
      oobeBack: 'Назад',
      oobeLogin: 'Увійти / Реєстрація',
      oobeSkip: 'Пропустити',
      oobeDone: 'Продовжити'
    }
  };

  var BUILTIN = [
    { p: 0, l: 'en', s: 'Say Hi to NixelOS. Best OS with best functions of future! Get the full performance from your PC.', w: 3 },
    { p: 0, l: 'en', s: 'About NixelOS — combines the best from Windows, Linux, and macOS.', w: 2 },
    { p: 0, l: 'en', s: 'Our Socials: Telegram and GitHub Repository. Can you become a developer?', w: 2 },
    { p: 0, l: 'ru', s: 'Скажи привет NixelOS. Лучшая ОС с лучшими функциями будущего! Полная отдача от вашего ПК.', w: 3 },
    { p: 0, l: 'ru', s: 'О NixelOS — объединяет всё лучшее из Windows, Linux и macOS.', w: 2 },
    { p: 0, l: 'ru', s: 'Наши соцсети: Telegram и репозиторий GitHub. Станьте разработчиком NixelOS.', w: 2 },
    { p: 0, l: 'uk', s: 'Скажи привіт NixelOS. Найкраща ОС з найкращими функціями майбутнього! Повна віддача від ПК.', w: 3 },
    { p: 0, l: 'uk', s: 'Про NixelOS — поєднує все найкраще з Windows, Linux та macOS.', w: 2 },
    { p: 0, l: 'uk', s: 'Наші соцмережі: Telegram та репозиторій GitHub. Станьте розробником NixelOS.', w: 2 },
    { p: 1, l: 'en', s: 'Download NixelOS v0.3 Beta (Infinite Galaxy) latest image (.img), screenshots, and changelog.', w: 3 },
    { p: 1, l: 'ru', s: 'Скачать NixelOS v0.3 Beta (Infinite Galaxy) последний образ (.img), скриншоты и список изменений.', w: 3 },
    { p: 1, l: 'uk', s: 'Завантажити NixelOS v0.3 Beta (Infinite Galaxy) останній образ (.img), скріншоти та список змін.', w: 3 },
    { p: 2, l: 'en', s: 'News: Latest NixelOS and NXBoot updates, releases and announcements.', w: 3 },
    { p: 2, l: 'ru', s: 'Новости: последние обновления NixelOS и NXBoot, релизы и анонсы.', w: 3 },
    { p: 2, l: 'uk', s: 'Новини: останні оновлення NixelOS і NXBoot, релізи та анонси.', w: 3 },
    { p: 3, l: 'en', s: 'FAQ: Frequently asked questions about installing, booting, and using NixelOS.', w: 3 },
    { p: 3, l: 'ru', s: 'FAQ: Частые вопросы об установке, запуске и использовании NixelOS.', w: 3 },
    { p: 3, l: 'uk', s: 'FAQ: Часті запитання про встановлення, запуск та використання NixelOS.', w: 3 },
    { p: 4, l: 'en', s: 'NixelOS Users: community profiles, search users, add friends, incoming friend requests.', w: 3 },
    { p: 4, l: 'ru', s: 'Пользователи NixelOS: профили сообщества, поиск участников, друзья и запросы в друзья.', w: 3 },
    { p: 4, l: 'uk', s: 'Користувачі NixelOS: профілі спільноти, пошук учасників, друзі та запити в друзі.', w: 3 },
    { p: 5, l: 'en', s: 'NixelOS Community Chat: live realtime discussion about NixelOS builds, kernel, ideas, and feedback.', w: 3 },
    { p: 5, l: 'ru', s: 'Чат сообщества NixelOS: живое обсуждение сборок NixelOS, ядра, идей и отзывов.', w: 3 },
    { p: 5, l: 'uk', s: 'Чат спільноти NixelOS: живе обговорення збірок NixelOS, ядра, ідей та відгуків.', w: 3 }
  ];

  var SKIP_KEY = /^(nav|lang|open|close|back|theme|logo|menu|acc|foot|aria|or|sClose|sDel)/i;
  var CACHE_KEY = 'nx-search-v4';

  function lang() {
    var l = null;
    try { l = localStorage.getItem('nixelos-lang'); } catch (e) {}
    if (l && UI[l]) return l;
    l = document.documentElement.lang;
    return UI[l] ? l : 'en';
  }
  function tr(k) { var u = UI[lang()] || UI.en; return u[k] || UI.en[k] || k; }
  function norm(s) { return String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim(); }
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pageTitle(p) { return p.t[lang()] || p.t.en; }

  var LANG_SEL = '[data-i18n],[data-sk],.nx-sbox input,.nx-settings-trigger span,.nx-modal-bg.open h2,.nx-modal-bg.open p,.nx-modal-bg.open .nx-set-label,.nx-modal-bg.open .nx-set-desc,.nx-modal-bg.open #nx-st-dark span,.nx-modal-bg.open #nx-st-light span,.nx-modal-bg.open .nx-oobe-btn,.nx-fr-msg,.nx-fr-btn,.pv-status,.nx-foot,.nx-foot a';
  var _langAnimBusy = false;
  var _langAnimPending = null;

  function isElVisible(el) {
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight;
  }

  function collectAnimItems() {
    var all = document.querySelectorAll(LANG_SEL);
    var out = [], seen = new Set();
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (seen.has(el)) continue;
      if (el.closest('.reveal') && !el.closest('.reveal').classList.contains('is-visible')) continue;
      if (!isElVisible(el)) continue;
      seen.add(el);
      out.push(el);
    }
    return out;
  }

  async function animateAllLangTexts(nextLang, applyFn) {
    var curOpt = getOptLevel();
    var reduce = (curOpt === 'max' || curOpt === 'high') || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (_langAnimBusy) {
      _langAnimPending = [nextLang, applyFn];
      return;
    }
    var items = collectAnimItems();
    if (reduce || !items.length || typeof items[0].animate !== 'function') {
      applyFn();
      return;
    }
    _langAnimBusy = true;
    var shown = { opacity: 1, transform: 'translate3d(0,0,0)' };
    var hidden = { opacity: 0, transform: 'translate3d(0,-8px,0)' };
    var outs = [], applied = false;
    try {
      outs = items.map(function (el) {
        return el.animate([shown, hidden], { duration: 200, easing: 'ease-in', fill: 'forwards' });
      });
      await Promise.race([
        Promise.all(outs.map(function (a) { return a.finished; })),
        new Promise(function (r) { setTimeout(r, 500); })
      ]);
      applyFn();
      applied = true;
      var newItems = collectAnimItems();
      var ins = newItems.map(function (el, i) {
        return el.animate(
          [{ opacity: 0, transform: 'translate3d(0,10px,0)' }, shown],
          { duration: 400, delay: Math.min(i * 24, 300), easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }
        );
      });
      outs.forEach(function (a) { a.cancel(); });
      await Promise.race([
        Promise.all(ins.map(function (a) { return a.finished; })),
        new Promise(function (r) { setTimeout(r, 1200); })
      ]);
    } catch (e) {
      outs.forEach(function (a) { a.cancel(); });
      if (!applied) applyFn();
    } finally {
      _langAnimBusy = false;
      var next = _langAnimPending;
      _langAnimPending = null;
      if (next) animateAllLangTexts(next[0], next[1]);
    }
  }

  function setSiteLang(nextLang) {
    if (!UI[nextLang]) nextLang = 'en';
    var prev = lang();
    try { localStorage.setItem('nixelos-lang', nextLang); } catch (e) {}
    if (settingsModal) {
      settingsModal.querySelectorAll('[data-slang]').forEach(function (b) {
        b.classList.toggle('on', b.getAttribute('data-slang') === nextLang);
      });
      requestAnimationFrame(syncSettingsThumbs);
    }
    if (prev === nextLang) {
      syncAllSiteUI();
      return;
    }
    animateAllLangTexts(nextLang, function () {
      document.documentElement.lang = nextLang;
      if (typeof window.__nxApplyPageLang === 'function') {
        try { window.__nxApplyPageLang(nextLang); } catch (e) {}
      }
      if (renderSearchRef) renderSearchRef();
      syncSettingsModal();
      if (oobeModal) renderOobe();
      window.dispatchEvent(new CustomEvent('nixelos-langchange', { detail: { lang: nextLang } }));
    });
  }

  function getTheme() {
    return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  }

  function setSiteTheme(theme) {
    theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('nixelos-theme', theme); } catch (e) {}
    var sw = document.getElementById('theme-switch');
    if (sw) sw.setAttribute('aria-checked', String(theme === 'light'));
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f4f5fb' : '#090a0e');
    window.dispatchEvent(new CustomEvent('nixelos-themechange', { detail: { theme: theme } }));
    syncAllSiteUI();
  }

  function getNotifsEnabled() {
    try { return localStorage.getItem('nixelos-notifs') !== 'off'; } catch (e) { return true; }
  }

  function setNotifsEnabled(on) {
    try { localStorage.setItem('nixelos-notifs', on ? 'on' : 'off'); } catch (e) {}
    if (on && typeof Notification !== 'undefined' && Notification.permission === 'default') {
      try { Notification.requestPermission(); } catch (e) {}
    }
    window.dispatchEvent(new CustomEvent('nixelos-notifs-change', { detail: { enabled: !!on } }));
    syncAllSiteUI();
  }

  var OPT_LEVELS = ['max', 'high', 'med', 'low', 'min'];
  function getOptLevel() {
    var v = 'min';
    try { v = localStorage.getItem('nixelos-opt') || 'min'; } catch (e) {}
    return OPT_LEVELS.indexOf(v) > -1 ? v : 'min';
  }
  function setOptLevel(level) {
    if (OPT_LEVELS.indexOf(level) < 0) level = 'min';
    document.documentElement.dataset.opt = level;
    try { localStorage.setItem('nixelos-opt', level); } catch (e) {}
    window.dispatchEvent(new CustomEvent('nixelos-optchange', { detail: { level: level } }));
    syncAllSiteUI();
  }
  document.documentElement.dataset.opt = getOptLevel();
  window.nxSetOpt = setOptLevel;
  window.nxGetOpt = getOptLevel;

  window.nxSetLang = setSiteLang;
  window.nxSetTheme = setSiteTheme;
  window.nxGetNotifsEnabled = getNotifsEnabled;

  function extractLangBlocks(code, pageIdx) {
    var out = [];
    var reStart = /\b(en|ru|uk)\s*:\s*\{/g, m;
    while ((m = reStart.exec(code))) {
      var l = m[1];
      var i = m.index + m[0].length;
      var depth = 1, inStr = null, escChar = false;
      var start = i;
      while (i < code.length && depth > 0) {
        var ch = code[i];
        if (inStr) {
          if (escChar) escChar = false;
          else if (ch === '\\') escChar = true;
          else if (ch === inStr) inStr = null;
        } else {
          if (ch === '"' || ch === "'" || ch === '`') inStr = ch;
          else if (ch === '{') depth++;
          else if (ch === '}') depth--;
        }
        i++;
      }
      if (depth !== 0) continue;
      var block = code.slice(start, i - 1);
      var kv = /([A-Za-z0-9_]+)\s*:\s*("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/g, km;
      while ((km = kv.exec(block))) {
        if (SKIP_KEY.test(km[1])) continue;
        var raw = km[2], s;
        try { s = raw[0] === '"' ? JSON.parse(raw) : raw.slice(1, -1).replace(/\\'/g, "'"); } catch (e) { continue; }
        s = s.replace(/<[^>]+>/g, ' ').replace(/\*\*|__|~~/g, '').replace(/\s+/g, ' ').trim();
        if (s.length < 3 || !/[A-Za-zА-Яа-яІіЇїЄєҐґ]/.test(s)) continue;
        if (/^[#.\/\w-]+\.(html|js|css|png|jpg|svg)/i.test(s)) continue;
        out.push({ p: pageIdx, l: l, s: s, w: /title/i.test(km[1]) ? 3 : 1 });
      }
    }
    return out;
  }

  function extract(html, pageIdx) {
    var out = [];
    var doc = new DOMParser().parseFromString(html, 'text/html');
    doc.querySelectorAll('script:not([src])').forEach(function (sc) {
      var t = sc.textContent || '';
      if (!/\b(ru|uk)\s*:\s*\{/.test(t)) return;
      out = out.concat(extractLangBlocks(t, pageIdx));
    });
    return out;
  }

  var index = null, loadingP = null;

  function finalizeIndex(all) {
    var count = {};
    all.forEach(function (e) {
      var k = e.l + '|' + norm(e.s);
      (count[k] = count[k] || {})[e.p] = 1;
    });
    all = all.filter(function (e) { return Object.keys(count[e.l + '|' + norm(e.s)]).length < 4; });
    var seen = {};
    all = all.filter(function (e) {
      var k = e.p + '|' + e.l + '|' + norm(e.s);
      if (seen[k]) return false;
      seen[k] = 1;
      return true;
    });
    all.forEach(function (e) { e.n = norm(e.s); });
    return all;
  }

  function buildIndex() {
    if (index) return Promise.resolve(index);
    if (loadingP) return loadingP;
    try {
      var c = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (c && c.length) { index = c; return Promise.resolve(index); }
    } catch (e) {}
    loadingP = Promise.all(PAGES.map(function (p, i) {
      return fetch(ROOT + p.f, { credentials: 'same-origin' })
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (h) { return h ? extract(h, i) : []; })
        .catch(function () { return []; });
    })).then(function (lists) {
      var all = BUILTIN.map(function (b) { return { p: b.p, l: b.l, s: b.s, w: b.w }; });
      lists.forEach(function (l) { all = all.concat(l); });
      index = finalizeIndex(all);
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(index)); } catch (e) {}
      return index;
    });
    return loadingP;
  }

  function hasWordMatch(haystack, word, singleChar) {
    if (!singleChar) return haystack.indexOf(word) > -1;
    var parts = haystack.split(/[^a-zа-яіїєґ0-9]+/i);
    for (var i = 0; i < parts.length; i++) {
      if (parts[i] && parts[i].indexOf(word) === 0) return true;
    }
    return false;
  }

  function run(q) {
    var nq = norm(q);
    var words = nq.split(' ').filter(Boolean);
    var res = [];
    if (!words.length) return res;
    var curLang = lang();
    var singleChar = nq.length === 1;

    PAGES.forEach(function (p, i) {
      var titleStr = p.t[curLang] || p.t.en;
      var descStr = p.d[curLang] || p.d.en;
      var tn = norm(titleStr);
      if (words.every(function (w) { return hasWordMatch(tn, w, singleChar); })) {
        res.push({ p: i, s: descStr, score: 100, title: true });
      }
    });

    (index || []).forEach(function (e) {
      if (e.l !== curLang) return;
      for (var i = 0; i < words.length; i++) {
        if (!hasWordMatch(e.n, words[i], singleChar)) return;
      }
      var sc = e.w + (e.n.indexOf(nq) > -1 ? 2 : 0) - Math.min(e.s.length, 300) / 600;
      res.push({ p: e.p, s: e.s, score: sc });
    });

    res.sort(function (a, b) { return b.score - a.score; });
    var per = {}, out = [];
    res.forEach(function (r) {
      if (!r.s || !r.s.trim()) return;
      per[r.p] = (per[r.p] || 0) + 1;
      if (per[r.p] <= 3 && out.length < 12) out.push(r);
    });
    return out;
  }

  function snippet(s, q) {
    var nq = norm(q);
    var words = nq.split(' ').filter(Boolean);
    var low = s.toLowerCase().replace(/ё/g, 'е');
    var pos = -1;
    for (var i = 0; i < words.length; i++) {
      pos = low.indexOf(words[i]);
      if (pos > -1) break;
    }
    if (pos < 0) pos = 0;
    var a = Math.max(0, pos - 45), b = Math.min(s.length, pos + 115);
    var txt = (a > 0 ? '…' : '') + s.slice(a, b) + (b < s.length ? '…' : '');
    var h = esc(txt);
    words.forEach(function (w) {
      if (!w) return;
      var escW = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/е/g, '[её]');
      var re = nq.length === 1 ? new RegExp('(^|[^A-Za-zА-Яа-яІіЇїЄєҐґ0-9])(' + escW + ')', 'gi') : new RegExp('(' + escW + ')', 'gi');
      h = nq.length === 1 ? h.replace(re, '$1<b>$2</b>') : h.replace(re, '<b>$1</b>');
    });
    return h;
  }

  var renderSearchRef = null;

  function mountSearch() {
    var header = document.querySelector('header');
    var toggle = document.getElementById('menu-toggle');
    if (!header || !toggle || document.getElementById('nx-search')) return;
    var anchor = toggle.closest('.top-actions') || toggle;
    var wrap = document.createElement('div');
    wrap.className = 'nx-search';
    wrap.id = 'nx-search';
    wrap.setAttribute('role', 'search');
    wrap.innerHTML =
      '<label class="nx-sbox"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="m20 20-4-4"></path></svg>' +
      '<input type="search" autocomplete="off" spellcheck="false" enterkeyhint="search"></label>' +
      '<div class="nx-res" role="listbox"></div>';
    anchor.parentNode.insertBefore(wrap, anchor);
    var input = wrap.querySelector('input'), box = wrap.querySelector('.nx-res'), cur = -1, timer;

    function setPh() {
      input.placeholder = tr('ph');
      input.setAttribute('aria-label', tr('ph'));
    }
    setPh();

    function items() { return box.querySelectorAll('.nx-item'); }
    function mark(i) {
      var it = items(); if (!it.length) return;
      cur = (i + it.length) % it.length;
      it.forEach(function (n, k) { n.classList.toggle('act', k === cur); });
      it[cur].scrollIntoView({ block: 'nearest' });
    }
    function render() {
      var q = input.value.trim();
      if (!q.length) { box.classList.remove('open'); return; }
      if (!index) { box.innerHTML = '<div class="nx-empty">' + esc(tr('loading')) + '</div>'; box.classList.add('open'); }
      buildIndex().then(function () {
        if (input.value.trim() !== q) return;
        var r = run(q);
        cur = -1;
        if (!r.length) {
          box.innerHTML = '<div class="nx-empty">' + esc(tr('none')) + '</div>';
        } else {
          box.innerHTML = r.map(function (x) {
            return '<a class="nx-item" role="option" href="' + ROOT + PAGES[x.p].f + '" data-q="' + esc(q) + '">' +
              '<div class="nx-page">' + esc(pageTitle(PAGES[x.p])) + '</div>' +
              '<div class="nx-snip">' + snippet(x.s, q) + '</div></a>';
          }).join('');
        }
        box.classList.add('open');
      });
    }
    renderSearchRef = function () { setPh(); if (input.value.trim()) render(); };

    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(render, 100); });
    input.addEventListener('focus', function () { buildIndex(); if (input.value.trim().length) render(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); mark(cur + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); mark(cur - 1); }
      else if (e.key === 'Escape') { box.classList.remove('open'); input.blur(); }
      else if (e.key === 'Enter') {
        var it = items(); if (!it.length) return;
        e.preventDefault(); it[cur > -1 ? cur : 0].click();
      }
    });
    box.addEventListener('click', function (e) {
      var a = e.target.closest('.nx-item'); if (!a) return;
      try { sessionStorage.setItem('nx-hl', a.getAttribute('data-q') || ''); } catch (er) {}
    });
    document.addEventListener('pointerdown', function (e) { if (!wrap.contains(e.target)) box.classList.remove('open'); });
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '') && !(document.activeElement || {}).isContentEditable) {
        e.preventDefault(); input.focus();
      }
    });
  }

  var settingsModal = null, settingsTriggerSpan = null;

  function moveSegThumb(seg) {
    if (!seg) return;
    var thumb = seg.querySelector('.nx-seg-thumb');
    var active = seg.querySelector('button.on');
    if (!thumb || !active) return;
    thumb.style.width = active.offsetWidth + 'px';
    thumb.style.transform = 'translateX(' + active.offsetLeft + 'px)';
  }

  function syncSettingsThumbs() {
    if (!settingsModal) return;
    moveSegThumb(settingsModal.querySelector('#nx-set-lang-seg'));
    moveSegThumb(settingsModal.querySelector('#nx-set-theme-seg'));
    moveSegThumb(settingsModal.querySelector('#nx-set-opt-seg'));
  }

  function ensureSettingsModal() {
    if (settingsModal) return settingsModal;
    settingsModal = document.createElement('div');
    settingsModal.className = 'nx-modal-bg';
    settingsModal.id = 'nx-settings-modal';
    settingsModal.setAttribute('aria-hidden', 'true');
    settingsModal.innerHTML =
      '<div class="nx-modal-card" role="dialog" aria-modal="true" aria-labelledby="nx-set-h">' +
      '<div class="nx-modal-head"><h2 id="nx-set-h"></h2><button type="button" class="nx-modal-x" id="nx-set-x" aria-label="Close">✕</button></div>' +
      '<div class="nx-set-row nx-row-seg"><div class="nx-set-info"><span class="nx-set-label" id="nx-set-lang-l"></span><span class="nx-set-desc" id="nx-set-lang-d"></span></div>' +
      '<div class="nx-seg" id="nx-set-lang-seg"><span class="nx-seg-thumb" aria-hidden="true"></span><button type="button" data-slang="en">EN</button><button type="button" data-slang="ru">RU</button><button type="button" data-slang="uk">UK</button></div></div>' +
      '<div class="nx-set-row nx-row-seg"><div class="nx-set-info"><span class="nx-set-label" id="nx-set-theme-l"></span><span class="nx-set-desc" id="nx-set-theme-d"></span></div>' +
      '<div class="nx-seg" id="nx-set-theme-seg"><span class="nx-seg-thumb" aria-hidden="true"></span><button type="button" data-stheme="dark" id="nx-st-dark"></button><button type="button" data-stheme="light" id="nx-st-light"></button></div></div>' +
      '<div class="nx-set-row nx-row-col"><div class="nx-set-info"><span class="nx-set-label" id="nx-set-opt-l"></span><span class="nx-set-desc" id="nx-set-opt-d"></span></div>' +
      '<div class="nx-seg nx-opt-seg" id="nx-set-opt-seg"><span class="nx-seg-thumb" aria-hidden="true"></span>' +
      '<button type="button" data-sopt="max"></button>' +
      '<button type="button" data-sopt="high"></button>' +
      '<button type="button" data-sopt="med"></button>' +
      '<button type="button" data-sopt="low"></button>' +
      '<button type="button" data-sopt="min"></button></div></div>' +
      '<div class="nx-set-row"><div class="nx-set-info"><span class="nx-set-label" id="nx-set-notif-l"></span><span class="nx-set-desc" id="nx-set-notif-d"></span></div>' +
      '<button type="button" class="nx-toggle" id="nx-set-notif-sw" role="switch" aria-checked="true"></button></div>' +
      '</div>';
    document.body.appendChild(settingsModal);

    function close() {
      settingsModal.classList.remove('open');
      settingsModal.setAttribute('aria-hidden', 'true');
    }
    settingsModal.querySelector('#nx-set-x').addEventListener('click', close);
    settingsModal.addEventListener('mousedown', function (e) { if (e.target === settingsModal) close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && settingsModal.classList.contains('open')) close();
    });
    settingsModal.querySelectorAll('[data-slang]').forEach(function (b) {
      b.addEventListener('click', function () { setSiteLang(b.getAttribute('data-slang')); });
    });
    settingsModal.querySelectorAll('[data-stheme]').forEach(function (b) {
      b.addEventListener('click', function () { setSiteTheme(b.getAttribute('data-stheme')); });
    });
    settingsModal.querySelectorAll('[data-sopt]').forEach(function (b) {
      b.addEventListener('click', function () { setOptLevel(b.getAttribute('data-sopt')); });
    });
    settingsModal.querySelector('#nx-set-notif-sw').addEventListener('click', function () {
      setNotifsEnabled(!getNotifsEnabled());
    });
    window.addEventListener('resize', syncSettingsThumbs, { passive: true });
    syncSettingsModal();
    return settingsModal;
  }

  function syncSettingsModal() {
    if (settingsTriggerSpan) settingsTriggerSpan.textContent = tr('settings');
    if (!settingsModal) return;
    settingsModal.querySelector('#nx-set-h').textContent = tr('setTitle');
    settingsModal.querySelector('#nx-set-lang-l').textContent = tr('setLang');
    settingsModal.querySelector('#nx-set-lang-d').textContent = tr('setLangDesc');
    settingsModal.querySelector('#nx-set-theme-l').textContent = tr('setTheme');
    settingsModal.querySelector('#nx-set-theme-d').textContent = tr('setThemeDesc');
    settingsModal.querySelector('#nx-st-dark').innerHTML = ICON_MOON + '<span>' + esc(tr('dark')) + '</span>';
    settingsModal.querySelector('#nx-st-light').innerHTML = ICON_SUN + '<span>' + esc(tr('light')) + '</span>';
    settingsModal.querySelector('#nx-set-notif-l').textContent = tr('setNotif');
    settingsModal.querySelector('#nx-set-notif-d').textContent = tr('setNotifDesc');
    var curL = lang();
    settingsModal.querySelectorAll('[data-slang]').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-slang') === curL);
    });
    var curT = getTheme();
    settingsModal.querySelectorAll('[data-stheme]').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-stheme') === curT);
    });
    var curO = getOptLevel();
    settingsModal.querySelector('#nx-set-opt-l').textContent = tr('setOpt');
    settingsModal.querySelector('#nx-set-opt-d').textContent = tr('optd_' + curO);
    settingsModal.querySelectorAll('[data-sopt]').forEach(function (b) {
      var lv = b.getAttribute('data-sopt');
      b.textContent = tr('opt_' + lv);
      b.classList.toggle('on', lv === curO);
    });
    var nSw = settingsModal.querySelector('#nx-set-notif-sw');
    nSw.setAttribute('aria-checked', String(getNotifsEnabled()));
    nSw.setAttribute('aria-label', tr('setNotif'));
    requestAnimationFrame(syncSettingsThumbs);
  }

  function mountSettingsTab() {
    var nav = document.querySelector('#site-menu .menu-links');
    if (!nav || document.getElementById('nx-settings-btn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'nx-settings-btn';
    btn.className = 'menu-link nx-settings-trigger';
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="3.2"></circle>' +
      '<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"></path>' +
      '</svg><span>' + esc(tr('settings')) + '</span>';
    settingsTriggerSpan = btn.querySelector('span');
    btn.addEventListener('click', function () {
      var closeBtn = document.getElementById('menu-close');
      var scrim = document.getElementById('menu-scrim');
      if (scrim) scrim.click();
      else if (closeBtn) closeBtn.click();
      var m = ensureSettingsModal();
      syncSettingsModal();
      requestAnimationFrame(function () {
        m.classList.add('open');
        m.setAttribute('aria-hidden', 'false');
        requestAnimationFrame(syncSettingsThumbs);
      });
    });
    nav.appendChild(btn);
  }

  function initNxLiquidMenu() {
    var toggle = document.getElementById('menu-toggle');
    var menu = document.getElementById('site-menu');
    if (!toggle || !menu || toggle.dataset.nxLiquid) return;
    toggle.dataset.nxLiquid = '1';

    var slot = document.createElement('span');
    slot.className = 'nx-toggle-slot';
    slot.setAttribute('aria-hidden', 'true');
    toggle.parentNode.insertBefore(slot, toggle);
    document.body.appendChild(toggle);

    toggle.classList.add('nx-liquid-toggle');
    toggle.innerHTML = '<span class="nx-burger" aria-hidden="true"><span></span><span></span><span></span></span>';
    menu.classList.add('nx-liquid-menu');

    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'nx-menu-goo');
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS(svgNS, 'path');
    path.setAttribute('class', 'nx-menu-goo-path');
    svg.appendChild(path);
    menu.parentNode.insertBefore(svg, menu);

    var bx = 0, by = 0, br = 22, W = window.innerWidth, H = window.innerHeight, pw = 320;

    function syncSlot() {
      var r = slot.getBoundingClientRect();
      W = window.innerWidth || 1;
      H = window.innerHeight || 1;
      if (r.width > 0) {
        toggle.style.left = r.left + 'px';
        toggle.style.top = r.top + 'px';
        bx = r.left + r.width * 0.5;
        by = r.top + r.height * 0.5;
        br = r.width * 0.5;
      }
      pw = menu.offsetWidth || (W >= 769 ? W * 0.33333 : W * 0.78);
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    }

    function tagMenuItems() {
      var items = [];
      var head = menu.querySelector('.menu-head');
      if (head) items.push(head);
      menu.querySelectorAll('.menu-links > *').forEach(function (el) { items.push(el); });
      var themeRow = menu.querySelector('.menu-theme');
      if (themeRow) items.push(themeRow);
      var langRow = menu.querySelector('.menu-languages');
      if (langRow) items.push(langRow);
      items.forEach(function (el, idx) {
        el.classList.add('nx-m-item');
        el.style.setProperty('--nx-md', (110 + idx * 45) + 'ms');
      });
    }

    function smoothstep(a, b, x) {
      var t = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    }

    function buildPath(p) {
      var R = 28;
      var xEdge = W + 6 - p * (pw + 6);
      var d = xEdge - bx;
      var topY = 0;
      var botY = H;

      if (d > br + 24) {
        toggle.classList.remove('nx-merged');
        return 'M ' + (W + 8) + ' ' + topY +
          ' L ' + (xEdge + R) + ' ' + topY +
          ' Q ' + xEdge + ' ' + topY + ' ' + xEdge + ' ' + R +
          ' L ' + xEdge + ' ' + (botY - R) +
          ' Q ' + xEdge + ' ' + botY + ' ' + (xEdge + R) + ' ' + botY +
          ' L ' + (W + 8) + ' ' + botY + ' Z';
      }

      if (d > -br) {
        toggle.classList.add('nx-merged');
        var attach = smoothstep(br + 24, br - 4, d);
        var spread = br + 22 + (1 - attach) * 14;
        var y1 = Math.max(R, by - spread);
        var y2 = Math.min(botY - R, by + spread);
        var pull = Math.max(0, d) * 0.55;
        var c1y = by - br * (1.28 - 0.18 * attach);
        var c2y = by + br * (1.28 - 0.18 * attach);
        var cxTip = bx + (1 - attach) * (xEdge - bx) * 0.32;
        var rEff = br * (0.94 + 0.06 * attach);
        var arcCtrlX = cxTip + rEff * 0.35 + pull * 0.45;
        return 'M ' + (W + 8) + ' ' + topY +
          ' L ' + (xEdge + R) + ' ' + topY +
          ' Q ' + xEdge + ' ' + topY + ' ' + xEdge + ' ' + R +
          ' L ' + xEdge + ' ' + y1 +
          ' C ' + xEdge + ' ' + c1y + ' ' + arcCtrlX + ' ' + (by - rEff) + ' ' + cxTip + ' ' + (by - rEff) +
          ' A ' + rEff + ' ' + rEff + ' 0 0 0 ' + cxTip + ' ' + (by + rEff) +
          ' C ' + arcCtrlX + ' ' + (by + rEff) + ' ' + xEdge + ' ' + c2y + ' ' + xEdge + ' ' + y2 +
          ' L ' + xEdge + ' ' + (botY - R) +
          ' Q ' + xEdge + ' ' + botY + ' ' + (xEdge + R) + ' ' + botY +
          ' L ' + (W + 8) + ' ' + botY + ' Z';
      }

      toggle.classList.add('nx-merged');
      var tail = smoothstep(-br - 40, -br, d);
      if (tail > 0.005) {
        var bump = br * 0.52 * tail;
        var spread2 = br + 26;
        var y1b = Math.max(R, by - spread2);
        var y2b = Math.min(botY - R, by + spread2);
        var peakX = xEdge - bump;
        return 'M ' + (W + 8) + ' ' + topY +
          ' L ' + (xEdge + R) + ' ' + topY +
          ' Q ' + xEdge + ' ' + topY + ' ' + xEdge + ' ' + R +
          ' L ' + xEdge + ' ' + y1b +
          ' C ' + xEdge + ' ' + (by - br * 0.7) + ' ' + peakX + ' ' + (by - br * 0.65) + ' ' + peakX + ' ' + by +
          ' C ' + peakX + ' ' + (by + br * 0.65) + ' ' + xEdge + ' ' + (by + br * 0.7) + ' ' + xEdge + ' ' + y2b +
          ' L ' + xEdge + ' ' + (botY - R) +
          ' Q ' + xEdge + ' ' + botY + ' ' + (xEdge + R) + ' ' + botY +
          ' L ' + (W + 8) + ' ' + botY + ' Z';
      }

      return 'M ' + (W + 8) + ' ' + topY +
        ' L ' + (xEdge + R) + ' ' + topY +
        ' Q ' + xEdge + ' ' + topY + ' ' + xEdge + ' ' + R +
        ' L ' + xEdge + ' ' + (botY - R) +
        ' Q ' + xEdge + ' ' + botY + ' ' + (xEdge + R) + ' ' + botY +
        ' L ' + (W + 8) + ' ' + botY + ' Z';
    }

    var prog = 0, target = 0, animId = 0, startTs = 0, startProg = 0;

    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
    function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

    function renderFrame(p) {
      path.setAttribute('d', buildPath(p));
    }

    function step(ts) {
      if (!startTs) startTs = ts;
      var dur = target === 1 ? 420 : 340;
      var raw = Math.min(1, (ts - startTs) / dur);
      var eased = target === 1 ? easeOutCubic(raw) : easeInOutCubic(raw);
      prog = startProg + (target - startProg) * eased;
      renderFrame(prog);
      if (raw < 1) {
        animId = requestAnimationFrame(step);
      } else {
        animId = 0;
        prog = target;
        if (prog === 0) {
          svg.classList.remove('is-active');
          toggle.classList.remove('nx-merged');
        } else {
          renderFrame(1);
        }
        if (typeof window.nxPauseParticles === 'function') window.nxPauseParticles(false);
      }
    }

    function animateTo(open) {
      syncSlot();
      tagMenuItems();
      target = open ? 1 : 0;
      var instant = getOptLevel() === 'max' || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (animId) { cancelAnimationFrame(animId); animId = 0; }
      if (instant) {
        prog = target;
        if (open) {
          svg.classList.add('is-active');
          renderFrame(1);
          toggle.classList.add('nx-merged');
        } else {
          svg.classList.remove('is-active');
          toggle.classList.remove('nx-merged');
        }
        return;
      }
      svg.classList.add('is-active');
      startProg = prog;
      startTs = 0;
      if (typeof window.nxPauseParticles === 'function') window.nxPauseParticles(true);
      animId = requestAnimationFrame(step);
    }

    var lastOpen = menu.classList.contains('is-open');
    new MutationObserver(function () {
      var isOpen = menu.classList.contains('is-open');
      if (isOpen !== lastOpen) {
        lastOpen = isOpen;
        animateTo(isOpen);
      }
    }).observe(menu, { attributes: true, attributeFilter: ['class'] });

    window.addEventListener('resize', function () {
      syncSlot();
      if (prog > 0) renderFrame(prog);
    }, { passive: true });
    window.addEventListener('load', syncSlot);
    syncSlot();
    tagMenuItems();
  }

  var oobeModal = null, oobeStep = 0;

  function hasExistingSession() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && /^sb-.*-auth-token$/i.test(k)) {
          var v = localStorage.getItem(k);
          if (v && v.indexOf('access_token') > -1) return true;
        }
      }
    } catch (e) {}
    return false;
  }

  function renderOobe() {
    if (!oobeModal) return;
    var card = oobeModal.querySelector('.nx-modal-card');
    var curL = lang(), curT = getTheme();
    var dots = '<div class="nx-oobe-steps">' +
      '<span class="nx-oobe-dot' + (oobeStep >= 0 ? ' on' : '') + '"></span>' +
      '<span class="nx-oobe-dot' + (oobeStep >= 1 ? ' on' : '') + '"></span>' +
      '<span class="nx-oobe-dot' + (oobeStep >= 2 ? ' on' : '') + '"></span></div>';

    if (oobeStep === 0) {
      card.innerHTML = dots +
        '<div class="nx-oobe-body">' +
        '<h2 class="nx-oobe-title">' + esc(tr('oobeWelcome')) + '</h2>' +
        '<p class="nx-oobe-sub">' + esc(tr('oobeLangSub')) + '</p>' +
        '<div class="nx-oobe-opts">' +
        '<button type="button" class="nx-oobe-opt' + (curL === 'en' ? ' on' : '') + '" data-olang="en">English</button>' +
        '<button type="button" class="nx-oobe-opt' + (curL === 'ru' ? ' on' : '') + '" data-olang="ru">Русский</button>' +
        '<button type="button" class="nx-oobe-opt' + (curL === 'uk' ? ' on' : '') + '" data-olang="uk">Українська</button>' +
        '</div>' +
        '<div class="nx-oobe-actions"><button type="button" class="nx-oobe-btn" id="nx-oobe-next">' + esc(tr('oobeNext')) + '</button></div></div>';
      card.querySelectorAll('[data-olang]').forEach(function (b) {
        b.addEventListener('click', function () {
          card.querySelectorAll('[data-olang]').forEach(function (x) { x.classList.toggle('on', x === b); });
          setSiteLang(b.getAttribute('data-olang'));
        });
      });
      card.querySelector('#nx-oobe-next').addEventListener('click', function () { oobeStep = 1; renderOobe(); });
    } else if (oobeStep === 1) {
      card.innerHTML = dots +
        '<div class="nx-oobe-body">' +
        '<h2 class="nx-oobe-title">' + esc(tr('oobeThemeTitle')) + '</h2>' +
        '<p class="nx-oobe-sub">' + esc(tr('oobeThemeSub')) + '</p>' +
        '<div class="nx-oobe-opts cols2">' +
        '<button type="button" class="nx-oobe-opt' + (curT === 'dark' ? ' on' : '') + '" data-otheme="dark">' + ICON_MOON + '<span>' + esc(tr('dark')) + '</span></button>' +
        '<button type="button" class="nx-oobe-opt' + (curT === 'light' ? ' on' : '') + '" data-otheme="light">' + ICON_SUN + '<span>' + esc(tr('light')) + '</span></button>' +
        '</div>' +
        '<div class="nx-oobe-actions">' +
        '<button type="button" class="nx-oobe-btn ghost" id="nx-oobe-back">' + esc(tr('oobeBack')) + '</button>' +
        '<button type="button" class="nx-oobe-btn" id="nx-oobe-next">' + esc(tr('oobeNext')) + '</button></div></div>';
      card.querySelectorAll('[data-otheme]').forEach(function (b) {
        b.addEventListener('click', function () {
          setSiteTheme(b.getAttribute('data-otheme'));
          renderOobe();
        });
      });
      card.querySelector('#nx-oobe-back').addEventListener('click', function () { oobeStep = 0; renderOobe(); });
      card.querySelector('#nx-oobe-next').addEventListener('click', function () { oobeStep = 2; renderOobe(); });
    } else {
      var loggedIn = hasExistingSession();
      card.innerHTML = dots +
        '<div class="nx-oobe-body">' +
        '<h2 class="nx-oobe-title">' + esc(tr('oobeAccTitle')) + '</h2>' +
        '<p class="nx-oobe-sub">' + esc(tr('oobeAccSub')) + '</p>' +
        '<div class="nx-oobe-actions">' +
        '<button type="button" class="nx-oobe-btn ghost" id="nx-oobe-back">' + esc(tr('oobeBack')) + '</button>' +
        (loggedIn
          ? '<button type="button" class="nx-oobe-btn" id="nx-oobe-skip">' + esc(tr('oobeDone')) + '</button>'
          : '<button type="button" class="nx-oobe-btn ghost" id="nx-oobe-skip">' + esc(tr('oobeSkip')) + '</button>' +
            '<a class="nx-oobe-btn" id="nx-oobe-login" href="' + ROOT + 'Auth/login.html">' + esc(tr('oobeLogin')) + '</a>') +
        '</div></div>';
      card.querySelector('#nx-oobe-back').addEventListener('click', function () { oobeStep = 1; renderOobe(); });
      card.querySelector('#nx-oobe-skip').addEventListener('click', finishOobe);
      var lBtn = card.querySelector('#nx-oobe-login');
      if (lBtn) lBtn.addEventListener('click', function () { try { localStorage.setItem('nixelos-oobe-done', '1'); } catch (e) {} });
    }
  }

  function finishOobe() {
    try { localStorage.setItem('nixelos-oobe-done', '1'); } catch (e) {}
    if (oobeModal) {
      oobeModal.classList.remove('open');
      setTimeout(function () { if (oobeModal && oobeModal.parentNode) oobeModal.remove(); oobeModal = null; }, 280);
    }
  }

  function maybeMountOobe() {
    if (/\/Auth\//i.test(location.pathname)) return;
    try { if (localStorage.getItem('nixelos-oobe-done') === '1') return; } catch (e) { return; }
    oobeModal = document.createElement('div');
    oobeModal.className = 'nx-modal-bg';
    oobeModal.id = 'nx-oobe-modal';
    oobeModal.innerHTML = '<div class="nx-modal-card" role="dialog" aria-modal="true"></div>';
    document.body.appendChild(oobeModal);
    oobeStep = 0;
    renderOobe();
    requestAnimationFrame(function () { if (oobeModal) oobeModal.classList.add('open'); });
  }

  function syncAllSiteUI() {
    if (_langAnimBusy) return;
    if (renderSearchRef) renderSearchRef();
    syncSettingsModal();
    if (oobeModal) renderOobe();
  }

  function bindGlobalSync() {
    document.addEventListener('click', function (e) {
      var ts = e.target.closest && e.target.closest('#theme-switch');
      if (ts) setTimeout(syncAllSiteUI, 30);
    }, true);

    window.addEventListener('nixelos-themechange', syncAllSiteUI);
    window.addEventListener('storage', function (e) {
      if (e.key === 'nixelos-lang') {
        var nl = lang();
        document.documentElement.lang = nl;
        if (typeof window.__nxApplyPageLang === 'function') {
          try { window.__nxApplyPageLang(nl); } catch (er) {}
        }
        syncAllSiteUI();
      } else if (e.key === 'nixelos-opt') {
        document.documentElement.dataset.opt = getOptLevel();
        syncAllSiteUI();
      } else if (e.key === 'nixelos-theme' || e.key === 'nixelos-notifs') {
        syncAllSiteUI();
      }
    });
  }

  function highlight() {
    var q;
    try { q = sessionStorage.getItem('nx-hl'); sessionStorage.removeItem('nx-hl'); } catch (e) {}
    if (!q) return;
    var words = norm(q).split(' ').filter(Boolean);
    if (!words.length) return;
    setTimeout(function () {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) {
          var p = n.parentElement;
          if (!p || p.closest('header,aside,script,style,.nx-search,canvas,.nx-modal-bg')) return NodeFilter.FILTER_REJECT;
          return n.nodeValue.trim().length > 1 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      }), n, hit = null, at = 0, word;
      while ((n = w.nextNode())) {
        var low = n.nodeValue.toLowerCase().replace(/ё/g, 'е');
        for (var i = 0; i < words.length; i++) {
          at = low.indexOf(words[i]);
          if (at > -1) { word = words[i]; break; }
        }
        if (at > -1) { hit = n; break; }
      }
      if (!hit) return;
      try {
        var r = document.createRange();
        r.setStart(hit, at); r.setEnd(hit, at + word.length);
        var m = document.createElement('mark'); m.className = 'nx-hl';
        r.surroundContents(m);
        m.scrollIntoView({ block: 'center', behavior: 'smooth' });
        setTimeout(function () { m.classList.add('fade'); }, 3500);
        setTimeout(function () { if (m.parentNode) { m.replaceWith.apply(m, m.childNodes); } }, 4300);
      } catch (e) {}
    }, 700);
  }

  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  function initNxParticlesWebGL(canvas) {
    var gl = null;
    try {
      gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false }) ||
           canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false });
    } catch (e) { return false; }
    if (!gl) return false;

    var vsSrc =
      'attribute vec2 a_pos;' +
      'attribute vec2 a_vel;' +
      'attribute float a_size;' +
      'attribute float a_alpha;' +
      'attribute vec3 a_color;' +
      'uniform vec2 u_res;' +
      'uniform float u_time;' +
      'uniform float u_dpr;' +
      'varying float v_alpha;' +
      'varying vec3 v_color;' +
      'void main(){' +
        'vec2 pad = vec2(24.0);' +
        'vec2 span = u_res + pad * 2.0;' +
        'vec2 pos = mod(a_pos + a_vel * u_time + pad, span) - pad;' +
        'vec2 clip = (pos / u_res) * 2.0 - 1.0;' +
        'gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);' +
        'gl_PointSize = a_size * u_dpr;' +
        'v_alpha = a_alpha;' +
        'v_color = a_color;' +
      '}';

    var fsSrc =
      'precision mediump float;' +
      'varying float v_alpha;' +
      'varying vec3 v_color;' +
      'void main(){' +
        'vec2 d = gl_PointCoord - vec2(0.5);' +
        'float r = length(d) * 2.0;' +
        'if(r > 1.0) discard;' +
        'float fall = exp(-r * r * 3.8) * (1.0 - r * r);' +
        'float a = fall * v_alpha;' +
        'gl_FragColor = vec4(v_color * a, a);' +
      '}';

    function compile(type, src) {
      var sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { gl.deleteShader(sh); return null; }
      return sh;
    }

    var vs = compile(gl.VERTEX_SHADER, vsSrc);
    var fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return false;
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;

    gl.useProgram(prog);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);

    var stride = 9 * 4;
    var locPos = gl.getAttribLocation(prog, 'a_pos');
    var locVel = gl.getAttribLocation(prog, 'a_vel');
    var locSize = gl.getAttribLocation(prog, 'a_size');
    var locAlpha = gl.getAttribLocation(prog, 'a_alpha');
    var locColor = gl.getAttribLocation(prog, 'a_color');
    var uRes = gl.getUniformLocation(prog, 'u_res');
    var uTime = gl.getUniformLocation(prog, 'u_time');
    var uDpr = gl.getUniformLocation(prog, 'u_dpr');

    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(locVel);
    gl.vertexAttribPointer(locVel, 2, gl.FLOAT, false, stride, 8);
    gl.enableVertexAttribArray(locSize);
    gl.vertexAttribPointer(locSize, 1, gl.FLOAT, false, stride, 16);
    gl.enableVertexAttribArray(locAlpha);
    gl.vertexAttribPointer(locAlpha, 1, gl.FLOAT, false, stride, 20);
    gl.enableVertexAttribArray(locColor);
    gl.vertexAttribPointer(locColor, 3, gl.FLOAT, false, stride, 24);

    var palette = [
      [79 / 255, 111 / 255, 1],
      [147 / 255, 91 / 255, 1],
      [73 / 255, 177 / 255, 1]
    ];

    var width = 0, height = 0, lastW = 0, lastH = 0, count = 0;
    var rafId = 0, extPaused = false, elapsed = 0, lastTs = 0;
    var isCoarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    var dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1.25 : 1.5);
    var frameStep = isCoarse ? (1000 / 30) : (1000 / 45);

    function shouldRun() {
      if (document.hidden || extPaused) return false;
      var opt = getOptLevel();
      if (opt === 'max' || opt === 'high') return false;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return true;
    }

    function resize(force) {
      var w = window.innerWidth || 1;
      var h = window.innerHeight || 1;
      if (!force && isCoarse && w === lastW && Math.abs(h - lastH) < 110) return;
      lastW = w;
      lastH = h;
      width = w;
      height = h;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uDpr, dpr);

      var maxCount = isCoarse ? 26 : 42;
      count = Math.min(maxCount, Math.max(16, Math.floor(w / 32)));
      var data = new Float32Array(count * 9);
      for (var i = 0; i < count; i++) {
        var o = i * 9;
        var col = palette[i % palette.length];
        data[o] = Math.random() * w;
        data[o + 1] = Math.random() * h;
        data[o + 2] = ((Math.random() - 0.5) * 0.22) * 60;
        data[o + 3] = -(0.12 + Math.random() * 0.36) * 60;
        data[o + 4] = 28 + Math.random() * 34;
        data[o + 5] = 0.14 + Math.random() * 0.32;
        data[o + 6] = col[0];
        data[o + 7] = col[1];
        data[o + 8] = col[2];
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    }

    function stop() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    }

    function tick(ts) {
      if (!shouldRun()) { rafId = 0; return; }
      rafId = requestAnimationFrame(tick);
      if (lastTs && (ts - lastTs) < frameStep) return;
      var dt = lastTs ? Math.min(0.1, (ts - lastTs) / 1000) : 0;
      lastTs = ts;
      elapsed += dt;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, elapsed);
      gl.drawArrays(gl.POINTS, 0, count);
    }

    function start() {
      if (!shouldRun()) {
        stop();
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        return;
      }
      if (!rafId) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      }
    }

    window.nxPauseParticles = function (paused) {
      extPaused = !!paused;
      if (extPaused) stop();
      else start();
    };

    var rTimer = 0;
    window.addEventListener('resize', function () {
      clearTimeout(rTimer);
      rTimer = setTimeout(function () { resize(false); }, 160);
    }, { passive: true });
    document.addEventListener('visibilitychange', start);
    window.addEventListener('nixelos-optchange', start);
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); stop(); }, false);
    canvas.addEventListener('webglcontextrestored', function () { resize(true); start(); }, false);
    resize(true);
    start();
    return true;
  }

  function initNxParticles() {
    var canvas = document.getElementById('particles');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'particles';
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:.78';
      document.body.insertBefore(canvas, document.body.firstChild);
    }
    if (initNxParticlesWebGL(canvas)) return;

    var ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
    if (!ctx) return;

    var colors = ['79, 111, 255', '147, 91, 255', '73, 177, 255'];
    var sprites = {};
    function getSprite(color, r) {
      var rr = Math.max(2, Math.round(r));
      var key = color + '|' + rr;
      if (sprites[key]) return sprites[key];
      var half = rr + 24;
      var size = half * 2;
      var c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      var g = c.getContext('2d');
      var grad = g.createRadialGradient(half, half, rr * 0.25, half, half, half);
      grad.addColorStop(0, 'rgba(' + color + ', 0.92)');
      grad.addColorStop(Math.min(0.45, rr / half), 'rgba(' + color + ', 0.62)');
      grad.addColorStop(0.7, 'rgba(' + color + ', 0.16)');
      grad.addColorStop(1, 'rgba(' + color + ', 0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
      return (sprites[key] = { c: c, half: half });
    }

    var particles = [];
    var width = 0, height = 0, lastW = 0, lastH = 0;
    var rafId = 0, lastTs = 0, extPaused = false;
    var isCoarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    var frameStep = isCoarse ? (1000 / 24) : (1000 / 30);

    function shouldRun() {
      if (document.hidden || extPaused) return false;
      var opt = getOptLevel();
      if (opt === 'max' || opt === 'high') return false;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return true;
    }

    function resize(force) {
      var w = window.innerWidth || 1;
      var h = window.innerHeight || 1;
      if (!force && isCoarse && w === lastW && Math.abs(h - lastH) < 110) return;
      lastW = w;
      lastH = h;
      width = w;
      height = h;
      canvas.width = w;
      canvas.height = h;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      var maxCount = isCoarse ? 22 : 34;
      var count = Math.min(maxCount, Math.max(14, Math.floor(w / 36)));
      particles = new Array(count);
      for (var i = 0; i < count; i++) {
        var r = 2 + Math.random() * 5;
        var col = colors[Math.floor(Math.random() * colors.length)];
        particles[i] = {
          x: Math.random() * w,
          y: Math.random() * h,
          vy: (0.12 + Math.random() * 0.38) * 60,
          vx: ((Math.random() - 0.5) * 0.22) * 60,
          alpha: 0.12 + Math.random() * 0.28,
          sp: getSprite(col, r)
        };
      }
    }

    function stop() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    }

    function tick(ts) {
      if (!shouldRun()) { rafId = 0; return; }
      rafId = requestAnimationFrame(tick);
      if (lastTs && (ts - lastTs) < frameStep) return;
      var dt = lastTs ? Math.min(0.1, (ts - lastTs) / 1000) : (frameStep / 1000);
      lastTs = ts;
      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.y -= p.vy * dt;
        p.x += p.vx * dt;
        if (p.y < -18) { p.y = height + 18; p.x = Math.random() * width; }
        if (p.x < -18) p.x = width + 18;
        else if (p.x > width + 18) p.x = -18;
        ctx.globalAlpha = p.alpha;
        ctx.drawImage(p.sp.c, (p.x - p.sp.half) | 0, (p.y - p.sp.half) | 0);
      }
      ctx.globalAlpha = 1;
    }

    function start() {
      if (!shouldRun()) {
        stop();
        ctx.clearRect(0, 0, width, height);
        return;
      }
      if (!rafId) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      }
    }

    window.nxPauseParticles = function (paused) {
      extPaused = !!paused;
      if (extPaused) stop();
      else start();
    };

    var rTimer = 0;
    window.addEventListener('resize', function () {
      clearTimeout(rTimer);
      rTimer = setTimeout(function () { resize(false); }, 160);
    }, { passive: true });
    document.addEventListener('visibilitychange', start);
    window.addEventListener('nixelos-optchange', start);
    resize(true);
    start();
  }

  ready(function () {
    initNxParticles();
    mountSearch();
    mountSettingsTab();
    initNxLiquidMenu();
    bindGlobalSync();
    highlight();
    maybeMountOobe();
  });
})();
