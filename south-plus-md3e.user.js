// ==UserScript==
// @name         South Plus MD3E — Material Design 3 Expressive
// @namespace    https://south-plus.net/md3e
// @version      0.0.1
// @description  将 South Plus 重构为 Google Material Design 3 Expressive (MD3E) 视觉风格与现代交互操作逻辑
// @updateURL    https://github.com/nichbar/violentscript/raw/refs/heads/main/south-plus-md3e.user.js
// @downloadURL  https://github.com/nichbar/violentscript/raw/refs/heads/main/south-plus-md3e.user.js
// @match        *://south-plus.net/*
// @match        *://*.south-plus.net/*
// @match        *://south-plus.org/*
// @match        *://*.south-plus.org/*
// @match        *://north-plus.net/*
// @match        *://*.north-plus.net/*
// @match        *://white-plus.net/*
// @match        *://*.white-plus.net/*
// @match        *://level-plus.net/*
// @match        *://*.level-plus.net/*
// @match        *://spring-plus.net/*
// @match        *://*.spring-plus.net/*
// @match        *://summer-plus.net/*
// @match        *://*.summer-plus.net/*
// @match        *://snow-plus.net/*
// @match        *://*.snow-plus.net/*
// @match        *://soul-plus.net/*
// @match        *://*.soul-plus.net/*
// @match        *://blue-plus.net/*
// @match        *://*.blue-plus.net/*
// @match        *://east-plus.net/*
// @match        *://*.east-plus.net/*
// @match        *://imoutolove.me/*
// @match        *://*.imoutolove.me/*
// @exclude      *://*/simple/*
// @exclude      *://*/rss.php*
// @exclude      *://*/pw_ajax.php*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @license      MIT
// ==/UserScript==

(() => {
  // src/themes/md3e/styles/tokens.css
  var tokens_default = ':root{--md-font-brand: "PingFang SC", "HarmonyOS Sans SC", "MiSans", system-ui, -apple-system, sans-serif;--md-font-plain: "PingFang SC", "HarmonyOS Sans SC", "MiSans", system-ui, -apple-system, sans-serif;--md-font-mono: ui-monospace, monospace;--md-radius-xs: 8px;--md-radius-sm: 12px;--md-radius-md: 16px;--md-radius-lg: 24px;--md-radius-xl: 28px;--md-radius-full: 9999px;--md-ease-expressive: cubic-bezier(.38, 1.21, .22, 1);--md-ease-standard: cubic-bezier(.2, 0, 0, 1);--md-elev-1: 0 1px 3px 1px rgba(0, 0, 0, .06), 0 1px 2px 0 rgba(0, 0, 0, .04);--md-elev-2: 0 3px 10px 2px rgba(0, 0, 0, .08), 0 1px 3px 0 rgba(0, 0, 0, .05);--md-font-scale: 1;--md-post-size: 15px}html[data-sp-theme=light],html[data-sp-theme=light][data-sp-palette=sakura]{color-scheme:light;--md-primary: #B33B5F;--md-on-primary: #FFFFFF;--md-primary-container: #FFD9E1;--md-on-primary-container: #3F0018;--md-secondary: #75565E;--md-on-secondary: #FFFFFF;--md-secondary-container: #FFD9E1;--md-on-secondary-container: #2B151B;--md-tertiary: #7B5733;--md-on-tertiary: #FFFFFF;--md-tertiary-container: #FFDCBE;--md-on-tertiary-container: #2D1600;--md-error: #BA1A1A;--md-error-container: #FFDAD6;--md-on-error-container: #410002;--md-surface: #FFF8F8;--md-surface-container-lowest: #FFFFFF;--md-surface-container-low: #FDF0F2;--md-surface-container: #F7EAEC;--md-surface-container-high: #F1E4E6;--md-surface-container-highest: #EBDEE1;--md-on-surface: #22191B;--md-on-surface-variant: #524346;--md-outline: #847376;--md-outline-variant: #E4D0D4;--md-inverse-surface: #382E30;--md-inverse-on-surface: #FEEDEF;--md-scrim: rgba(34, 25, 27, .42)}html[data-sp-theme=dark],html[data-sp-theme=dark][data-sp-palette=sakura]{color-scheme:dark;--md-primary: #FFB1C4;--md-on-primary: #66002A;--md-primary-container: #901E44;--md-on-primary-container: #FFD9E1;--md-secondary: #E4BDC5;--md-on-secondary: #432930;--md-secondary-container: #5B3F46;--md-on-secondary-container: #FFD9E1;--md-tertiary: #EEBD92;--md-on-tertiary: #472A0A;--md-tertiary-container: #60401E;--md-on-tertiary-container: #FFDCBE;--md-error: #FFB4AB;--md-error-container: #93000A;--md-on-error-container: #FFDAD6;--md-surface: #191113;--md-surface-container-lowest: #130C0E;--md-surface-container-low: #22191B;--md-surface-container: #261D1F;--md-surface-container-high: #31272A;--md-surface-container-highest: #3C3234;--md-on-surface: #F0DEE0;--md-on-surface-variant: #D6C2C5;--md-outline: #9F8C90;--md-outline-variant: #524346;--md-inverse-surface: #F0DEE0;--md-inverse-on-surface: #382E30;--md-scrim: rgba(0, 0, 0, .62)}html[data-sp-theme=light][data-sp-palette=violet]{--md-primary: #6750A4;--md-on-primary: #FFFFFF;--md-primary-container: #EADDFF;--md-on-primary-container: #21005D;--md-secondary: #625B71;--md-on-secondary: #FFFFFF;--md-secondary-container: #E8DEF8;--md-on-secondary-container: #1D192B;--md-tertiary: #7D5260;--md-on-tertiary: #FFFFFF;--md-tertiary-container: #FFD8E4;--md-on-tertiary-container: #31111D;--md-surface: #FEF7FF;--md-surface-container-lowest: #FFFFFF;--md-surface-container-low: #F7F2FA;--md-surface-container: #F3EDF7;--md-surface-container-high: #ECE6F0;--md-surface-container-highest: #E6E0E9;--md-on-surface: #1D1B20;--md-on-surface-variant: #49454F;--md-outline: #79747E;--md-outline-variant: #CAC4D0}html[data-sp-theme=dark][data-sp-palette=violet]{--md-primary: #D0BCFF;--md-on-primary: #381E72;--md-primary-container: #4F378B;--md-on-primary-container: #EADDFF;--md-secondary: #CCC2DC;--md-on-secondary: #332D41;--md-secondary-container: #4A4458;--md-on-secondary-container: #E8DEF8;--md-tertiary: #EFB8C8;--md-on-tertiary: #492532;--md-tertiary-container: #633B48;--md-on-tertiary-container: #FFD8E4;--md-surface: #141218;--md-surface-container-lowest: #0F0D13;--md-surface-container-low: #1D1B20;--md-surface-container: #211F26;--md-surface-container-high: #2B2930;--md-surface-container-highest: #36343B;--md-on-surface: #E6E0E9;--md-on-surface-variant: #CAC4D0;--md-outline: #938F99;--md-outline-variant: #49454F}html[data-sp-theme=light][data-sp-palette=ocean]{--md-primary: #1F5FAD;--md-on-primary: #FFFFFF;--md-primary-container: #D6E3FF;--md-on-primary-container: #001B3E;--md-secondary: #555F71;--md-on-secondary: #FFFFFF;--md-secondary-container: #D9E3F8;--md-on-secondary-container: #121C2B;--md-tertiary: #6F5675;--md-on-tertiary: #FFFFFF;--md-tertiary-container: #F8D8FE;--md-on-tertiary-container: #28132F;--md-surface: #F9F9FF;--md-surface-container-lowest: #FFFFFF;--md-surface-container-low: #F2F3FA;--md-surface-container: #ECEEF5;--md-surface-container-high: #E6E8EF;--md-surface-container-highest: #E0E2E9;--md-on-surface: #191C20;--md-on-surface-variant: #44474E;--md-outline: #74777F;--md-outline-variant: #C4C6D0}html[data-sp-theme=dark][data-sp-palette=ocean]{--md-primary: #A9C7FF;--md-on-primary: #003063;--md-primary-container: #00468C;--md-on-primary-container: #D6E3FF;--md-secondary: #BDC7DC;--md-on-secondary: #273141;--md-secondary-container: #3E4759;--md-on-secondary-container: #D9E3F8;--md-tertiary: #DCBCE1;--md-on-tertiary: #3E2845;--md-tertiary-container: #563E5D;--md-on-tertiary-container: #F8D8FE;--md-surface: #111318;--md-surface-container-lowest: #0C0E13;--md-surface-container-low: #191C20;--md-surface-container: #1D2024;--md-surface-container-high: #282A2F;--md-surface-container-highest: #33353A;--md-on-surface: #E2E2E9;--md-on-surface-variant: #C4C6D0;--md-outline: #8E9099;--md-outline-variant: #44474E}html[data-sp-theme=light][data-sp-palette=matcha]{--md-primary: #3B6939;--md-on-primary: #FFFFFF;--md-primary-container: #BCF0B4;--md-on-primary-container: #002204;--md-secondary: #52634F;--md-on-secondary: #FFFFFF;--md-secondary-container: #D5E8CF;--md-on-secondary-container: #111F0F;--md-tertiary: #39656B;--md-on-tertiary: #FFFFFF;--md-tertiary-container: #BCEBF1;--md-on-tertiary-container: #001F23;--md-surface: #F7FBF1;--md-surface-container-lowest: #FFFFFF;--md-surface-container-low: #F1F5EC;--md-surface-container: #EBEFE6;--md-surface-container-high: #E6EAE0;--md-surface-container-highest: #E0E4DB;--md-on-surface: #181D17;--md-on-surface-variant: #424940;--md-outline: #72796F;--md-outline-variant: #C2C9BD}html[data-sp-theme=dark][data-sp-palette=matcha]{--md-primary: #A1D39A;--md-on-primary: #0A390F;--md-primary-container: #235024;--md-on-primary-container: #BCF0B4;--md-secondary: #B9CCB4;--md-on-secondary: #253423;--md-secondary-container: #3B4B38;--md-on-secondary-container: #D5E8CF;--md-tertiary: #A1CED5;--md-on-tertiary: #00363C;--md-tertiary-container: #1F4D53;--md-on-tertiary-container: #BCEBF1;--md-surface: #10150F;--md-surface-container-lowest: #0B0F0A;--md-surface-container-low: #181D17;--md-surface-container: #1C211B;--md-surface-container-high: #272B25;--md-surface-container-highest: #313630;--md-on-surface: #E0E4DB;--md-on-surface-variant: #C2C9BD;--md-outline: #8C9388;--md-outline-variant: #424940}html[data-sp-theme=light][data-sp-palette=amber]{--md-primary: #8C5000;--md-on-primary: #FFFFFF;--md-primary-container: #FFDCBC;--md-on-primary-container: #2D1600;--md-secondary: #735A42;--md-on-secondary: #FFFFFF;--md-secondary-container: #FFDCBC;--md-on-secondary-container: #291806;--md-tertiary: #596339;--md-on-tertiary: #FFFFFF;--md-tertiary-container: #DDE8B3;--md-on-tertiary-container: #171E00;--md-surface: #FFF8F4;--md-surface-container-lowest: #FFFFFF;--md-surface-container-low: #FCF1E8;--md-surface-container: #F6ECE2;--md-surface-container-high: #F0E6DC;--md-surface-container-highest: #EAE0D6;--md-on-surface: #211A14;--md-on-surface-variant: #50453A;--md-outline: #827568;--md-outline-variant: #D4C4B5}html[data-sp-theme=dark][data-sp-palette=amber]{--md-primary: #FFB870;--md-on-primary: #4B2800;--md-primary-container: #6A3B00;--md-on-primary-container: #FFDCBC;--md-secondary: #E2C1A4;--md-on-secondary: #412C18;--md-secondary-container: #59422C;--md-on-secondary-container: #FFDCBC;--md-tertiary: #C1CC99;--md-on-tertiary: #2C340F;--md-tertiary-container: #424B24;--md-on-tertiary-container: #DDE8B3;--md-surface: #18120C;--md-surface-container-lowest: #120D08;--md-surface-container-low: #211A14;--md-surface-container: #251E18;--md-surface-container-high: #302922;--md-surface-container-highest: #3B332C;--md-on-surface: #EFE0D4;--md-on-surface-variant: #D4C4B5;--md-outline: #9C8E80;--md-outline-variant: #50453A}html[data-sp-theme=light][data-sp-palette=white]{--md-primary: #1F1F24;--md-on-primary: #FFFFFF;--md-primary-container: #EFEFF2;--md-on-primary-container: #18181B;--md-secondary: #52525B;--md-on-secondary: #FFFFFF;--md-secondary-container: #F2F2F5;--md-on-secondary-container: #27272A;--md-tertiary: #3F3F46;--md-on-tertiary: #FFFFFF;--md-tertiary-container: #F4F4F6;--md-on-tertiary-container: #1F1F24;--md-surface: #FFFFFF;--md-surface-container-lowest: #FFFFFF;--md-surface-container-low: #FAFAFB;--md-surface-container: #F4F4F6;--md-surface-container-high: #EFEFF2;--md-surface-container-highest: #E7E7EB;--md-on-surface: #18181B;--md-on-surface-variant: #52525B;--md-outline: #A1A1AA;--md-outline-variant: #E4E4E7;--md-inverse-surface: #27272A;--md-inverse-on-surface: #FAFAFA}html[data-sp-theme=dark][data-sp-palette=white]{--md-primary: #F4F4F5;--md-on-primary: #18181B;--md-primary-container: #2E2E33;--md-on-primary-container: #F4F4F5;--md-secondary: #D4D4D8;--md-on-secondary: #18181B;--md-secondary-container: #323238;--md-on-secondary-container: #F4F4F5;--md-tertiary: #E4E4E7;--md-on-tertiary: #18181B;--md-tertiary-container: #3A3A40;--md-on-tertiary-container: #F4F4F5;--md-surface: #0F0F11;--md-surface-container-lowest: #0B0B0D;--md-surface-container-low: #17171A;--md-surface-container: #1D1D21;--md-surface-container-high: #26262B;--md-surface-container-highest: #303036;--md-on-surface: #F4F4F5;--md-on-surface-variant: #B4B4BC;--md-outline: #71717A;--md-outline-variant: #34343B;--md-inverse-surface: #F4F4F5;--md-inverse-on-surface: #18181B}html[data-sp-font=small]{--md-font-scale: .92;--md-post-size: 13.5px}html[data-sp-font=medium]{--md-font-scale: 1;--md-post-size: 15px}html[data-sp-font=large]{--md-font-scale: 1.12;--md-post-size: 17px}html[data-sp-font=xlarge]{--md-font-scale: 1.24;--md-post-size: 19px}html.sp-md3e-loading body{opacity:0!important;background:var(--md-surface)!important}html.sp-md3e-ready body{opacity:1!important;margin:0!important;padding:0!important;background:var(--md-surface)!important;color:var(--md-on-surface)!important;font-family:var(--md-font-plain)!important;font-size:calc(14px * var(--md-font-scale))!important;line-height:1.55!important;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility;-webkit-text-size-adjust:100%;text-size-adjust:100%;transition:background-color .2s var(--md-ease-standard),color .2s var(--md-ease-standard)}html.sp-md3e-modal-open,html.sp-md3e-modal-open body{overflow:hidden!important;overscroll-behavior:none}html.sp-md3e-ready #wrapA,html.sp-md3e-ready #footer,html.sp-md3e-ready #toptool{display:none!important}';

  // src/themes/md3e/styles/core.css
  var core_default = '#sp-md3e-shell,#sp-md3e-shell *,.m3-bottom-nav,.m3-bottom-nav *,.m3-drawer,.m3-drawer *,.m3-dialog,.m3-dialog *,.m3-popover,.m3-popover *,.m3-lightbox,.m3-lightbox *,.m3-snackbar,.m3-fab,.m3-qreply-fab{box-sizing:border-box}:where(#sp-md3e-shell a){color:inherit;text-decoration:none}.m3-icon{width:20px;height:20px;display:inline-block;flex-shrink:0;vertical-align:middle}.m3-icon-lg{width:24px;height:24px}#sp-md3e-shell{min-height:100vh;min-height:100dvh;display:flex;overflow-x:clip;background:var(--md-surface);color:var(--md-on-surface)}#sp-md3e-shell .m3-btn,#sp-md3e-shell .m3-icon-btn,#sp-md3e-shell .m3-chip,#sp-md3e-shell .m3-seg-btn,.m3-bottom-nav,.m3-bnav-item,.m3-fab,.m3-qreply-fab,.m3-drawer,.m3-dialog{-webkit-tap-highlight-color:transparent}.m3-main-col{flex:1;min-width:0;width:100%;display:flex;flex-direction:column}.m3-topbar{position:sticky;top:0;z-index:800;height:calc(56px + env(safe-area-inset-top));padding:env(safe-area-inset-top) max(12px,env(safe-area-inset-right)) 0 max(12px,env(safe-area-inset-left));display:flex;align-items:center;gap:8px;background:color-mix(in srgb,var(--md-surface) 90%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid color-mix(in srgb,var(--md-outline-variant) 70%,transparent)}.m3-brand{display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 11px 0 5px;border-radius:var(--md-radius-full);background:var(--md-surface-container);border:1px solid color-mix(in srgb,var(--md-outline-variant) 75%,transparent);font-family:var(--md-font-brand);font-size:14.5px;font-weight:700;letter-spacing:-.01em;color:var(--md-on-surface);flex-shrink:0;transition:background-color .16s,border-color .16s}.m3-brand-svg{width:24px;height:24px;display:block;flex-shrink:0}.m3-search-pill{display:none;flex:1;width:100%;height:40px;padding:0 8px 0 12px;align-items:center;gap:8px;background:var(--md-surface-container-high);border-radius:var(--md-radius-full);border:1.5px solid transparent;transition:border-color .18s,background-color .18s,box-shadow .18s}.m3-search-pill:focus-within{border-color:var(--md-primary);background:var(--md-surface-container-lowest);box-shadow:0 0 0 3px color-mix(in srgb,var(--md-primary) 14%,transparent)}.m3-search-pill input{flex:1;min-width:0;border:none;outline:none;background:transparent;color:var(--md-on-surface);font-size:max(16px,calc(15px * var(--md-font-scale)))!important;font-family:inherit}.m3-search-pill input::placeholder{color:var(--md-on-surface-variant);opacity:.78}.m3-search-close{display:none;width:30px;height:30px;flex-shrink:0}.m3-topbar.is-search-open .m3-brand,.m3-topbar.is-search-open .m3-topbar-actions{display:none}.m3-topbar.is-search-open .m3-search-pill{display:flex}.m3-topbar.is-search-open .m3-search-close{display:inline-flex}.m3-topbar-actions{display:flex;align-items:center;gap:6px;margin-left:auto}.m3-topbar .m3-icon-btn{width:36px;height:36px}.m3-search-trigger.has-filter::after{content:"";position:absolute;top:6px;right:6px;width:8px;height:8px;border-radius:50%;background:var(--md-primary)}.m3-user-chip{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;padding:0;border-radius:50%;background:var(--md-surface-container);border:1px solid var(--md-outline-variant);cursor:pointer;color:var(--md-on-surface);transition:background-color .16s,border-color .16s}.m3-user-chip img{width:28px;height:28px;border-radius:50%;object-fit:cover}.m3-content-wrap{width:100%;margin:0;padding:12px max(12px,env(safe-area-inset-right)) calc(136px + env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));display:flex;flex-direction:column;gap:12px}.m3-crumbs{display:flex;align-items:center;flex-wrap:nowrap;gap:6px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;white-space:nowrap;max-width:100%;padding-bottom:2px;font-size:calc(13px * var(--md-font-scale));color:var(--md-on-surface-variant)}.m3-crumbs::-webkit-scrollbar{display:none}.m3-crumbs a,.m3-crumbs span{flex-shrink:0}.m3-crumbs a{padding:4px 8px;border-radius:var(--md-radius-full);transition:background-color .15s}.m3-crumbs .is-current{font-weight:700;color:var(--md-on-surface)}.m3-bottom-nav{position:fixed;left:0;right:0;bottom:0;z-index:880;height:calc(64px + env(safe-area-inset-bottom));padding:6px max(6px,env(safe-area-inset-right)) env(safe-area-inset-bottom) max(6px,env(safe-area-inset-left));display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-items:center;background:color-mix(in srgb,var(--md-surface-container) 94%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-top:1px solid color-mix(in srgb,var(--md-outline-variant) 75%,transparent);box-shadow:0 -2px 12px #0000000f;transition:transform .2s var(--md-ease-standard)}.m3-bnav-item{position:relative;overflow:hidden;border:none;background:transparent;padding:2px 0 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:48px;cursor:pointer;text-decoration:none;color:var(--md-on-surface-variant);font-family:var(--md-font-brand);transition:color .16s}.m3-bnav-indicator{position:relative;width:52px;height:30px;border-radius:var(--md-radius-full);display:inline-flex;align-items:center;justify-content:center;transition:background-color .2s var(--md-ease-expressive),color .18s}.m3-bnav-item.is-active{color:var(--md-on-surface)}.m3-bnav-item.is-active .m3-bnav-indicator{background:var(--md-secondary-container);color:var(--md-on-secondary-container)}.m3-bnav-label{font-size:11px;font-weight:600;line-height:1.1;white-space:nowrap}.m3-bnav-item.is-active .m3-bnav-label{font-weight:700}.m3-bnav-dot{position:absolute;top:4px;right:12px;width:8px;height:8px;border-radius:50%;background:var(--md-error)}html.sp-md3e-editing .m3-bottom-nav,html.sp-md3e-bnav-hidden .m3-bottom-nav{transform:translateY(110%);pointer-events:none}html.sp-md3e-editing .m3-fab{opacity:0!important;pointer-events:none!important;transform:scale(.85)}html[data-sp-route=read] .m3-bottom-nav{display:none!important}html[data-sp-route=read] .m3-content-wrap{padding-bottom:calc(76px + env(safe-area-inset-bottom))}.m3-btn,.m3-icon-btn,.m3-chip,.m3-seg-btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:6px;font-family:var(--md-font-brand);font-weight:600;cursor:pointer;border:none;transition:background-color .18s,color .18s,border-radius .22s var(--md-ease-expressive),transform .14s,box-shadow .18s}.m3-btn{min-height:40px;padding:6px 18px;border-radius:var(--md-radius-full);font-size:calc(13.5px * var(--md-font-scale));background:var(--md-surface-container-high);color:var(--md-on-surface)}.m3-btn:active{border-radius:12px;transform:scale(.98)}.m3-btn-sm{min-height:36px;padding:5px 15px;font-size:calc(13px * var(--md-font-scale))}.m3-btn-filled{background:var(--md-primary);color:var(--md-on-primary);box-shadow:var(--md-elev-1)}.m3-btn-tonal{background:var(--md-secondary-container);color:var(--md-on-secondary-container)}.m3-btn-outlined{background:var(--md-surface-container-lowest);border:1px solid var(--md-outline);color:var(--md-on-surface)}.m3-icon-btn{width:38px;height:38px;border-radius:var(--md-radius-full);background:transparent;color:var(--md-on-surface-variant)}.m3-icon-btn.is-tonal{background:var(--md-surface-container)}.m3-segmented{display:inline-flex;align-items:center;gap:2px;max-width:100%;padding:4px;border-radius:var(--md-radius-full);background:var(--md-surface-container);border:1px solid var(--md-outline-variant);overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}.m3-segmented::-webkit-scrollbar{display:none}.m3-seg-btn{flex-shrink:0;white-space:nowrap;min-height:32px;padding:4px 12px;border-radius:var(--md-radius-full);background:transparent;color:var(--md-on-surface-variant);font-size:calc(12.5px * var(--md-font-scale))}.m3-seg-btn.is-active{background:var(--md-primary);color:var(--md-on-primary);box-shadow:var(--md-elev-1)}.m3-chip{min-height:32px;padding:4px 13px;border-radius:var(--md-radius-full);background:var(--md-surface-container-lowest);border:1px solid var(--md-outline-variant);color:var(--md-on-surface-variant);font-size:calc(12.5px * var(--md-font-scale))}.m3-chip.is-selected{background:var(--md-primary-container);color:var(--md-on-primary-container);border-color:transparent}.m3-badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:var(--md-radius-full);font-size:calc(12px * var(--md-font-scale));font-weight:600;line-height:1.4;white-space:nowrap}.m3-badge-primary{background:var(--md-primary-container);color:var(--md-on-primary-container)}.m3-badge-secondary{background:var(--md-secondary-container);color:var(--md-on-secondary-container)}.m3-badge-accent,.m3-badge-warn{background:var(--md-tertiary-container);color:var(--md-on-tertiary-container)}.m3-badge-danger{background:var(--md-error-container);color:var(--md-on-error-container)}.m3-badge-neutral{background:var(--md-surface-container-lowest);color:var(--md-on-surface-variant);border:1px solid color-mix(in srgb,var(--md-outline-variant) 65%,transparent)}.m3-wall-tags{display:flex;flex-wrap:wrap;gap:4px}.m3-cat-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}.m3-board-card{min-width:0;background:var(--md-surface-container-lowest);border:1px solid color-mix(in srgb,var(--md-outline-variant) 75%,transparent);border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:8px;box-shadow:var(--md-elev-1)}.m3-board-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}.m3-board-icon{width:36px;height:36px;border-radius:12px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;background:var(--md-surface-container-high);color:var(--md-on-surface-variant)}.m3-board-icon.has-new{background:var(--md-primary-container);color:var(--md-on-primary-container)}.m3-board-title{font-family:var(--md-font-brand);font-size:calc(15px * var(--md-font-scale));font-weight:700;color:var(--md-on-surface);display:block}.m3-board-desc{font-size:calc(12.5px * var(--md-font-scale));color:var(--md-on-surface-variant);margin-top:3px;line-height:1.45}.m3-subforum-wrap{display:flex;flex-wrap:wrap;gap:6px}.m3-sub-chip{padding:5px 11px;border-radius:var(--md-radius-full);font-size:calc(12px * var(--md-font-scale));font-weight:600;background:var(--md-surface-container);color:var(--md-on-surface-variant)}.m3-board-foot{margin-top:auto;padding-top:8px;border-top:1px dashed var(--md-outline-variant);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 10px;font-size:calc(12px * var(--md-font-scale));color:var(--md-on-surface-variant)}.m3-board-last{min-width:0;text-align:left;overflow:hidden;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical}.m3-board-last a{color:var(--md-primary);font-weight:600}.m3-card{background:var(--md-surface-container-low);border:1px solid color-mix(in srgb,var(--md-outline-variant) 80%,transparent);border-radius:20px;padding:14px;box-shadow:var(--md-elev-1)}.m3-hero{background:linear-gradient(125deg,color-mix(in srgb,var(--md-primary-container) 62%,var(--md-surface-container-low)) 0%,var(--md-surface-container-low) 100%);border:1px solid color-mix(in srgb,var(--md-outline-variant) 75%,transparent);border-radius:20px;padding:16px 14px;box-shadow:var(--md-elev-1);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}.m3-hero-title{margin:0;font-family:var(--md-font-brand);font-size:calc(19px * var(--md-font-scale));font-weight:700;letter-spacing:-.015em}.m3-hero-sub{margin:5px 0 0;font-size:calc(12.5px * var(--md-font-scale));color:var(--md-on-surface-variant)}.m3-accordion{background:var(--md-surface-container-low);border:1px solid var(--md-outline-variant);border-radius:18px;overflow:hidden}.m3-accordion-head{width:100%;padding:12px 14px;border:none;background:transparent;color:var(--md-on-surface);font-family:var(--md-font-brand);font-size:calc(13.5px * var(--md-font-scale));font-weight:700;display:flex;align-items:center;justify-content:space-between;cursor:pointer}.m3-accordion-chev{transition:transform .2s var(--md-ease-standard);display:inline-flex}.m3-accordion.is-collapsed .m3-accordion-chev{transform:rotate(-90deg)}.m3-accordion.is-collapsed .m3-accordion-body{display:none}.m3-accordion-body{padding:0 12px 12px}.m3-pagination{display:flex;align-items:center;flex-wrap:wrap;gap:4px;padding:8px 10px;border-radius:18px;background:var(--md-surface-container-low);border:1px solid var(--md-outline-variant)}.m3-pag-top{flex-wrap:nowrap;overflow-x:auto;max-width:100%;padding:6px 8px;-webkit-overflow-scrolling:touch;scrollbar-width:none}.m3-pag-top::-webkit-scrollbar{display:none}.m3-pag-top .m3-page-btn{flex-shrink:0;white-space:nowrap}.m3-pag-top .m3-page-jump{display:none!important}.m3-page-summary-inline{display:none}.m3-page-btn{min-width:32px;height:32px;padding:0 8px;border-radius:var(--md-radius-full);border:none;background:transparent;color:var(--md-on-surface);font-family:var(--md-font-brand);font-size:calc(12.5px * var(--md-font-scale));font-weight:600;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.m3-page-btn.is-current{background:var(--md-primary);color:var(--md-on-primary)}.m3-page-btn.is-disabled{display:none}.m3-page-jump{margin-left:0;width:100%;justify-content:flex-end;padding-top:6px;margin-top:2px;border-top:1px dashed var(--md-outline-variant);display:inline-flex;align-items:center;gap:6px;font-size:calc(12.5px * var(--md-font-scale));color:var(--md-on-surface-variant)}.m3-page-jump input{width:78px;height:34px;padding:0 6px;text-align:center;border-radius:var(--md-radius-sm);border:1px solid var(--md-outline);background:var(--md-surface-container-lowest);color:var(--md-on-surface);font-size:16px}.m3-page-jump input::-webkit-outer-spin-button,.m3-page-jump input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}.m3-page-jump input[type=number]{-moz-appearance:textfield}.m3-fab{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:calc(78px + env(safe-area-inset-bottom));z-index:860;width:48px;height:48px;border:none;border-radius:16px;background:var(--md-primary-container);color:var(--md-on-primary-container);box-shadow:0 6px 20px #0003;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;opacity:0;pointer-events:none;transform:translateY(10px) scale(.92);transition:opacity .2s var(--md-ease-standard),transform .22s var(--md-ease-expressive),bottom .2s var(--md-ease-standard),border-radius .2s}.m3-fab.is-scrolled{opacity:1;pointer-events:auto;transform:translateY(0) scale(1)}html[data-sp-route=read] .m3-fab,html.sp-md3e-bnav-hidden .m3-fab{bottom:calc(20px + env(safe-area-inset-bottom))}.m3-scrim{position:fixed;inset:0;z-index:950;background:var(--md-scrim);opacity:0;pointer-events:none;transition:opacity .2s}.m3-scrim.is-open{opacity:1;pointer-events:auto}.m3-drawer{position:fixed;top:0;left:0;bottom:0;z-index:960;width:min(380px,88vw);height:100dvh;max-height:100dvh;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);background:var(--md-surface-container-low);border-radius:0 var(--md-radius-xl) var(--md-radius-xl) 0;display:flex;flex-direction:column;overscroll-behavior:contain;transform:translate(-105%);transition:transform .26s var(--md-ease-expressive);box-shadow:8px 0 32px #00000040}.m3-drawer.is-open{transform:translate(0)}.m3-drawer-head{padding:18px 20px 12px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--md-outline-variant)}.m3-drawer-quick{display:flex;flex-wrap:wrap;gap:6px;padding:10px 18px;border-bottom:1px dashed var(--md-outline-variant)}.m3-drawer-body{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:14px 18px 24px;display:flex;flex-direction:column;gap:14px}.m3-drawer-subwrap{display:flex;flex-wrap:wrap;gap:6px;padding-left:10px;margin-top:6px}.m3-drawer-subchip{padding:6px 12px;border-radius:var(--md-radius-full);font-size:calc(12.5px * var(--md-font-scale));background:var(--md-surface-container-high);color:var(--md-on-surface-variant);border:none;cursor:pointer}.m3-drawer input[type=search]{font-size:max(16px,calc(15px * var(--md-font-scale)))!important}.m3-dialog{position:fixed;left:0;right:0;bottom:0;z-index:970;width:100%;max-width:100%;max-height:85dvh;overflow-y:auto;border-radius:28px 28px 0 0;border:1px solid var(--md-outline-variant);border-bottom:none;padding:10px 18px calc(20px + env(safe-area-inset-bottom));background:var(--md-surface-container-high);box-shadow:0 20px 56px #00000057;transform:translateY(105%);opacity:0;pointer-events:none;overscroll-behavior:contain;transition:transform .22s var(--md-ease-expressive),opacity .18s}.m3-dialog.is-open{transform:translateY(0);opacity:1;pointer-events:auto}.m3-dialog:before{content:"";display:block;width:36px;height:4px;border-radius:999px;background:var(--md-outline-variant);margin:0 auto 12px}.m3-setting-row{display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:12px 0;border-bottom:1px solid var(--md-outline-variant)}.m3-setting-row:last-child{border-bottom:none}.m3-setting-row .m3-segmented{width:100%;justify-content:space-between}.m3-setting-row .m3-seg-btn{flex:1}.m3-swatch-row{display:flex;gap:10px;flex-wrap:wrap}.m3-swatch{width:38px;height:38px;border-radius:50%;border:2px solid transparent;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;color:#fff}.m3-swatch.is-light-swatch{border-color:var(--md-outline);color:#1f1f24}.m3-swatch.is-active{border-color:var(--md-on-surface);transform:scale(1.08)}.m3-popover{position:fixed;z-index:965;min-width:220px;max-width:min(300px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow-y:auto;background:var(--md-surface-container-high);border:1px solid var(--md-outline-variant);border-radius:var(--md-radius-md);padding:12px;box-shadow:0 12px 32px #0000003d;display:none}.m3-popover.is-open{display:block}.m3-menu-item{width:100%;min-height:42px;padding:10px 12px;border:none;border-radius:var(--md-radius-sm);background:transparent;color:var(--md-on-surface);font-size:calc(14px * var(--md-font-scale));text-align:left;display:flex;align-items:center;gap:8px;cursor:pointer}.m3-snackbar{position:fixed;left:50%;bottom:calc(80px + env(safe-area-inset-bottom));z-index:990;width:max-content;max-width:calc(100vw - 24px);text-align:center;transform:translate(-50%,16px);opacity:0;pointer-events:none;padding:10px 16px;border-radius:var(--md-radius-md);background:var(--md-inverse-surface);color:var(--md-inverse-on-surface);font-size:calc(13px * var(--md-font-scale));font-weight:600;box-shadow:0 8px 24px #00000047;transition:transform .22s var(--md-ease-expressive),opacity .18s,bottom .2s var(--md-ease-standard)}.m3-snackbar.is-open{transform:translate(-50%);opacity:1}html[data-sp-route=read] .m3-snackbar,html.sp-md3e-bnav-hidden .m3-snackbar{bottom:calc(22px + env(safe-area-inset-bottom))}.m3-lightbox{position:fixed;inset:0;z-index:985;background:#0c0a0eeb;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:calc(14px + env(safe-area-inset-top)) 10px calc(16px + env(safe-area-inset-bottom))}.m3-lightbox.is-open{display:flex}.m3-lightbox img{max-width:96vw;max-height:76dvh;object-fit:contain;border-radius:12px;cursor:zoom-in}.m3-lightbox img.is-zoomed{max-width:none;max-height:none;cursor:zoom-out}.m3-lightbox-bar{display:flex;align-items:center;gap:6px;padding:5px 10px;border-radius:var(--md-radius-full);color:#fff;background:#18141ac7;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}.m3-lightbox-bar .m3-icon-btn{width:40px;height:40px}.m3-ripple{position:absolute;border-radius:50%;pointer-events:none;background:currentColor;opacity:.16;transform:scale(0);animation:m3-ripple-anim .45s ease-out forwards}@keyframes m3-ripple-anim{to{transform:scale(2.8);opacity:0}}.m3-native-host{background:var(--md-surface-container-low);border:1px solid var(--md-outline-variant);border-radius:18px;padding:12px;overflow-x:auto;-webkit-overflow-scrolling:touch;color:var(--md-on-surface)}.m3-native-host table{width:100%;border-collapse:collapse;background:transparent!important;color:inherit!important}.m3-native-host td,.m3-native-host th{padding:8px 10px;border-bottom:1px solid var(--md-outline-variant);background:transparent!important;color:var(--md-on-surface)!important;word-break:normal;overflow-wrap:break-word}.m3-native-host a{color:var(--md-primary)!important}.m3-native-host input[type=text],.m3-native-host input[type=password],.m3-native-host input[type=search],.m3-native-host input[type=number],.m3-native-host textarea,.m3-native-host select{background:var(--md-surface-container-lowest)!important;color:var(--md-on-surface)!important;border:1px solid var(--md-outline)!important;border-radius:10px!important;padding:7px 11px!important;font-size:max(16px,calc(15px * var(--md-font-scale)))!important}.m3-native-host textarea{max-width:100%!important;box-sizing:border-box!important}.m3-native-host input[type=submit],.m3-native-host button[type=submit],.m3-native-host .btn{background:var(--md-primary)!important;color:var(--md-on-primary)!important;border:none!important;border-radius:999px!important;padding:8px 18px!important;font-weight:700!important;cursor:pointer}.m3-native-host #set-content-wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}.m3-native-host .set-content-left,.m3-native-host .set-content-right{float:none!important;width:auto!important;margin:0!important}.m3-native-host img,.m3-native-host iframe,.m3-native-host video{max-width:100%;height:auto}#sp-md3e-shell .m3-crumbs a{color:var(--md-on-surface-variant)}#sp-md3e-shell .m3-crumbs a.is-current,#sp-md3e-shell .m3-wall-title,#sp-md3e-shell .m3-feed-link,#sp-md3e-shell .m3-page-btn{color:var(--md-on-surface)}#sp-md3e-shell .m3-page-btn.is-current,#sp-md3e-shell a.m3-btn-filled{color:var(--md-on-primary)!important}#sp-md3e-shell a.m3-btn-tonal{color:var(--md-on-secondary-container)!important}#sp-md3e-shell a.m3-btn-outlined{color:var(--md-on-surface)!important}#sp-md3e-shell a.m3-seg-btn.is-active{color:var(--md-on-primary)!important}#sp-md3e-shell a.m3-chip.is-selected{color:var(--md-on-primary-container)!important}@media(max-width:380px){.m3-brand{padding:0 6px}.m3-brand-text{display:none}}@media(max-height:480px){.m3-bottom-nav{height:calc(52px + env(safe-area-inset-bottom));padding-top:2px}.m3-bnav-label{display:none}.m3-fab{bottom:calc(62px + env(safe-area-inset-bottom))}.m3-content-wrap{padding-bottom:calc(68px + env(safe-area-inset-bottom))}}';

  // src/themes/md3e/styles/index.css
  var styles_default = ".m3-notice-strip{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 14px;border-radius:18px;background:var(--md-tertiary-container);color:var(--md-on-tertiary-container);font-size:calc(13px * var(--md-font-scale))}.m3-notice-items{display:flex;flex-wrap:wrap;gap:6px 14px}.m3-notice-items a{font-weight:600;color:var(--md-on-tertiary-container);text-decoration:none}.m3-feeds-head{display:flex;flex-direction:column;align-items:stretch;gap:10px;margin-bottom:12px}.m3-feeds-head .m3-segmented{display:flex;width:100%}.m3-feeds-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}.m3-feed-col{min-width:0;background:var(--md-surface-container-lowest);border:1px solid color-mix(in srgb,var(--md-outline-variant) 65%,transparent);border-radius:16px;padding:12px 12px 10px;display:flex;flex-direction:column;gap:6px;box-shadow:var(--md-elev-1)}.m3-feed-col-title{font-family:var(--md-font-brand);font-size:calc(14px * var(--md-font-scale));font-weight:700;color:var(--md-primary);margin-bottom:4px;display:flex;justify-content:space-between;align-items:center}.m3-feed-col-title a{color:var(--md-primary);font-weight:600}.m3-feed-link{display:flex;align-items:center;gap:9px;padding:7px 6px;min-height:36px;border-radius:10px;font-size:calc(13px * var(--md-font-scale));color:var(--md-on-surface)}.m3-feed-rank{width:21px;height:21px;border-radius:50%;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;background:var(--md-primary-container);color:var(--md-on-primary-container);font-size:11px;font-weight:700;font-family:var(--md-font-mono)}.m3-feed-link-text{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.m3-feed-more{margin-top:auto;padding-top:9px;border-top:1px dashed var(--md-outline-variant);display:flex;justify-content:flex-end}.m3-feed-more-btn{border:none;background:transparent;color:var(--md-primary);font-size:calc(12.5px * var(--md-font-scale));font-weight:600;cursor:pointer;padding:2px 6px;border-radius:8px;display:inline-flex;align-items:center;gap:3px}";

  // src/themes/md3e/styles/forum.css
  var forum_default = '.m3-forum-hero{background:none;border:none;box-shadow:none;padding:0;border-radius:0;gap:0}.m3-forum-actions{display:flex;width:100%;flex-wrap:nowrap;overflow-x:auto;max-width:100%;align-items:center;gap:4px;padding-bottom:1px;-webkit-overflow-scrolling:touch;scrollbar-width:none}.m3-forum-actions::-webkit-scrollbar{display:none}.m3-forum-actions>*{flex-shrink:0;white-space:nowrap}.m3-forum-actions .m3-icon{width:16px;height:16px}.m3-forum-actions .m3-seg-btn{padding:4px 8px;min-height:30px;gap:3px}.m3-forum-actions .m3-btn-sm{padding:4px 9px;min-height:34px;gap:3px}.m3-toolbar-row{display:flex;flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:nowrap;gap:8px}.m3-forum-toolbar{justify-content:flex-start;overflow-x:auto;max-width:100%;padding-bottom:2px;-webkit-overflow-scrolling:touch;scrollbar-width:none}.m3-forum-toolbar::-webkit-scrollbar{display:none}.m3-chip-strip{display:flex;align-items:center;flex-wrap:nowrap;gap:6px;overflow-x:auto;max-width:100%;padding-bottom:2px;-webkit-overflow-scrolling:touch;scrollbar-width:none}.m3-chip-strip::-webkit-scrollbar{display:none}.m3-chip-strip .m3-chip{flex-shrink:0;white-space:nowrap}.m3-forum-toolbar .m3-chip-strip{overflow:visible;max-width:none;padding-bottom:0;flex-shrink:0}.m3-sort-bar{display:flex;align-items:center;gap:6px;width:100%;flex-wrap:nowrap}.m3-select{border-radius:var(--md-radius-sm);border:1px solid var(--md-outline);background:var(--md-surface-container-low);color:var(--md-on-surface);font-family:var(--md-font-brand);font-weight:600;font-size:calc(12.5px * var(--md-font-scale));flex:1;min-width:0;min-height:34px;height:auto;padding:4px 10px}.m3-forum-toolbar .m3-sort-bar{width:auto;flex-shrink:0;padding-left:8px;border-left:1px solid var(--md-outline-variant)}.m3-forum-toolbar .m3-sort-bar .m3-select{flex:0 0 auto;width:auto;min-height:32px}.m3-forum-toolbar .m3-sort-bar .m3-btn-sm{flex-shrink:0;white-space:nowrap;min-height:32px;padding:4px 10px}.m3-thread-list{display:flex;flex-direction:column;gap:8px}html[data-sp-density=compact] .m3-thread-list{gap:4px}.m3-thread-row{display:grid;grid-template-columns:32px minmax(0,1fr);grid-template-areas:"icon main" "icon stats";align-items:start;gap:6px 10px;padding:11px 12px;border-radius:14px;background:var(--md-surface-container-lowest);border:1px solid var(--md-outline-variant);content-visibility:auto;contain-intrinsic-size:auto 96px}html[data-sp-density=compact] .m3-thread-row{padding:9px 10px}.m3-thread-status{grid-area:icon;width:32px;height:32px;border-radius:10px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;background:var(--md-surface-container-high);color:var(--md-on-surface-variant)}.m3-thread-status.is-pin,.m3-thread-status.is-notice{background:var(--md-tertiary-container);color:var(--md-on-tertiary-container)}.m3-thread-status.is-hot,.m3-thread-status.is-digest{background:var(--md-primary-container);color:var(--md-on-primary-container)}.m3-thread-main{grid-area:main;min-width:0;display:flex;flex-direction:column;gap:4px}.m3-thread-title-line{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.m3-thread-title{font-family:var(--md-font-brand);font-size:calc(14.5px * var(--md-font-scale));font-weight:700;color:var(--md-on-surface);line-height:1.42;word-break:break-word}.m3-thread-meta{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;font-size:calc(11.5px * var(--md-font-scale));color:var(--md-on-surface-variant)}.m3-thread-stats{grid-area:stats;display:flex;align-items:center;flex-wrap:wrap;gap:5px}.m3-thread-stats .m3-badge{padding:2px 8px;font-size:calc(11px * var(--md-font-scale))}.m3-tpage-chip{padding:1px 7px;border-radius:999px;font-size:calc(11px * var(--md-font-scale));background:var(--md-surface-container-high);color:var(--md-on-surface-variant)}.m3-wall-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.m3-wall-card{background:var(--md-surface-container-lowest);border:1px solid var(--md-outline-variant);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;content-visibility:auto;contain-intrinsic-size:auto 240px}.m3-wall-media{position:relative;aspect-ratio:4 / 3;background:var(--md-surface-container);overflow:hidden}.m3-wall-media img{width:100%;height:100%;object-fit:cover;display:block}.m3-wall-grid.is-contain .m3-wall-media img{object-fit:contain}.m3-wall-overlay{position:absolute;top:6px;right:6px;display:flex;gap:4px;opacity:1}.m3-wall-float-btn{width:30px;height:30px;border-radius:50%;border:none;background:#141016b8;color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}.m3-wall-body{padding:9px 10px;display:flex;flex-direction:column;gap:6px;flex:1}.m3-wall-title{font-family:var(--md-font-brand);font-size:calc(12.5px * var(--md-font-scale));font-weight:700;line-height:1.38;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.m3-wall-foot{margin-top:auto;display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 6px;font-size:calc(11px * var(--md-font-scale));color:var(--md-on-surface-variant)}@media(max-width:350px){.m3-wall-grid{grid-template-columns:minmax(0,1fr)}}';

  // src/themes/md3e/styles/read.css
  var read_default = 'html:not([data-sp-mobile-read-actions=true]) .m3-thread-hero-bar{display:none}html:not([data-sp-mobile-read-actions=true]) .m3-post-foot{display:none}html:not([data-sp-mobile-read-actions=true]) .m3-post-more-btn{display:inline-flex;width:30px;height:30px;color:var(--md-on-surface-variant);opacity:.78}.m3-read-pag-top{background:transparent;border:none;padding:0 2px;justify-content:space-between;gap:8px}.m3-read-pag-top .is-num,.m3-read-pag-top .is-edge,.m3-read-pag-top .m3-page-jump{display:none}.m3-read-pag-top .m3-page-summary-inline{display:inline-flex;align-items:center;font-size:calc(12.5px * var(--md-font-scale));font-weight:600;color:var(--md-on-surface-variant);font-family:var(--md-font-mono)}.m3-read-pag-top .is-prev,.m3-read-pag-top .is-next{height:30px;padding:0 12px;font-size:calc(12.5px * var(--md-font-scale));background:var(--md-surface-container-low);border:1px solid color-mix(in srgb,var(--md-outline-variant) 80%,transparent)}.m3-read-pag-top .m3-page-btn.is-disabled{display:inline-flex;opacity:.38;pointer-events:none}.m3-thread-hero{background:var(--md-surface-container-low);border:1px solid var(--md-outline-variant);border-radius:18px;padding:14px 14px 15px;display:flex;flex-direction:column;gap:8px}.m3-read-tags{flex-wrap:nowrap;overflow-x:auto;max-width:100%;scrollbar-width:none;padding-bottom:1px}.m3-read-tags::-webkit-scrollbar{display:none}.m3-read-tags .m3-badge{flex-shrink:0;font-size:calc(11px * var(--md-font-scale));padding:2px 8px}.m3-thread-h1{margin:0;font-family:var(--md-font-brand);font-size:calc(18.5px * var(--md-font-scale));font-weight:700;line-height:1.42;word-break:break-word}.m3-thread-hero-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}.m3-thread-hero-group{display:flex;flex-wrap:wrap;align-items:center;width:100%;gap:6px}.m3-thread-hero-group .m3-btn-sm{min-height:34px;padding:4px 11px;font-size:calc(12.5px * var(--md-font-scale))}.m3-post-list{display:flex;flex-direction:column;gap:10px}.m3-post-card{background:var(--md-surface-container-lowest);border:1px solid color-mix(in srgb,var(--md-outline-variant) 72%,transparent);border-radius:16px;overflow:hidden}.m3-post-card.is-op{border-color:color-mix(in srgb,var(--md-primary) 50%,var(--md-outline-variant))}.m3-post-head{padding:9px 10px 9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:nowrap;background:color-mix(in srgb,var(--md-surface-container-low) 65%,transparent);border-bottom:1px solid color-mix(in srgb,var(--md-outline-variant) 60%,transparent)}.m3-post-author{flex:1;display:flex;align-items:center;gap:9px;min-width:0}.m3-avatar-btn{width:34px;height:34px;padding:0;border-radius:50%;overflow:hidden;flex-shrink:0;border:1.5px solid var(--md-outline-variant);background:var(--md-surface-container-high);cursor:pointer}.m3-avatar-btn img{width:100%;height:100%;object-fit:cover;display:block}.m3-author-name{font-family:var(--md-font-brand);font-size:calc(13.5px * var(--md-font-scale));font-weight:700;color:var(--md-on-surface)}.m3-post-time{font-size:calc(11px * var(--md-font-scale));color:var(--md-on-surface-variant);margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.m3-post-head-right{display:inline-flex;align-items:center;gap:4px;flex-shrink:0}.m3-post-head-right .m3-badge{padding:2px 8px;font-size:calc(11px * var(--md-font-scale))}.m3-post-more-btn{display:none}.m3-post-body{padding:12px 14px;font-size:var(--md-post-size);line-height:1.75;color:var(--md-on-surface);word-break:break-word;overflow-wrap:anywhere}.m3-post-body .tpc_content,.m3-post-body [id^=read_]{margin:0!important;padding:0!important;min-height:0!important;height:auto!important;font-size:inherit!important;line-height:inherit!important}.m3-post-body>:first-child,.m3-post-body .tpc_content>:first-child,.m3-post-body [id^=read_]>:first-child{margin-top:0!important}.m3-post-body>:last-child,.m3-post-body .tpc_content>:last-child,.m3-post-body [id^=read_]>:last-child{margin-bottom:0!important}.m3-post-body p:empty{display:none}.m3-post-body a{color:var(--md-primary)!important;text-decoration:underline;text-underline-offset:3px}.m3-post-body img:not([src*="smile/"]){max-width:100%;height:auto;border-radius:12px;margin:6px 0;cursor:zoom-in;display:block}.m3-post-body blockquote,.m3-post-body .blockquote,.m3-post-body .quote{margin:10px 0;padding:10px 12px;border-radius:var(--md-radius-md);background:var(--md-surface-container);border-left:4px solid var(--md-primary);color:var(--md-on-surface-variant);font-size:.94em}.m3-post-body table{display:block;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}.m3-post-body pre{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}.m3-post-body iframe,.m3-post-body video{max-width:100%}.m3-buy-card{margin:14px 0;padding:13px 14px;border-radius:14px;background:var(--md-primary-container);color:var(--md-on-primary-container);display:flex;flex-direction:column;align-items:stretch;gap:10px}.m3-buy-card .m3-btn{width:100%}.m3-buy-card.is-unlocked{background:var(--md-secondary-container);color:var(--md-on-secondary-container)}.m3-buy-info{display:flex;align-items:center;gap:12px}.m3-buy-icon{width:40px;height:40px;border-radius:14px;flex-shrink:0;background:color-mix(in srgb,currentColor 14%,transparent);display:inline-flex;align-items:center;justify-content:center}.m3-marks-box{margin:0 12px 12px;padding:8px 11px;border-radius:var(--md-radius-md);background:var(--md-surface-container);font-size:calc(12px * var(--md-font-scale));color:var(--md-on-surface-variant);overflow-x:auto;-webkit-overflow-scrolling:touch}.m3-post-foot{padding:10px 12px;border-top:1px solid var(--md-outline-variant);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.m3-post-foot .m3-btn-sm{min-height:34px;padding:4px 12px;font-size:calc(12.5px * var(--md-font-scale))}.m3-sheet-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:12px 0;border-bottom:1px solid var(--md-outline-variant)}.m3-sheet-grid .m3-btn{width:100%;justify-content:center}.m3-floor-actions-list{display:flex;flex-direction:column;gap:2px}.m3-qreply-fab{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:calc(20px + env(safe-area-inset-bottom));z-index:865;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:46px;padding:0 16px;border:none;border-radius:16px;background:var(--md-primary);color:var(--md-on-primary);font-family:var(--md-font-brand);font-size:calc(13.5px * var(--md-font-scale));font-weight:700;box-shadow:0 6px 20px #0000003d;cursor:pointer;transition:opacity .2s var(--md-ease-standard),transform .22s var(--md-ease-expressive);-webkit-tap-highlight-color:transparent}.m3-qreply-fab .m3-icon{width:18px;height:18px}html.sp-md3e-modal-open .m3-qreply-fab,html.sp-md3e-editing .m3-qreply-fab{opacity:0;pointer-events:none;transform:scale(.86)}html.sp-md3e-has-qreply .m3-fab{bottom:calc(76px + env(safe-area-inset-bottom))}html.sp-md3e-has-qreply .m3-content-wrap{padding-bottom:calc(84px + env(safe-area-inset-bottom))}.m3-qreply-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.m3-qreply-close{display:inline-flex;width:34px;height:34px}.m3-qreply-card,#sp-md3e-qreply{position:fixed;left:0;right:0;bottom:0;z-index:970;width:100%;max-width:100%;max-height:82dvh;overflow-y:auto;margin:0;border:1px solid var(--md-outline-variant);border-radius:28px 28px 0 0;border-bottom:none;padding:10px 18px calc(20px + env(safe-area-inset-bottom));background:var(--md-surface-container-high);box-shadow:0 -12px 40px #0000004d;transform:translateY(105%);opacity:0;pointer-events:none;transition:transform .24s var(--md-ease-expressive),opacity .18s;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}#sp-md3e-qreply.is-open{transform:translateY(0);opacity:1;pointer-events:auto}#sp-md3e-qreply:before{content:"";display:block;width:36px;height:4px;border-radius:999px;background:var(--md-outline-variant);margin:0 auto 10px}#sp-md3e-qreply h3{font-size:calc(16px * var(--md-font-scale))!important;margin:0!important}#sp-md3e-qreply table,#sp-md3e-qreply tbody,#sp-md3e-qreply tr,#sp-md3e-qreply th,#sp-md3e-qreply td{display:block!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important}#sp-md3e-qreply th,#sp-md3e-qreply td{border:none!important;padding:4px 0!important;text-align:left!important}#sp-md3e-qreply td:empty,#sp-md3e-qreply th:empty{display:none!important}#sp-md3e-qreply textarea{width:100%!important;min-height:112px!important;padding:10px 12px!important;border-radius:14px!important;font-size:max(16px,var(--md-post-size))!important;line-height:1.6!important;resize:vertical}#sp-md3e-qreply input[type=text],#sp-md3e-qreply input[type=password],#sp-md3e-qreply select{max-width:100%!important;box-sizing:border-box!important;width:100%;border-radius:12px!important;min-height:40px}#sp-md3e-qreply input[type=checkbox],#sp-md3e-qreply input[type=radio]{width:18px;height:18px;vertical-align:middle;margin-right:4px}#sp-md3e-qreply label{display:inline-flex;align-items:center;gap:4px;margin:4px 12px 4px 0;font-size:calc(13px * var(--md-font-scale))}#sp-md3e-qreply input[type=submit],#sp-md3e-qreply button[type=submit],#sp-md3e-qreply .btn{width:100%;min-height:42px;margin-top:8px;padding:10px 18px!important;font-size:calc(14.5px * var(--md-font-scale))!important}#sp-md3e-qreply input[type=reset],#sp-md3e-qreply input[type=button]{min-height:36px;margin-top:6px;padding:6px 14px!important;border-radius:999px!important;border:1px solid var(--md-outline-variant)!important;background:var(--md-surface-container)!important;color:var(--md-on-surface)!important}#sp-md3e-qreply #smilie,#sp-md3e-qreply .wy_menu_b,#sp-md3e-qreply .windcode{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}';

  // src/themes/md3e/styles/subpages.css
  var subpages_default = ".m3-u-hero{background:var(--md-surface-container-low);border:1px solid var(--md-outline-variant);border-radius:20px;padding:16px 14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}.m3-u-identity{display:flex;align-items:center;gap:12px;min-width:0}.m3-u-avatar{width:56px;height:56px;border-radius:18px;flex-shrink:0;object-fit:cover;border:2px solid var(--md-primary-container)}.m3-u-tabs{display:flex;flex-wrap:nowrap;gap:8px;overflow-x:auto;max-width:100%;padding-bottom:2px;-webkit-overflow-scrolling:touch;scrollbar-width:none}.m3-u-tabs::-webkit-scrollbar{display:none}.m3-u-tabs .m3-chip{flex-shrink:0;white-space:nowrap}.m3-u-grid,.m3-settings-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:start}.m3-settings-nav{background:var(--md-surface-container-low);border:1px solid var(--md-outline-variant);border-radius:var(--md-radius-lg);padding:6px;display:flex;flex-direction:row;flex-wrap:nowrap;gap:4px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}.m3-settings-nav::-webkit-scrollbar{display:none}.m3-settings-nav a{flex-shrink:0;white-space:nowrap;padding:8px 14px;border-radius:var(--md-radius-full);font-family:var(--md-font-brand);font-size:calc(13px * var(--md-font-scale));font-weight:600;color:var(--md-on-surface-variant)}.m3-settings-nav a.is-active{background:var(--md-secondary-container);color:var(--md-on-secondary-container)}.m3-task-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}.m3-task-card{min-width:0;background:var(--md-surface-container-lowest);border:1px solid var(--md-outline-variant);border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:12px}.m3-task-icon-box{width:44px;height:44px;border-radius:14px;flex-shrink:0;background:var(--md-surface-container);display:inline-flex;align-items:center;justify-content:center;overflow:hidden}.m3-task-icon-box img{width:34px;height:34px;object-fit:contain}.m3-task-foot{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:auto;padding-top:10px;border-top:1px dashed var(--md-outline-variant)}.m3-post-rule{padding:12px 16px;border-radius:var(--md-radius-md);background:var(--md-tertiary-container);color:var(--md-on-tertiary-container);font-size:calc(13px * var(--md-font-scale))}.m3-auth-card{max-width:560px;width:100%;margin:12px auto;background:var(--md-surface-container-low);border:1px solid var(--md-outline-variant);border-radius:20px;padding:20px 16px;display:flex;flex-direction:column;gap:16px}.m3-status-screen{min-height:100vh;min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:16px;background:var(--md-surface)}.m3-status-card{max-width:460px;width:100%;text-align:center;padding:24px 18px;background:var(--md-surface-container-low);border:1px solid var(--md-outline-variant);border-radius:22px;display:flex;flex-direction:column;align-items:center;gap:14px}.m3-status-icon{width:56px;height:56px;border-radius:18px;background:var(--md-primary-container);color:var(--md-on-primary-container);display:inline-flex;align-items:center;justify-content:center}";

  // src/shared/dom.js
  var qs = (sel, root = document) => root ? root.querySelector(sel) : null;
  var qsa = (sel, root = document) => root ? Array.from(root.querySelectorAll(sel)) : [];
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "className") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k === "html") node.innerHTML = v;
      else if (k === "dataset" && typeof v === "object") Object.assign(node.dataset, v);
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
      else if (v === true) node.setAttribute(k, "");
      else node.setAttribute(k, String(v));
    }
    const list = Array.isArray(children) ? children : [children];
    for (const ch of list) {
      if (ch == null || ch === false) continue;
      node.appendChild(typeof ch === "string" ? document.createTextNode(ch) : ch);
    }
    return node;
  }
  var htmlDecoderEl = null;
  function decodeHtmlEntities(raw) {
    const str = String(raw ?? "");
    if (!str || !str.includes("&")) return str;
    if (typeof document !== "undefined") {
      if (!htmlDecoderEl) htmlDecoderEl = document.createElement("textarea");
      htmlDecoderEl.innerHTML = str;
      return htmlDecoderEl.value;
    }
    return str;
  }
  function escapeHtml(str) {
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function htmlToLines(node) {
    if (!node) return [];
    const raw = (node.innerHTML || "").replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|li|tr|h[1-6])>/gi, "\n").replace(/<[^>]+>/g, "");
    const decoded = decodeHtmlEntities(raw);
    return decoded.split("\n").map((line) => line.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean);
  }
  function parseFidFromHref(href) {
    const m = String(href || "").match(/fid[-=](\d+)/i);
    return m ? m[1] : "";
  }
  function parseTidFromHref(href) {
    const m = String(href || "").match(/tid[-=](\d+)/i);
    return m ? m[1] : "";
  }
  function isAdElement(node) {
    if (!node || node.nodeType !== 1) return false;
    const text = (node.textContent || "").trim();
    const hasRealReadLink = !!node.querySelector('a[href*="read.php"], a[href*="thread.php"], a[href*="thread_new.php"]');
    if (hasRealReadLink) {
      const firstImg = node.querySelector('img[src*="ad/"], img[src*="/ads/"], img[src*="banner"]');
      if (firstImg && text.length < 4) return true;
      return false;
    }
    if (node.querySelector('iframe[src*="ad"], ins.adsbygoogle')) return true;
    if (node.querySelector('a[href*="goto="], a[href*="click."], a[target="_blank"] > img') && text.length === 0) {
      const imgs = node.querySelectorAll("img");
      if (imgs.length > 0 && !node.querySelector('a[href*="u.php"], a[href*="post.php"]')) return true;
    }
    if (/赞助商|推广链接|广告招租|点击进入广告/.test(text) && text.length < 80) return true;
    return false;
  }
  function onDocumentElementReady(cb) {
    if (document.documentElement) {
      cb(document.documentElement);
      return;
    }
    const obs = new MutationObserver(() => {
      if (document.documentElement) {
        obs.disconnect();
        cb(document.documentElement);
      }
    });
    obs.observe(document, { childList: true });
  }
  function injectStyle(id, cssText) {
    if (!cssText || typeof document === "undefined") return null;
    const parent = document.head || document.documentElement;
    if (!parent) return null;
    let style = document.getElementById(id);
    if (!style) {
      style = document.createElement("style");
      style.id = id;
      parent.appendChild(style);
    }
    if (style.textContent !== cssText) {
      style.textContent = cssText;
    }
    return style;
  }
  function ensureStylesLast(ids = []) {
    const head = document.head || document.documentElement;
    if (!head) return;
    for (const id of ids) {
      const node = document.getElementById(id);
      if (node && node.parentNode === head && head.lastElementChild !== node) {
        head.appendChild(node);
      }
    }
  }
  function prefersReducedMotion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (_) {
      return false;
    }
  }
  function resolveColorMode(colorMode) {
    if (colorMode === "dark" || colorMode === "light") return colorMode;
    try {
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } catch (_) {
      return "light";
    }
  }
  function watchSystemColorScheme(cb) {
    try {
      const mql = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
      if (mql && typeof mql.addEventListener === "function") {
        mql.addEventListener("change", cb);
      }
    } catch (_) {
    }
  }
  function isEditableTarget(target) {
    if (!target || target.nodeType !== 1) return false;
    const tag = target.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
  }
  function triggerNativePeacemaker() {
    const nativeBtn = qs("#peacemakerconfig");
    if (nativeBtn) {
      nativeBtn.click();
      return true;
    }
    return false;
  }
  var MOBILE_VIEWPORT_CONTENT = "width=device-width, initial-scale=1, viewport-fit=cover";
  function ensureMobileViewport(doc = document) {
    if (!doc || typeof doc.querySelector !== "function" || typeof doc.createElement !== "function") return null;
    const parent = doc.head || doc.documentElement;
    if (!parent) return null;
    let meta = doc.querySelector('meta[name="viewport"]');
    if (!meta) {
      meta = doc.createElement("meta");
      meta.setAttribute("name", "viewport");
      meta.setAttribute("content", MOBILE_VIEWPORT_CONTENT);
      parent.appendChild(meta);
      return meta;
    }
    const content = String(meta.getAttribute("content") || "");
    if (!/\bwidth\s*=\s*device-width\b/i.test(content)) {
      meta.setAttribute("content", MOBILE_VIEWPORT_CONTENT);
    } else if (!/\bviewport-fit\s*=\s*cover\b/i.test(content)) {
      meta.setAttribute("content", `${content.replace(/,\s*$/, "")}, viewport-fit=cover`);
    }
    if (doc.head && meta.parentNode !== doc.head) {
      doc.head.appendChild(meta);
    }
    return meta;
  }

  // src/shared/route.js
  function detectRoute(doc = document, loc = typeof location !== "undefined" ? location : { pathname: "/", href: "", search: "" }) {
    const q = (sel) => doc && typeof doc.querySelector === "function" ? doc.querySelector(sel) : null;
    const pathname = String(loc?.pathname || "/");
    const href = String(loc?.href || pathname);
    const file = (pathname.split("/").pop() || "").toLowerCase();
    const hasShell = Boolean(q("#wrapA") || q("#main") || q("#u-wrap") || q("#set-wrap"));
    const bodyText = doc?.body?.textContent || "";
    let type = "other";
    if (!hasShell && (q('meta[http-equiv="refresh"]') || /提示信息/.test(bodyText))) {
      type = "redirect";
    } else if (file === "login.php" || q('form[name="login"]')) {
      type = "login";
    } else if (file === "register.php" || q('form[name="register"]')) {
      type = "register";
    } else if (file === "post.php" || q('form[name="FORM"] #editor-content')) {
      type = "post";
    } else if (file === "read.php" || q("table.js-post") || q("#read_tpc")) {
      type = "read";
    } else if (file === "thread_new.php" || q("#wall .stream li.dcsns-li")) {
      type = "thread_wall";
    } else if (file === "thread.php" || q("#ajaxtable") && !q("#wall")) {
      type = "thread_list";
    } else if (file === "u.php" || q("#u-wrap")) {
      type = "user";
    } else if (file === "userpay.php" || q("#pay_begin") || q('#set-menu li.current a[href*="userpay.php"]')) {
      type = "userpay";
    } else if (file === "profile.php" || q("#pro_modify") || q('#set-menu a[href*="profile.php?action-modify"]')) {
      type = "profile";
    } else if (file === "message.php" || q("#set-wrap #infolist") || q("#set-wrap #msg_receivebox") || q('#set-menu a[href*="message.php"]')) {
      type = "message";
    } else if (/H_name[-=]tasks/i.test(href) || q('#main a[href*="H_name-tasks"]') && /任务/.test(doc?.title || "")) {
      type = "tasks";
    } else {
      const searchTable = q("#main .t table");
      const searchHeader = searchTable ? searchTable.querySelector("tr.tr2")?.textContent || "" : "";
      const isSearchResults = Boolean(
        searchTable && /主题列表/.test(searchTable.textContent || "") && /状态/.test(searchHeader) && /标题/.test(searchHeader)
      );
      if (file === "search2.php" || isSearchResults) {
        type = "search_results";
      } else if (file === "search.php" || q('form[name="sF"]')) {
        type = "search";
      } else if (file === "" || file === "index.php" || q('tbody[id^="cate_"] tr[id^="fid_"]')) {
        type = "index";
      }
    }
    let group = "other";
    if (type === "index") group = "index";
    else if (type === "thread_list" || type === "thread_wall") group = "forum";
    else if (type === "read") group = "read";
    else if (type === "post") group = "post";
    else if (type === "user") group = "user";
    else if (type === "message" || type === "profile" || type === "userpay") group = "settings";
    else if (type === "tasks") group = "tasks";
    else if (type === "search" || type === "search_results") group = "search";
    else if (type === "login" || type === "register") group = "auth";
    else if (type === "redirect") group = "redirect";
    return {
      type,
      group,
      isForum: group === "forum",
      isWall: type === "thread_wall",
      isSettingsCenter: group === "settings",
      isAuth: group === "auth"
    };
  }

  // src/shared/store.js
  function rawGet(key) {
    try {
      if (typeof GM_getValue === "function") {
        const val = GM_getValue(key, null);
        if (val !== null && val !== void 0) return val;
      }
    } catch (_) {
    }
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }
  function rawSet(key, value) {
    let wroteGm = false;
    try {
      if (typeof GM_setValue === "function") {
        GM_setValue(key, value);
        wroteGm = true;
      }
    } catch (_) {
    }
    if (!wroteGm) {
      try {
        localStorage.setItem(key, value);
      } catch (_) {
      }
    }
  }
  function migrateLegacyPrefs(raw, defaults) {
    if (!raw || typeof raw !== "object") return { ...defaults };
    const merged = { ...defaults };
    for (const key of Object.keys(defaults)) {
      if (raw[key] !== void 0 && raw[key] !== null) {
        merged[key] = raw[key];
      }
    }
    return merged;
  }
  function createStore(storageKey, defaults, legacyKeys = []) {
    let state = null;
    const listeners = /* @__PURE__ */ new Set();
    function load() {
      if (state) return state;
      let parsed = null;
      const raw = rawGet(storageKey);
      if (raw) {
        try {
          parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
        } catch (_) {
          parsed = null;
        }
      }
      if (!parsed && Array.isArray(legacyKeys)) {
        for (const lk of legacyKeys) {
          const lraw = rawGet(lk);
          if (!lraw) continue;
          try {
            parsed = typeof lraw === "string" ? JSON.parse(lraw) : lraw;
            if (parsed) break;
          } catch (_) {
            parsed = null;
          }
        }
      }
      state = migrateLegacyPrefs(parsed, defaults);
      return state;
    }
    function persist() {
      try {
        rawSet(storageKey, JSON.stringify(state));
      } catch (_) {
      }
    }
    return {
      all() {
        return { ...load() };
      },
      get(key) {
        const s = load();
        return key in s ? s[key] : defaults[key];
      },
      set(key, value) {
        const s = load();
        if (s[key] === value) return;
        s[key] = value;
        persist();
        listeners.forEach((fn) => {
          try {
            fn(s, key, value);
          } catch (_) {
          }
        });
      },
      patch(partial) {
        const s = load();
        let changed = false;
        for (const [k, v] of Object.entries(partial || {})) {
          if (s[k] !== v) {
            s[k] = v;
            changed = true;
          }
        }
        if (!changed) return;
        persist();
        listeners.forEach((fn) => {
          try {
            fn(s, "*", partial);
          } catch (_) {
          }
        });
      },
      onChange(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
      }
    };
  }
  function createCacheBox(storageKey) {
    let lastRaw = null;
    let rawLoaded = false;
    return {
      get(fallback = null) {
        const raw = rawGet(storageKey);
        if (typeof raw === "string") {
          lastRaw = raw;
          rawLoaded = true;
        }
        if (!raw) return fallback;
        try {
          return typeof raw === "string" ? JSON.parse(raw) : raw;
        } catch (_) {
          return fallback;
        }
      },
      set(val) {
        try {
          const serialized = JSON.stringify(val);
          if (!rawLoaded) {
            const existing = rawGet(storageKey);
            lastRaw = typeof existing === "string" ? existing : existing != null ? JSON.stringify(existing) : null;
            rawLoaded = true;
          }
          if (serialized === lastRaw) return;
          rawSet(storageKey, serialized);
          lastRaw = serialized;
        } catch (_) {
        }
      }
    };
  }

  // src/shared/icons.js
  var ICONS_24 = {
    home: '<path d="M10 19v-5h4v5c0 .55.45 1 1 1h3c.55 0 1-.45 1-1v-7h1.7c.46 0 .68-.57.33-.87L12.67 3.6c-.38-.34-.96-.34-1.34 0l-8.36 7.53c-.34.3-.13.87.33.87H5v7c0 .55.45 1 1 1h3c.55 0 1-.45 1-1z"/>',
    forum: '<path d="M20 6h-1v8c0 .55-.45 1-1 1H6v1c0 1.1.9 2 2 2h10l4 4V8c0-1.1-.9-2-2-2zm-3 5V4c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v13l4-4h9c1.1 0 2-.9 2-2z"/>',
    bolt: '<path d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66l4.8-8.38c.2-.35.73-.2.68.2L13 10h3.5c.49 0 .56.33.47.51l-.07.15-4.78 8.4c-.16.29-.44.94-1.12.94z"/>',
    search: '<path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>',
    task: '<path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-2 14l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>',
    mail: '<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>',
    person: '<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>',
    settings: '<path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>',
    palette: '<path d="M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>',
    close: '<path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>',
    chevron_left: '<path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>',
    chevron_right: '<path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>',
    chevron_down: '<path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>',
    arrow_up: '<path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>',
    edit: '<path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>',
    reply: '<path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z"/>',
    quote: '<path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>',
    bookmark: '<path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z"/>',
    star: '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>',
    push_pin: '<path d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z"/>',
    campaign: '<path d="M18 11v2h4v-2h-4zm-2 6.61c.96.71 2.21 1.65 3.2 2.39.4-.53.8-1.07 1.2-1.6-.99-.74-2.24-1.68-3.2-2.4-.4.54-.8 1.08-1.2 1.61zM20.4 5.6c-.4-.53-.8-1.07-1.2-1.6-.99.74-2.24 1.68-3.2 2.4.4.53.8 1.07 1.2 1.6.96-.72 2.21-1.65 3.2-2.4zM4 9c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h1v4h2v-4h1l5 3V6L8 9H4zm11.5 3c0-1.33-.58-2.53-1.5-3.35v6.69c.92-.81 1.5-2.01 1.5-3.34z"/>',
    lock: '<path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"/>',
    check: '<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>',
    coins: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z"/>',
    list: '<path d="M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z"/>',
    grid: '<path d="M4 11h5V5H4v6zm0 7h5v-6H4v6zm6 0h5v-6h-5v6zm6 0h5v-6h-5v6zm-6-7h5V5h-5v6zm6-6v6h5V5h-5z"/>',
    image: '<path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>',
    zoom_in: '<path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14zm.5-7H9v2H7v1h2v2h1v-2h2V9h-2V7z"/>',
    open_new: '<path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>',
    copy: '<path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>',
    print: '<path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/>',
    eye: '<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>',
    rss: '<circle cx="6.18" cy="17.82" r="2.18"/><path d="M4 4.44v2.83c7.03 0 12.73 5.7 12.73 12.73h2.83c0-8.59-6.97-15.56-15.56-15.56zm0 5.66v2.83c3.9 0 7.07 3.17 7.07 7.07h2.83c0-5.47-4.43-9.9-9.9-9.9z"/>',
    history: '<path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/>',
    light_mode: '<path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0a.996.996 0 0 0 0-1.41l-1.06-1.06zm1.06-10.96a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/>',
    dark_mode: '<path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/>',
    logout: '<path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>',
    more_vert: '<path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>',
    shield: '<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>'
  };
  function ensureIconSprite(doc = document) {
    if (!doc || !doc.body || doc.getElementById("sp-md3e-sprite")) return;
    const svgNS = "http://www.w3.org/2000/svg";
    const sprite = doc.createElementNS(svgNS, "svg");
    sprite.id = "sp-md3e-sprite";
    sprite.setAttribute("aria-hidden", "true");
    sprite.setAttribute("style", "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none");
    sprite.innerHTML = Object.entries(ICONS_24).map(([name, body]) => `<symbol id="sp-ic-${name}" viewBox="0 0 24 24">${body}</symbol>`).join("");
    doc.body.appendChild(sprite);
  }
  function renderIcon24(name, cls = "sp-icon") {
    const safeName = Object.prototype.hasOwnProperty.call(ICONS_24, name) ? name : "forum";
    return `<svg class="${cls}" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><use href="#sp-ic-${safeName}"/></svg>`;
  }

  // src/themes/md3e/state.js
  var MD3E_PALETTES = [
    { id: "sakura", name: "樱粉", swatch: "#B33B5F" },
    { id: "violet", name: "电光紫", swatch: "#6750A4" },
    { id: "ocean", name: "钴蓝", swatch: "#1F5FAD" },
    { id: "matcha", name: "青柠茶绿", swatch: "#3B6939" },
    { id: "amber", name: "落日琥珀", swatch: "#8C5000" },
    { id: "white", name: "纯白", swatch: "#FFFFFF", isLightSwatch: true }
  ];
  var MD3E_DEFAULTS = {
    colorMode: "auto",
    palette: "sakura",
    cleanAds: true,
    density: "comfortable",
    wallAspect: "cover",
    fontSize: "medium",
    collapsePinnedByDefault: true,
    mobileReadActions: false
  };
  var store = createStore("sp_md3e_prefs_v2", MD3E_DEFAULTS, ["sp_md3e_prefs_v1"]);
  var forumTreeCache = createCacheBox("sp_shared_forum_tree_v1");
  var userProfileCache = createCacheBox("sp_shared_user_profile_v1");
  var icon = (name, cls = "m3-icon") => renderIcon24(name, cls);
  var BRAND_LOGO_SVG = `<svg class="m3-brand-svg" viewBox="0 0 32 32" width="26" height="26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="2" y="2" width="28" height="28" rx="10" fill="var(--md-primary)"/>
  <path d="M16 7.2L17.9 12.1L22.8 14L17.9 15.9L16 20.8L14.1 15.9L9.2 14L14.1 12.1L16 7.2Z" fill="var(--md-on-primary)"/>
  <circle cx="22.5" cy="22.5" r="4.8" fill="var(--md-tertiary-container)"/>
  <path d="M22.5 20.2V24.8M20.2 22.5H24.8" stroke="var(--md-on-tertiary-container)" stroke-width="1.9" stroke-linecap="round"/>
</svg>`;
  var MD3E_FONT_SIZES = [
    { val: "small", label: "小" },
    { val: "medium", label: "中" },
    { val: "large", label: "大" },
    { val: "xlarge", label: "特大" }
  ];
  function applyThemeAttrs(changedKey = "*") {
    const html = document.documentElement;
    if (!html) return;
    const mode = resolveColorMode(store.get("colorMode"));
    const font = store.get("fontSize") || "medium";
    html.setAttribute("data-sp-theme", mode);
    html.setAttribute("data-sp-palette", store.get("palette") || "sakura");
    html.setAttribute("data-sp-density", store.get("density") || "comfortable");
    html.setAttribute("data-sp-font", font);
    html.setAttribute("data-sp-mobile-read-actions", store.get("mobileReadActions") ? "true" : "false");
    if (changedKey === "*" || changedKey === "fontSize") {
      document.querySelectorAll("[data-sp-font-seg] .m3-seg-btn").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.fontVal === font);
      });
    }
  }
  function installMd3eRipple(root = document) {
    if (!root || root.__spMd3eRippleBound) return;
    root.__spMd3eRippleBound = true;
    root.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      if (prefersReducedMotion()) return;
      const target = e.target?.closest?.(".m3-btn, .m3-icon-btn, .m3-chip, .m3-seg-btn, .m3-bnav-item, .m3-fab, .m3-qreply-fab");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const wave = document.createElement("span");
      wave.className = "m3-ripple";
      wave.style.width = `${size}px`;
      wave.style.height = `${size}px`;
      wave.style.left = `${e.clientX - rect.left - size / 2}px`;
      wave.style.top = `${e.clientY - rect.top - size / 2}px`;
      target.appendChild(wave);
      setTimeout(() => wave.remove(), 480);
    }, { passive: true });
  }

  // src/shared/parsers.js
  var SMART_TAG_RULES = [
    { re: /【新汉化作品】/g, label: "新汉化", tone: "danger" },
    { re: /\[(自购|自购自扫|自压|自抓)\]/gi, label: "$1", tone: "primary" },
    { re: /\[(原创|首发|独家)\]/gi, label: "$1", tone: "primary" },
    { re: /\[(无码|无修正|步兵|流出)\]/gi, label: "$1", tone: "warn" },
    { re: /\[(合集|全集|打包|系列)\]/gi, label: "$1", tone: "secondary" },
    { re: /\[(AI汉化|机翻|精翻|汉化|中文|官中|繁中|简中)\]/gi, label: "$1", tone: "accent" },
    { re: /\[(百度|度盘|夸克|PikPak|MEGA|秒传|微云|蓝奏|115|OD|GD|网盘|直连)\]/gi, label: "$1", tone: "neutral" },
    { re: /\[(\d+(?:\.\d+)?\s*(?:GB|MB|G|M|KB|TB))\]/gi, label: "$1", tone: "neutral" },
    { re: /\b((?:RJ|VJ|BJ)\d{5,8})\b/gi, label: "$1", tone: "accent", keepInTitle: true }
  ];
  function parseSmartTitle(raw) {
    const text = String(raw || "").replace(/\s+/g, " ").trim();
    if (!/[【\[]/.test(text) && !/\b(?:RJ|VJ|BJ)\d/i.test(text)) {
      return { raw: text, clean: text, tags: [] };
    }
    const tags = [];
    const seen = /* @__PURE__ */ new Set();
    let clean = text;
    for (const rule of SMART_TAG_RULES) {
      clean = clean.replace(rule.re, (full, g1) => {
        const label = rule.label.startsWith("$") ? (g1 || full).trim() : rule.label;
        const key = label.toLowerCase();
        if (label && !seen.has(key)) {
          seen.add(key);
          tags.push({ label, tone: rule.tone });
        }
        return rule.keepInTitle ? full : " ";
      });
    }
    clean = clean.replace(/\s+/g, " ").replace(/^[\s\-/|·]+/, "").trim() || text;
    return { raw: text, clean, tags };
  }
  function extractUserContext(doc = document, cacheBox = null) {
    const loginEl = qs("#user-login", doc);
    const infoBox = qs("#infobox", doc);
    const ctx = {
      loggedIn: false,
      username: "游客",
      userHref: "login.php",
      hasUnreadMsg: false,
      avatar: "",
      uid: "",
      hp: "",
      sp: "",
      po: "",
      lastLogin: "",
      levelText: "",
      honorText: "",
      shortcuts: [],
      statsToday: "",
      statsYesterday: "",
      statsMax: "",
      statsTotal: "",
      onlineText: "",
      quitHref: ""
    };
    if (loginEl) {
      const links = qsa("a", loginEl);
      const userLink = links.find((a) => /u\.php/i.test(a.getAttribute("href") || ""));
      if (userLink) {
        ctx.loggedIn = true;
        ctx.username = userLink.textContent.trim() || "用户";
        ctx.userHref = userLink.getAttribute("href") || "u.php";
      }
      const quitLink = links.find((a) => /action-quit/i.test(a.getAttribute("href") || ""));
      if (quitLink) ctx.quitHref = quitLink.getAttribute("href") || "";
      const msgImg = qs("#td_msg img", loginEl) || qs('a[href*="message.php"] img', loginEl);
      if (msgImg) {
        ctx.hasUnreadMsg = !/no-shortmail/i.test(msgImg.getAttribute("src") || "");
      }
    }
    if (infoBox) {
      const avatarImg = qs("#user_info img", infoBox);
      if (avatarImg) ctx.avatar = avatarImg.getAttribute("src") || "";
      const showFace = qs("#showface", infoBox);
      if (showFace) {
        for (const line of htmlToLines(showFace)) {
          let m;
          if (m = line.match(/^UID:\s*(\d+)/i)) ctx.uid = m[1].trim();
          else if (m = line.match(/^HP:\s*(.+)$/i)) ctx.hp = m[1].trim();
          else if (m = line.match(/^SP币:\s*(.+)$/i)) ctx.sp = m[1].trim();
          else if (m = line.match(/^魄:\s*(.+)$/i)) ctx.po = m[1].trim();
          else if (m = line.match(/^最后登录:\s*(.+)$/i)) ctx.lastLogin = m[1].trim();
        }
      }
      const honorEl = qs("#honor", infoBox);
      if (honorEl) ctx.honorText = honorEl.textContent.trim();
      const levelSpan = qs("#user_info .gray2 > span.fl", infoBox);
      if (levelSpan) {
        ctx.levelText = levelSpan.textContent.replace(/我的主题.*$/, "").trim().replace(/,\s*$/, "");
      }
      qsa("#shortcutforum li a", infoBox).forEach((a) => {
        const name = a.textContent.trim();
        if (name) ctx.shortcuts.push({ name, href: a.getAttribute("href") || "#" });
      });
      const rightBox = qs(".fr.tar", infoBox) || qs("td:last-child", infoBox);
      if (rightBox && !qs("#shortcutforum", rightBox)) {
        const statText = rightBox.textContent.replace(/\s+/g, " ").trim();
        const tM = statText.match(/今日[:：]\s*(\d+)/);
        const yM = statText.match(/昨日[:：]\s*(\d+)/);
        const mM = statText.match(/最高日[:：]\s*(\d+)/);
        const thM = statText.match(/主题[:：]\s*(\d+)/);
        const poM = statText.match(/帖子[:：]\s*(\d+)/);
        const memM = statText.match(/会员[:：]\s*(\d+)/);
        if (tM) ctx.statsToday = tM[1];
        if (yM) ctx.statsYesterday = yM[1];
        if (mM) ctx.statsMax = mM[1];
        if (thM && poM && memM) ctx.statsTotal = `主题 ${thM[1]} · 帖子 ${poM[1]} · 会员 ${memM[1]}`;
      }
    }
    const onlineTd = qs("#cate_info .tr2 td", doc) || qs("#cate_info", doc);
    if (onlineTd) {
      const om = onlineTd.textContent.match(/共\s*\d+\s*人在线/);
      if (om) ctx.onlineText = om[0].replace(/\s+/g, " ");
    }
    if (ctx.loggedIn && cacheBox) {
      if (ctx.uid || ctx.sp) {
        cacheBox.set({
          username: ctx.username,
          avatar: ctx.avatar,
          uid: ctx.uid,
          hp: ctx.hp,
          sp: ctx.sp,
          po: ctx.po,
          lastLogin: ctx.lastLogin,
          levelText: ctx.levelText,
          honorText: ctx.honorText
        });
      } else {
        const cached = cacheBox.get(null);
        if (cached && cached.username === ctx.username) {
          ctx.avatar = ctx.avatar || cached.avatar || "";
          ctx.uid = ctx.uid || cached.uid || "";
          ctx.hp = ctx.hp || cached.hp || "";
          ctx.sp = ctx.sp || cached.sp || "";
          ctx.po = ctx.po || cached.po || "";
          ctx.lastLogin = ctx.lastLogin || cached.lastLogin || "";
          ctx.levelText = ctx.levelText || cached.levelText || "";
          if (!ctx.honorText && cached.honorText) ctx.honorText = cached.honorText;
        }
      }
    }
    return ctx;
  }
  function extractForumTree(doc = document, cacheBox = null) {
    const prevTree = cacheBox ? cacheBox.get([]) || [] : [];
    const prevSubsByFid = {};
    for (const cat of prevTree) {
      for (const b of cat.boards || []) {
        const fid = b.fid || parseFidFromHref(b.href);
        if (fid && Array.isArray(b.subs) && b.subs.length) prevSubsByFid[fid] = b.subs;
      }
    }
    const categories = [];
    const indexBoxes = qsa(".contentwrap .t", doc).filter((box) => qs('tr[id^="fid_"]', box));
    if (indexBoxes.length) {
      for (const box of indexBoxes) {
        const h2a = qs("th.h h2 a", box);
        if (!h2a) continue;
        const boards = qsa('tr[id^="fid_"]', box).map((tr) => {
          const fid = tr.id.replace("fid_", "");
          const link = qs(`#fn_${fid}`, tr) || qs("h3 a", tr);
          if (!link) return null;
          const subs = qsa('th > div a[href*="fid-"]', tr).map((sa) => {
            const href = sa.getAttribute("href") || "#";
            return { name: sa.textContent.trim(), href, fid: parseFidFromHref(href) };
          }).filter((s) => s.name && s.fid !== fid);
          return {
            fid,
            name: link.textContent.trim(),
            href: link.getAttribute("href") || "#",
            subs
          };
        }).filter(Boolean);
        categories.push({
          title: h2a.textContent.trim(),
          href: h2a.getAttribute("href") || "#",
          boards
        });
      }
    } else {
      const menuCate = qs("#menu_cate", doc);
      if (menuCate) {
        qsa("ul.ul3", menuCate).forEach((ul) => {
          const h2a = qs("h2 a", ul);
          if (!h2a) return;
          const boards = qsa("li a", ul).map((a) => {
            const href = a.getAttribute("href") || "#";
            const fid = parseFidFromHref(href);
            return {
              fid,
              name: a.textContent.trim(),
              href,
              subs: prevSubsByFid[fid] || []
            };
          }).filter((b) => b.name);
          categories.push({
            title: h2a.textContent.trim(),
            href: h2a.getAttribute("href") || "#",
            boards
          });
        });
      }
    }
    if (categories.length > 0) {
      if (indexBoxes.length || !prevTree.length) {
        cacheBox?.set(categories);
      }
      return categories;
    }
    return prevTree;
  }
  function extractBreadcrumbs(doc = document) {
    const main = qs("#main", doc);
    const first = main && qs("#breadcrumbs", main) || qs("#breadcrumbs", doc);
    const info = {
      crumbs: [],
      rssHref: "",
      shortcutNode: null,
      modeLink: null,
      rawEl: first
    };
    if (!first) return info;
    const crumbItems = qsa(".crumbs-item", first);
    if (crumbItems.length) {
      crumbItems.forEach((item) => {
        if (qs("#td_cate", item)) return;
        if (item.tagName === "A") {
          info.crumbs.push({
            text: item.textContent.trim(),
            href: item.getAttribute("href") || "#",
            isCurrent: item.classList.contains("current")
          });
        } else {
          const strongA = qs("strong a", item) || qs("a", item);
          if (strongA) {
            info.crumbs.push({
              text: strongA.textContent.trim(),
              href: strongA.getAttribute("href") || "#",
              isCurrent: true
            });
          }
          const rssA = qs('a[href*="rss.php"]', item);
          if (rssA) info.rssHref = rssA.getAttribute("href") || "";
          const sc = qs("#shortcut", item);
          if (sc) info.shortcutNode = sc;
        }
      });
    } else {
      qsa("a[href]", first).forEach((a) => {
        const href = a.getAttribute("href") || "#";
        if (/rss\.php/i.test(href)) {
          info.rssHref = href;
          return;
        }
        const text = a.textContent.trim();
        if (text) info.crumbs.push({ text, href, isCurrent: false });
      });
    }
    const modeA = qs('span.fr a[href*="thread"]', first) || qs("span.fr a", first);
    if (modeA) {
      info.modeLink = {
        text: modeA.textContent.trim(),
        href: modeA.getAttribute("href") || "#"
      };
    }
    return info;
  }
  function extractPagination(root = document, ignoreSelector = "") {
    const scope = root === document ? qs("#main", document) || document : root;
    const isIgnored = (node) => Boolean(ignoreSelector && node?.closest?.(ignoreSelector));
    const candidateSet = /* @__PURE__ */ new Set();
    qsa('.t3 .pages, .pages, .page, [class*="pages"], .pagination, .pager, .pg', scope).forEach((node) => {
      if (!isIgnored(node) && !node.closest?.("#breadcrumbs, .tpc_content, table.js-post")) candidateSet.add(node);
    });
    const parseJumpTemplate = (inp) => {
      if (!inp) return null;
      const attrs = [
        inp.getAttribute("onkeydown") || "",
        inp.getAttribute("onkeypress") || "",
        inp.getAttribute("onchange") || ""
      ].join(" ");
      const m = attrs.match(/(?:window\.)?location(?:\.href)?\s*=\s*['"]([^'"]+)['"](?:\s*\+\s*[^+;'"]+(?:\s*\+\s*['"]([^'"]*)['"])?)?/i);
      return m ? { prefix: m[1], suffix: m[2] || "" } : null;
    };
    const deriveTemplateFromHref = (href) => {
      if (!href || href === "#" || /^javascript:/i.test(href)) return null;
      let m = href.match(/^(.*?(?:-|&|\?)page-)(\d+)(.*)$/i);
      if (m) return { prefix: m[1], suffix: m[3] || "" };
      m = href.match(/^(.*?[?&]page=)(\d+)(.*)$/i);
      if (m) return { prefix: m[1], suffix: m[3] || "" };
      return null;
    };
    const isPaginationLinkLabel = (label, href) => {
      if (/^\d+$/.test(label)) return true;
      if (/^(?:[«»<>]+|首页|末页|上一页|下一页|上页|下页|\.\.\.)$/.test(label)) return true;
      return /(?:-|&|\?)page[-=]\d+/i.test(href);
    };
    const parseSingleBox = (pagesBox) => {
      if (pagesBox.querySelector?.("#breadcrumbs, table.js-post, #ajaxtable")) return null;
      const items = [];
      let summary = "";
      let currentPage = 0;
      let totalPages = 0;
      let goTemplate = null;
      const text = pagesBox.textContent || "";
      const textSummary = text.match(/Pages:\s*(\d+)\s*\/\s*(\d+)/i) || text.match(/(\d+)\s*\/\s*(\d+)\s*页/);
      if (textSummary) {
        currentPage = parseInt(textSummary[1], 10) || 0;
        totalPages = parseInt(textSummary[2], 10) || 0;
        summary = `${currentPage}/${totalPages}`;
      }
      const jumpInput = qs('input[type="text"], input[type="number"], input:not([type])', pagesBox);
      if (jumpInput) goTemplate = parseJumpTemplate(jumpInput);
      const ul = pagesBox.tagName === "UL" ? pagesBox : qs("ul", pagesBox);
      const nodes = ul ? qsa(":scope > li", ul) : Array.from(pagesBox.children || []);
      const pushLink = (a) => {
        const href = (a.getAttribute("href") || "").trim();
        const label = a.textContent.trim();
        if (!label || !href || /^javascript:/i.test(href)) return;
        if (/action-previous|goto-(?:previous|next)/i.test(href)) return;
        if (!isPaginationLinkLabel(label, href)) return;
        if (!goTemplate) {
          const derived = deriveTemplateFromHref(href);
          if (derived) goTemplate = derived;
        }
        items.push({ label, href, current: false });
      };
      const pushCurrent = (label) => {
        const clean = String(label || "").trim();
        if (!clean) return;
        const n = parseInt(clean, 10);
        if (n > 0 && !currentPage) currentPage = n;
        items.push({ label: clean, href: "", current: true });
      };
      for (const node of nodes) {
        if (node.classList?.contains("pagesone")) {
          const inp = qs("input", node);
          if (inp && !goTemplate) goTemplate = parseJumpTemplate(inp);
          continue;
        }
        const tag = node.tagName;
        if (tag === "LI") {
          const b = qs("b, strong", node);
          if (b && !qs("a", node)) {
            pushCurrent(b.textContent);
            continue;
          }
          const a = qs("a", node);
          if (a) {
            pushLink(a);
            continue;
          }
          if (node.classList?.contains("current") || /^\d+$/.test(node.textContent.trim())) {
            pushCurrent(node.textContent);
          }
        } else if (tag === "A") {
          pushLink(node);
        } else if (tag === "B" || tag === "STRONG") {
          pushCurrent(node.textContent);
        } else if (tag === "SPAN") {
          const innerA = qs("a", node);
          const innerB = qs("b, strong", node);
          if (innerA) pushLink(innerA);
          else if (innerB) pushCurrent(innerB.textContent);
          else if (/^\d+$/.test(node.textContent.trim())) pushCurrent(node.textContent);
        }
      }
      if (!items.length) {
        qsa("a, b, strong", pagesBox).forEach((elNode) => {
          if (elNode.closest?.(".pagesone")) return;
          if (elNode.tagName === "A") pushLink(elNode);
          else if (/^\d+$/.test(elNode.textContent.trim())) pushCurrent(elNode.textContent);
        });
      }
      if (!items.length) return null;
      const numPages = items.map((it) => /^\d+$/.test(it.label) ? parseInt(it.label, 10) : 0).filter((n) => n > 0);
      if (!totalPages && numPages.length) totalPages = Math.max(...numPages);
      if (!currentPage) {
        const curItem = items.find((it) => it.current && /^\d+$/.test(it.label));
        if (curItem) currentPage = parseInt(curItem.label, 10);
      }
      let hasPageLink = false;
      for (const it of items) {
        if (!it.href) continue;
        const pm = it.href.match(/(?:-|&|\?)page[-=](\d+)/i);
        if (pm) {
          hasPageLink = true;
          const n = parseInt(pm[1], 10);
          if (n > totalPages) totalPages = n;
        }
      }
      if (currentPage && totalPages) summary = `${currentPage}/${totalPages}`;
      const isPagination = totalPages > 1 || Boolean(goTemplate) || hasPageLink || numPages.length > 1;
      if (!isPagination) return null;
      const buildPageUrl = (page) => goTemplate ? `${goTemplate.prefix}${page}${goTemplate.suffix}` : "";
      const findNumHref = (n) => items.find((it) => it.label === String(n) && it.href)?.href || buildPageUrl(n);
      const prevHref = currentPage > 1 ? findNumHref(currentPage - 1) : "";
      const nextHref = totalPages > 0 && currentPage < totalPages ? findNumHref(currentPage + 1) : "";
      return { items, summary, currentPage, totalPages, goTemplate, prevHref, nextHref, buildPageUrl };
    };
    const pickBest = (nodes) => {
      let best = null;
      for (const box of nodes) {
        const parsed = parseSingleBox(box);
        if (!parsed) continue;
        if (parsed.totalPages > 1 || parsed.items.length > 1 || parsed.items.some((i) => !i.current)) {
          if (!best || parsed.goTemplate && !best.goTemplate || parsed.items.length > best.items.length) {
            best = parsed;
          }
        }
      }
      return best;
    };
    let best = pickBest(Array.from(candidateSet));
    if (!best) {
      const fallbackSet = /* @__PURE__ */ new Set();
      qsa("a[href]", scope).forEach((a) => {
        if (isIgnored(a) || a.closest?.("#breadcrumbs, .tpc_content, table.js-post, #ajaxtable")) return;
        const href = (a.getAttribute("href") || "").trim();
        if (!/(?:-|&|\?)page[-=]\d+/i.test(href)) return;
        if (/action-previous|goto-(?:previous|next)/i.test(href)) return;
        const box = a.closest(".pages, .page, .pagination, .pager, .pg, ul");
        if (box && !candidateSet.has(box) && !isIgnored(box) && !box.closest?.("#breadcrumbs, .tpc_content, table.js-post")) {
          fallbackSet.add(box);
        }
      });
      if (fallbackSet.size) best = pickBest(Array.from(fallbackSet));
    }
    return best;
  }
  function extractIndexData(doc = document) {
    const notices = qsa("#notice0 ul li a", doc).map((a) => ({
      text: a.textContent.trim(),
      href: a.getAttribute("href") || "notice.php"
    })).filter((n) => n.text);
    const feeds = [];
    const mainTs = qsa("#main > .t", doc);
    const feedBox = mainTs.find((box) => !box.closest(".contentwrap") && qs("tr.tr2 td", box) && qs("tr.tr3 td", box));
    if (feedBox) {
      const titles = qsa("tr.tr2 td", feedBox).map((td) => td.textContent.trim());
      const cells = qsa("tr.tr3 td", feedBox);
      titles.forEach((title, idx) => {
        const cell = cells[idx];
        if (!title || !cell) return;
        const scriptSrc = qs('script[src*="new.php"]', cell)?.getAttribute("src") || "";
        const seen = /* @__PURE__ */ new Set();
        const initialItems = [];
        qsa("a[href]", cell).forEach((a) => {
          const href = a.getAttribute("href") || "#";
          const t = (a.getAttribute("title") || a.textContent || "").replace(/^[\s●•·]+/, "").trim();
          if (!t) return;
          const key = parseTidFromHref(href) || href;
          if (seen.has(key)) return;
          seen.add(key);
          initialItems.push({ title: t, href, meta: "" });
        });
        let boardHref = "search2.php?orderway-postdate-asc-desc-newatc-1.html";
        if (/fidin=221/i.test(scriptSrc) || /GALGAME/i.test(title)) boardHref = "thread.php?fid-221.html";
        else if (/fidin=48/i.test(scriptSrc) || /求物/.test(title)) boardHref = "thread.php?fid-48.html";
        else if (/order=1/.test(scriptSrc) || /最新回复/.test(title)) boardHref = "thread.php?fid-9.html";
        feeds.push({ id: String(idx), title, scriptSrc, boardHref, initialItems });
      });
    }
    const categories = [];
    qsa(".contentwrap .t", doc).forEach((box) => {
      const rows = qsa('tr[id^="fid_"]', box);
      if (!rows.length) return;
      const h2a = qs("th.h h2 a", box);
      const title = h2a ? h2a.textContent.trim() : qs("th.h", box)?.textContent.trim() || "论坛分区";
      const href = h2a ? h2a.getAttribute("href") || "#" : "#";
      const boards = rows.map((tr) => {
        const fid = tr.id.replace("fid_", "");
        const titleA = qs(`#fn_${fid}`, tr) || qs("h3 a", tr);
        if (!titleA) return null;
        const iconSrc = qs("td.icon img", tr)?.getAttribute("src") || "";
        const hasNew = /new\.gif/i.test(iconSrc);
        const isLocked = /lock\.gif/i.test(iconSrc);
        const todayRaw = qs("span.s3", tr)?.textContent || "";
        const todayCount = todayRaw.replace(/[()\s]/g, "");
        const descEl = qs(`#desc_${fid}`, tr);
        const descHtml = descEl ? descEl.innerHTML.trim() : "";
        const subs = qsa('th > div a[href*="fid-"]', tr).map((sa) => ({
          name: sa.textContent.trim(),
          href: sa.getAttribute("href") || "#",
          fid: parseFidFromHref(sa.getAttribute("href") || "")
        })).filter((s) => s.name && s.fid !== fid);
        const cells = qsa(":scope > td, :scope > th", tr);
        const statsText = (cells[2]?.textContent || "").replace(/\s+/g, " ").trim();
        const lastCell = cells[3];
        const lastA = lastCell ? qs('a[href*="read.php"], a.a2', lastCell) : null;
        const lastMeta = lastCell ? qs("span.gray2, span.f10", lastCell)?.textContent.trim() || "" : "";
        const authOnly = !lastA && /认证论坛/.test(lastCell?.textContent || "");
        return {
          fid,
          name: titleA.textContent.trim(),
          href: titleA.getAttribute("href") || "#",
          hasNew,
          isLocked,
          todayCount: todayCount && todayCount !== "0" ? todayCount : "",
          descHtml,
          subs,
          statsText,
          lastTitle: lastA ? lastA.textContent.trim() : "",
          lastHref: lastA ? lastA.getAttribute("href") || "#" : "",
          lastMeta,
          authOnly
        };
      }).filter(Boolean);
      categories.push({ title, href, boards });
    });
    const friendLinks = [];
    const friendBox = mainTs.find((b) => /友情链接/.test(b.textContent || ""));
    if (friendBox) {
      qsa("a[href]", friendBox).forEach((a) => {
        const name = a.textContent.trim();
        const href = a.getAttribute("href") || "";
        if (name && href && !/^javascript:/i.test(href)) {
          friendLinks.push({ name, href });
        }
      });
    }
    return { notices, feeds, categories, friendLinks };
  }
  function extractSubForums(doc = document) {
    const childTbody = qs("#cate_children", doc);
    if (!childTbody) return [];
    const subCards = [];
    const seenFids = /* @__PURE__ */ new Set();
    const parseScope = (scopeEl, isCellMode) => {
      const titleA = qs("h2 a, h3 a", scopeEl);
      if (!titleA) return null;
      const href = titleA.getAttribute("href") || "#";
      const fid = parseFidFromHref(href) || titleA.textContent.trim();
      if (seenFids.has(fid)) return null;
      seenFids.add(fid);
      const iconSrc = qs('td.icon img, img[src*="new.gif"], img[src*="old.gif"], img[src*="lock.gif"]', scopeEl)?.getAttribute("src") || "";
      const hasNew = /new\.gif/i.test(iconSrc);
      const isLocked = /lock\.gif/i.test(iconSrc);
      const todayRaw = qs("span.s3", scopeEl)?.textContent.replace(/[()\s]/g, "") || "";
      const titleCell = titleA.closest("th, td") || scopeEl;
      const descEl = qs('.smalltxt, [id^="desc_"], p, span.gray', titleCell);
      let descHtml = descEl && descEl.innerHTML.trim() ? descEl.innerHTML.trim() : "";
      if (!descHtml) {
        const clone = titleCell.cloneNode(true);
        qsa('h2, h3, span.s3, .smalltxt, a[href*="fid"]', clone).forEach((n) => n.remove());
        const plain = clone.textContent.replace(/子版块\s*[:：]?/g, "").replace(/\s+/g, " ").trim();
        if (plain.length > 1) descHtml = escapeHtml(plain);
      }
      const nestedSubs = qsa('a[href*="thread.php?fid-"], a[href*="thread_new.php?fid-"]', titleCell).filter((a) => a !== titleA && a.textContent.trim()).map((a) => ({ name: a.textContent.trim(), href: a.getAttribute("href") || "#" }));
      let statsText = "";
      let lastA = null;
      let lastMeta = "";
      if (!isCellMode) {
        const statsTd = qs("td.f10, td.y-style.f10", scopeEl);
        if (statsTd) statsText = statsTd.textContent.replace(/\s+/g, " ").trim();
        lastA = qsa('a[href*="read.php"], a.a2', scopeEl).find((a) => a !== titleA) || null;
        if (lastA) {
          const lastCell = lastA.closest("th, td");
          lastMeta = lastCell ? qs("span.gray2, span.f10", lastCell)?.textContent.trim() || "" : "";
        }
      } else {
        const statsSpan = qs(".f10, .gray", scopeEl);
        if (statsSpan && statsSpan !== descEl && /\d/.test(statsSpan.textContent)) {
          statsText = statsSpan.textContent.replace(/\s+/g, " ").trim();
        }
        lastA = qs('a[href*="read.php"], a.a2', scopeEl);
      }
      return {
        fid,
        name: titleA.textContent.trim(),
        href,
        hasNew,
        isLocked,
        todayCount: todayRaw && todayRaw !== "0" ? todayRaw : "",
        descHtml,
        nestedSubs,
        statsText,
        lastTitle: lastA ? lastA.textContent.trim() : "",
        lastHref: lastA ? lastA.getAttribute("href") || "#" : "",
        lastMeta
      };
    };
    const rows = qsa("tr.tr3", childTbody);
    (rows.length ? rows : qsa("tr", childTbody)).forEach((tr) => {
      const directCells = qsa(":scope > td, :scope > th", tr);
      const h2Cells = directCells.filter((c) => qs("h2 a", c));
      if (h2Cells.length >= 2) {
        h2Cells.forEach((cell) => {
          const item = parseScope(cell, true);
          if (item) subCards.push(item);
        });
      } else {
        const item = parseScope(tr, false);
        if (item) subCards.push(item);
      }
    });
    return subCards;
  }
  function extractForumHeaderData(doc = document, crumbsInfo = null, isWall = false) {
    const crumbs = crumbsInfo || extractBreadcrumbs(doc);
    const forumCrumb = crumbs.crumbs[crumbs.crumbs.length - 1];
    const title = forumCrumb ? forumCrumb.text : (doc.title || "").split("-")[0].trim();
    const postBtnA = qs("#td_post", doc)?.closest("a") || qs('a[href^="post.php?fid-"]', doc);
    let listHref = "";
    let wallHref = "";
    if (crumbs.modeLink) {
      if (isWall) {
        wallHref = typeof location !== "undefined" ? location.href : "#";
        listHref = crumbs.modeLink.href;
      } else {
        listHref = typeof location !== "undefined" ? location.href : "#";
        wallHref = crumbs.modeLink.href;
      }
    }
    let shortcutFid = "";
    let shortcutOrigA = null;
    if (crumbs.shortcutNode) {
      shortcutOrigA = qs("a", crumbs.shortcutNode);
      const onclickAttr = shortcutOrigA?.getAttribute("onclick") || "";
      shortcutFid = (onclickAttr.match(/fid=(\d+)/i) || [])[1] || parseFidFromHref(typeof location !== "undefined" ? location.href : "");
    }
    const noticeEl = qs("#cate_thread #tab_1", doc) || qs("#tab_1", doc) || qs("div.gonggao", doc);
    const subForums = extractSubForums(doc);
    const filterChips = qsa(".threadlist li", doc).map((li) => {
      const a = qs("a", li);
      if (!a) return null;
      return {
        text: a.textContent.trim(),
        href: a.getAttribute("href") || "#",
        active: li.classList.contains("current")
      };
    }).filter(Boolean);
    const sortForm = qs('form[action*="thread.php"]', doc);
    const readlogBtn = qs("#readlog", doc);
    return {
      title,
      isWall,
      postHref: postBtnA ? postBtnA.getAttribute("href") || "" : "",
      listHref,
      wallHref,
      shortcutFid,
      shortcutOrigA,
      rssHref: crumbs.rssHref,
      noticeEl: noticeEl && noticeEl.textContent.trim() ? noticeEl : null,
      subForums,
      filterChips,
      sortForm,
      readlogBtn
    };
  }
  function parseThreadRow(tr, filterAds = true) {
    if (!tr || filterAds && isAdElement(tr)) return null;
    const cells = qsa(":scope > td, :scope > th", tr);
    if (cells.length < 4) return null;
    const iconCell = cells[0];
    const titleCell = cells[1];
    const authorCell = cells[2];
    const statCell = cells[3];
    const lastCell = cells[4] || null;
    const titleA = qs('h3 a[href*="read.php"]', titleCell) || qs('a[id^="a_ajax_"]', titleCell) || qs("h3 a", titleCell) || qs('a[href*="read.php"]', titleCell) || qs('a[href*="notice.php"]', titleCell);
    if (!titleA) return null;
    const href = titleA.getAttribute("href") || "#";
    const tid = parseTidFromHref(href);
    const rawTitle = titleA.textContent.replace(/\s+/g, " ").trim();
    if (!rawTitle) return null;
    const parsed = parseSmartTitle(rawTitle);
    const iconSrc = (qs("img", iconCell)?.getAttribute("src") || "").toLowerCase();
    const isNotice = /anc\.gif/.test(iconSrc) || /notice\.php/i.test(href) || /论坛公告/.test(titleCell.textContent);
    const isSticky = /headtopic|topichd|top\./.test(iconSrc);
    const isLocked = /lock/.test(iconSrc);
    const isDigest = /digest/.test(iconSrc) || !!qs('img[src*="digest"]', titleCell);
    const isHot = /hot/.test(iconSrc);
    const typeA = qsa('a.s8, a[href*="-type-"]', titleCell).find((a) => a !== titleA);
    const typeTag = typeA ? typeA.textContent.replace(/^\[|\]$/g, "").trim() : "";
    const hasImg = !!qs('img[src*="img.gif"]', titleCell);
    const hasAtt = !!qs('img[src*="file.gif"], img[src*="att"]', titleCell);
    const isNew = !!qs('img[src*="new.gif"]', titleCell);
    const pageLinks = qsa(".tpage a", titleCell).map((a) => ({
      label: a.textContent.trim(),
      href: a.getAttribute("href") || "#"
    }));
    const authorA = qs("a", authorCell);
    const authorName = authorA ? authorA.textContent.trim() : authorCell.textContent.replace(/\s+/g, " ").trim();
    const authorHref = authorA ? authorA.getAttribute("href") || "" : "";
    const dateText = qs(".f10, .gray2, div", authorCell)?.textContent.trim() || "";
    const statRaw = (statCell?.textContent || "").replace(/\s+/g, " ").trim();
    const statM = statRaw.match(/(\d+)\s*\/\s*(\d+)/);
    const replies = statM ? parseInt(statM[1], 10) : parseInt(statRaw, 10) || 0;
    const views = statM ? parseInt(statM[2], 10) : 0;
    let lastTime = "";
    let lastHref = "";
    let lastAuthor = "";
    if (lastCell) {
      const la = qs("a", lastCell);
      if (la) {
        lastTime = la.textContent.trim();
        lastHref = la.getAttribute("href") || "";
      }
      const byM = lastCell.textContent.match(/by[:：]\s*(.+)$/i);
      if (byM) lastAuthor = byM[1].trim();
    }
    let statusTone = "normal";
    let statusIcon = "forum";
    if (isNotice) {
      statusTone = "notice";
      statusIcon = "campaign";
    } else if (isSticky) {
      statusTone = "pin";
      statusIcon = "push_pin";
    } else if (isLocked) {
      statusTone = "lock";
      statusIcon = "lock";
    } else if (isDigest) {
      statusTone = "digest";
      statusIcon = "star";
    } else if (isHot || replies >= 30) {
      statusTone = "hot";
      statusIcon = "bolt";
    }
    return {
      tid,
      href,
      rawTitle,
      cleanTitle: parsed.clean,
      tags: parsed.tags,
      typeTag,
      isNotice,
      isSticky,
      isPinned: isNotice || isSticky,
      isLocked,
      isDigest,
      isHot,
      hasImg,
      hasAtt,
      isNew,
      pageLinks,
      authorName,
      authorHref,
      dateText,
      replies,
      views,
      lastTime,
      lastHref,
      lastAuthor,
      statusTone,
      statusIcon,
      filterText: `${rawTitle} ${typeTag} ${authorName} ${lastAuthor}`.toLowerCase()
    };
  }
  function extractThreadListData(doc = document, ignoreSelector = "", filterAds = true) {
    const table = qs("#ajaxtable", doc);
    const pinned = [];
    const normals = [];
    const pag = extractPagination(doc, ignoreSelector);
    if (table) {
      const rows = qsa("tr", table);
      const hasDivider = rows.some((r) => r.classList.contains("tr2") && /普通主题/.test(r.textContent || ""));
      let inNormal = !hasDivider;
      for (const tr of rows) {
        if (tr.classList.contains("tr2")) {
          if (/普通主题/.test(tr.textContent || "")) inNormal = true;
          continue;
        }
        if (!tr.classList.contains("tr3")) continue;
        const item = parseThreadRow(tr, filterAds);
        if (!item) continue;
        if (!inNormal || item.isPinned) pinned.push(item);
        else normals.push(item);
      }
    }
    return {
      pinned,
      normals,
      pagination: pag,
      nextPageHref: pag?.nextHref || ""
    };
  }
  function extractThreadWallData(doc = document, ignoreSelector = "", filterAds = true) {
    const pinned = [];
    qsa("#ajaxtable tr.tr3", doc).forEach((tr) => {
      const item = parseThreadRow(tr, filterAds);
      if (item) pinned.push(item);
    });
    const wallImages = [];
    const cards = [];
    qsa("#wall .stream li.dcsns-li", doc).forEach((li) => {
      const titleA = qs(".section-title a", li);
      if (!titleA) return;
      const href = titleA.getAttribute("href") || "#";
      const tid = parseTidFromHref(href);
      const imgSrc = qs(".section-text img", li)?.getAttribute("src") || "";
      const isNoImg = !imgSrc || /noimageavailble/i.test(imgSrc);
      let imgIndex = -1;
      if (!isNoImg) {
        imgIndex = wallImages.length;
        wallImages.push(imgSrc);
      }
      const parsed = parseSmartTitle(titleA.textContent);
      const textWrap = qs(".section-text", li);
      const statsM = textWrap ? textWrap.textContent.match(/回复\/人气[:：]\s*([\d]+\s*\/\s*[\d]+)/) : null;
      const authorA = qs(".section-intro a", li);
      const dateTd = qsa(".section-intro td", li)[1];
      cards.push({
        tid,
        href,
        imgSrc,
        isNoImg,
        imgIndex,
        parsed,
        statsStr: statsM ? statsM[1].replace(/\s+/g, "") : "",
        authorName: authorA ? authorA.textContent.trim() : "",
        authorHref: authorA ? authorA.getAttribute("href") || "#" : "",
        dateStr: dateTd ? dateTd.textContent.trim() : "",
        filterText: `${parsed.raw} ${authorA ? authorA.textContent : ""}`.toLowerCase()
      });
    });
    return {
      pinned,
      cards,
      wallImages,
      pagination: extractPagination(doc, ignoreSelector)
    };
  }
  function extractReadData(doc = document, ignoreSelector = "") {
    const subjectH1 = qs("#subject_tpc", doc);
    const rawTitle = subjectH1 ? subjectH1.textContent.trim() : (doc.title || "").split("|")[0].split("-")[0].trim();
    const parsedTitle = parseSmartTitle(rawTitle);
    const prevThreadHref = qs('a[href*="goto-previous"]', doc)?.getAttribute("href") || "";
    const nextThreadHref = qs('a[href*="goto-next"]', doc)?.getAttribute("href") || "";
    const newPostHref = (qs("#td_post", doc)?.closest("a") || qs('a[href^="post.php?fid-"]', doc))?.getAttribute("href") || "";
    const replyPageHref = qs('a[href*="post.php?action-reply"]', doc)?.getAttribute("href") || "";
    const printHref = qs('.h2 a[href*="/simple/"]', doc)?.getAttribute("href") || "";
    const opOnlyHref = qs('.tiptop a[href*="read.php?tid-"][href*="-uid-"]', doc)?.getAttribute("href") || "";
    const tid = parseTidFromHref(typeof location !== "undefined" ? location.href : "") || qs('input[name="tid"]', doc)?.value || "";
    const allImages = [];
    const floors = [];
    qsa("table.js-post", doc).forEach((tbl, idx) => {
      const tpcContent = qs('.tpc_content [id^="read_"]', tbl);
      if (!tpcContent) return;
      const pid = tpcContent.id.replace("read_", "");
      const floorText = qs(".tiptop a.s3", tbl)?.textContent.trim() || (pid === "tpc" ? "GF" : `#${idx + 1}`);
      const isOP = pid === "tpc" || /^GF$/i.test(floorText);
      const prevAnchor = tbl.parentElement?.previousElementSibling;
      const anchorName = prevAnchor && prevAnchor.tagName === "A" && prevAnchor.getAttribute("name") || pid;
      const authorLink = qs('th.r_two div[align="center"] a', tbl) || qs("th.r_two strong a", tbl) || qs('th.r_two a[href*="u.php"]', tbl);
      const authorName = authorLink ? authorLink.textContent.trim() : "匿名用户";
      const authorHref = authorLink ? authorLink.getAttribute("href") || "" : "";
      const avatarSrc = qs(".user-pic img", tbl)?.getAttribute("src") || "";
      const showFace = qs('[id^="showface_"]', tbl);
      const timeText = qs(".tiptop span.fl.gray", tbl)?.textContent.trim() || "";
      const bianjiEl = qs(".tiptop .bianji", tbl);
      const editOrigA = qs('.tiptop .bianji a[href*="action-modify"], .tiptop a[id^="modify_"], a[href*="post.php?action-modify"]', tbl);
      const editHref = editOrigA ? editOrigA.getAttribute("href") || "" : "";
      const bianjiActions = bianjiEl ? qsa("a[href]", bianjiEl).filter((a) => a !== editOrigA).map((a) => ({ text: a.textContent.trim(), href: a.getAttribute("href") || "#", origA: a })).filter((a) => a.text) : [];
      let bianjiText = "";
      if (bianjiEl) {
        const clone = bianjiEl.cloneNode(true);
        qsa("a", clone).forEach((a) => a.remove());
        bianjiText = clone.textContent.replace(/[\s|｜]+/g, " ").trim();
      }
      const onlyAuthorHref = qs('.tiptop .fr a[href*="-uid-"]', tbl)?.getAttribute("href") || "";
      const peacemakers = qsa(".apeacemaker", tbl);
      const contentBox = qs(`#td_${pid} .tpc_content`, tbl) || tpcContent.parentElement;
      const floorImages = [];
      if (contentBox) {
        qsa("img", contentBox).forEach((img) => {
          const src = img.getAttribute("data-original-src") || img.getAttribute("src") || "";
          if (!src || /smile\//i.test(src)) return;
          const imgIdx = allImages.length;
          allImages.push(src);
          floorImages.push({ img, src, imgIdx });
        });
      }
      const buyBlocks = contentBox ? qsa("h6.quote.jumbotron", contentBox).map((hq) => {
        const text = qs("span", hq)?.textContent.trim() || hq.textContent.trim();
        const origBtn = qs('input[type="button"], button', hq);
        const onclickCode = origBtn?.getAttribute("onclick") || "";
        const hasBuyAction = Boolean(origBtn || /location\.href\s*=/.test(hq.innerHTML));
        return { node: hq, text, origBtn, onclickCode, hasBuyAction };
      }) : [];
      const markEl = qs(`#mark_${pid}`, tbl) || qs("div.tips.tal", tbl);
      floors.push({
        pid,
        idx,
        isOP,
        anchorName,
        authorName,
        authorHref,
        avatarSrc,
        showFace,
        floorText,
        timeText,
        bianjiText,
        editHref,
        bianjiActions,
        onlyAuthorHref,
        peacemakers,
        contentBox,
        floorImages,
        buyBlocks,
        markEl: markEl && markEl.textContent.trim() ? markEl : null,
        replyOrigA: qs(".readbot .huifu a", tbl),
        quoteOrigA: qs(".readbot .yinyong a", tbl),
        favorOrigA: qs(".readbot .shou a", tbl)
      });
    });
    const quickReplyForm = qs('form[name="FORM"]', doc);
    return {
      rawTitle,
      parsedTitle,
      tid,
      prevThreadHref,
      nextThreadHref,
      newPostHref,
      replyPageHref,
      printHref,
      opOnlyHref,
      pagination: extractPagination(doc, ignoreSelector),
      allImages,
      floors,
      quickReplyForm
    };
  }
  function extractPostData(doc = document, crumbsInfo = null) {
    const form = qs('form[name="FORM"]', doc);
    const crumbs = crumbsInfo || extractBreadcrumbs(doc);
    const actionVal = qs('input[name="action"]', form)?.value || "new";
    const modeTitle = actionVal === "reply" ? "发表回复" : actionVal === "modify" ? "编辑帖子" : "发表新主题";
    const forumCrumb = crumbs.crumbs[crumbs.crumbs.length - 1];
    return {
      form,
      actionVal,
      modeTitle,
      forumName: forumCrumb ? forumCrumb.text : "",
      backHref: forumCrumb ? forumCrumb.href : "index.php",
      postRuleEl: qs("#postrule", form || doc),
      previewForm: qs('form[name="preview"]', doc)
    };
  }
  function extractUserSpaceData(doc = document, userCtx = {}) {
    const profileName = (qs("#u-top h1.u-h1, h1.u-h1", doc)?.textContent || "").replace(/\s+/g, " ").trim() || userCtx.username || "个人中心";
    const avatarSrc = qs("#u-portrait img.pic, #u-portrait img", doc)?.getAttribute("src") || userCtx.avatar || "images/face/none.gif";
    const honorEl = qs("#honor", doc);
    const setHonorEl = qs("#sethonor", doc);
    const actions = [];
    const seen = /* @__PURE__ */ new Set();
    qsa("#u-sidebar a[href]", doc).forEach((a) => {
      const text = a.textContent.replace(/\s+/g, " ").trim();
      const href = a.getAttribute("href") || "#";
      if (!text || seen.has(href) || /u\.php$/i.test(href)) return;
      seen.add(href);
      actions.push({ text, href });
    });
    const statLines = htmlToLines(qs("#u-sidebar", doc)).filter((l) => /(UID|等级|级别|发帖|威望|SP币|HP|注册|最后登录)/i.test(l)).slice(0, 6);
    const tabs = qsa("#u-top-nav ul li a", doc).map((a) => {
      const li = a.closest("li");
      return {
        text: a.textContent.trim(),
        href: a.getAttribute("href") || "#",
        active: Boolean(li && (li.classList.contains("current") || li.id === "current"))
      };
    });
    return {
      profileName,
      avatarSrc,
      honorEl,
      setHonorEl,
      actions,
      statLines,
      tabs,
      uMain: qs("#u-contentmain", doc),
      uSide: qs("#u-contentside", doc),
      uProfileMain: qs("#u-profile, .u-content-66", doc),
      uProfileSide: qs("#u-profile-s, .u-content-33", doc),
      uContent: qs("#u-content", doc)
    };
  }
  function extractSettingsCenterData(doc = document, crumbsInfo = null, routeType = "profile") {
    const crumbs = crumbsInfo || extractBreadcrumbs(doc);
    const search = typeof location !== "undefined" ? location.search || "" : "";
    const menuItems = qsa("#set-menu a[href]", doc).map((a) => {
      const li = a.closest("li");
      const href = a.getAttribute("href") || "#";
      const active = Boolean(
        li && li.classList.contains("current") || a.classList.contains("current") || search && href.includes(search)
      );
      return { text: a.textContent.trim(), href, active };
    });
    const contentWrap = qs("#set-content-wrap", doc) || qs("#set-content", doc);
    const currentNav = qs("#set-menu li.current a", doc)?.textContent.trim() || "";
    const crumbTitle = crumbs.crumbs[crumbs.crumbs.length - 1]?.text || "";
    const writeHref = qs('#set-menu a[href*="write"], #set-menu a[href*="post"]', doc)?.getAttribute("href") || "message.php?action-write.html";
    const metaByRoute = {
      message: { title: "短消息中心", desc: "收发站内私信、系统通知与消息管理", icon: "mail", actionLabel: "发送短消息", actionHref: writeHref },
      userpay: { title: "积分与钱包管理", desc: "查看 SP币 / HP / 魄 余额、充值转账与积分日志", icon: "coins", actionLabel: "返回设置中心", actionHref: "profile.php" },
      profile: { title: currentNav || (crumbTitle && crumbTitle !== "设置首页" ? crumbTitle : "账号与设置中心"), desc: "管理个人资料、签名头像、论坛偏好、权限与积分转换", icon: "settings", actionLabel: "个人中心", actionHref: "u.php" }
    };
    return {
      ...metaByRoute[routeType] || metaByRoute.profile,
      menuItems,
      contentWrap
    };
  }
  function extractTasksData(doc = document) {
    const outerTable = qs("#main table", doc);
    const sideBoxes = outerTable ? qsa('td[width="20%"] .t', outerTable) : [];
    const introBox = sideBoxes.find((b) => /功能简介/.test(b.textContent || ""));
    const opsBox = sideBoxes.find((b) => /操作/.test(b.textContent || ""));
    const introLines = introBox ? htmlToLines(qs("tr:last-child, .f_one", introBox) || introBox).filter((l) => !/功能简介/.test(l)) : [];
    const curHref = typeof location !== "undefined" ? location.href : "";
    const opsTabs = opsBox ? qsa("a[href]", opsBox).map((a) => {
      const href = a.getAttribute("href") || "#";
      const cleanHref = href.replace(/\.html\.html$/i, ".html");
      const isBold = Boolean(qs("b, strong", a) || a.closest("b, strong"));
      return {
        text: a.textContent.trim(),
        href: cleanHref,
        active: isBold || curHref && curHref.includes(cleanHref)
      };
    }) : [];
    const rightTd = outerTable ? qsa(":scope > tbody > tr > td, :scope > tr > td", outerTable).find((td) => td.getAttribute("width") !== "20%") : null;
    const taskBox = rightTd ? qs(".t", rightTd) : null;
    const taskRows = taskBox ? qsa("tr.f_one, tr.tr3", taskBox) : [];
    const tasks = [];
    for (let i = 0; i < taskRows.length; i++) {
      const row = taskRows[i];
      if (qs("td.li", row)) continue;
      const cells = qsa(":scope > td, :scope > th", row);
      if (cells.length < 3) continue;
      const iconSrc = qs("img", cells[0])?.getAttribute("src") || "";
      const infoCell = cells[1];
      const rewardCell = cells[2];
      const actionCell = cells[3] || cells[cells.length - 1];
      const rawInfo = infoCell.textContent.replace(/\s+/g, " ").trim();
      const title = qs("b, strong, a", infoCell)?.textContent.trim() || rawInfo.split(/\s+/)[0] || "";
      if (!title) continue;
      const popMatch = rawInfo.match(/人气\s*[:：]\s*(\d+)/);
      const validText = qs("font", infoCell)?.textContent.trim() || "";
      let descText = "";
      const nextRow = taskRows[i + 1];
      if (nextRow && !qs("td.li", nextRow)) {
        const nextCells = qsa(":scope > td, :scope > th", nextRow);
        if (nextCells.length <= 2) {
          descText = nextRow.textContent.replace(/\s+/g, " ").trim();
          i++;
        }
      }
      const rewardText = rewardCell ? rewardCell.textContent.replace(/\s+/g, " ").trim() : "";
      tasks.push({
        title,
        iconSrc,
        popularity: popMatch ? `人气 ${popMatch[1]}` : "",
        validity: validText,
        descText,
        rewardText,
        actionCell,
        filterText: `${title} ${descText} ${rewardText}`.toLowerCase()
      });
    }
    return {
      introLines,
      opsTabs,
      tasks,
      emptyText: !tasks.length && rightTd ? rightTd.textContent.replace(/\s+/g, " ").trim() : ""
    };
  }
  function extractSearchResultsData(doc = document, crumbsInfo = null, ignoreSelector = "", filterAds = true) {
    const table = qs("#main .t table", doc) || qs("#main table", doc);
    const rows = [];
    if (table) {
      qsa("tr", table).forEach((tr) => {
        if (tr.classList.contains("tr2") || tr.classList.contains("h") || qs("th.h", tr) || filterAds && isAdElement(tr)) return;
        const cells = qsa(":scope > td, :scope > th", tr);
        if (cells.length < 5) return;
        const statusSrc = (qs("img", cells[0])?.getAttribute("src") || "").toLowerCase();
        const titleA = qs('a[href*="read.php"]', cells[1]) || qs("h3 a", cells[1]) || qs("a", cells[1]);
        if (!titleA) return;
        const rawTitle = titleA.textContent.replace(/\s+/g, " ").trim();
        const parsed = parseSmartTitle(rawTitle);
        const forumA = qs("a", cells[2]);
        const forumName = forumA ? forumA.textContent.trim() : cells[2].textContent.trim();
        const forumHref = forumA ? forumA.getAttribute("href") || "#" : "";
        const authorA = qs("a", cells[3]);
        const authorName = authorA ? authorA.textContent.trim() : cells[3].textContent.replace(/\s+/g, " ").trim();
        const replies = parseInt(cells[4]?.textContent.trim() || "0", 10) || 0;
        const views = cells[5] ? parseInt(cells[5].textContent.trim(), 10) || 0 : 0;
        const lastInfo = cells[6] ? cells[6].textContent.replace(/\s+/g, " ").replace(/\s*by\s*[:：]\s*/i, " · by ").trim() : "";
        let statusTone = "normal";
        let statusIcon = "forum";
        if (/lock/.test(statusSrc)) {
          statusTone = "lock";
          statusIcon = "lock";
        } else if (/top|head/.test(statusSrc)) {
          statusTone = "pin";
          statusIcon = "push_pin";
        } else if (/digest/.test(statusSrc)) {
          statusTone = "digest";
          statusIcon = "star";
        } else if (/hot/.test(statusSrc) || replies >= 20) {
          statusTone = "hot";
          statusIcon = "bolt";
        }
        rows.push({
          href: titleA.getAttribute("href") || "#",
          rawTitle,
          parsed,
          forumName,
          forumHref,
          authorName,
          replies,
          views,
          lastInfo,
          statusTone,
          statusIcon,
          filterText: `${rawTitle} ${forumName} ${authorName}`.toLowerCase()
        });
      });
    }
    const crumbs = crumbsInfo || extractBreadcrumbs(doc);
    return {
      title: crumbs.crumbs[crumbs.crumbs.length - 1]?.text || "搜索结果",
      rows,
      pagination: extractPagination(doc, ignoreSelector)
    };
  }
  function extractAuthData(doc = document) {
    const form = qs('form[name="login"]', doc) || qs('form[name="register"]', doc) || qs("#main > form", doc);
    const isRegister = Boolean(form && form.getAttribute("name") === "register");
    return { form, isRegister };
  }
  function extractRedirectData(doc = document) {
    const refreshMeta = qs('meta[http-equiv="refresh"]', doc)?.getAttribute("content") || "";
    const metaUrlMatch = refreshMeta.match(/url\s*=\s*([^;\s'"]+)/i);
    const links = qsa("a[href]", doc);
    const targetLink = links.find((a) => /跳转|点击这里|返回/.test(a.textContent || "")) || links.find((a) => /(?:read|thread|u|message|profile|userpay|plugin)\.php/i.test(a.getAttribute("href") || "")) || links.find((a) => {
      const h = a.getAttribute("href") || "";
      return h && !/^index\.php$/i.test(h) && !/^javascript:/i.test(h);
    });
    const targetHref = metaUrlMatch && metaUrlMatch[1] || targetLink?.getAttribute("href") || "index.php";
    const rawBox = qs("center div", doc) || qs("center", doc) || doc.body;
    const lines = htmlToLines(rawBox).filter((l) => l && !/提示信息/.test(l) && !/如果您的浏览器/.test(l));
    return {
      targetHref,
      statusTitle: lines[0] || "操作已完成",
      statusSub: lines.slice(1).join(" · ") || "正在为您跳转到目标页面..."
    };
  }

  // src/themes/md3e/overlays.js
  var snackTimer = null;
  function showSnackbar(msg) {
    let bar = qs("#sp-md3e-snackbar");
    if (!bar) {
      bar = el("div", { id: "sp-md3e-snackbar", className: "m3-snackbar", role: "status" });
      document.body.appendChild(bar);
    }
    bar.textContent = msg;
    bar.classList.add("is-open");
    clearTimeout(snackTimer);
    snackTimer = setTimeout(() => bar.classList.remove("is-open"), 2600);
  }
  function syncModalScrollLock() {
    const hasOpen = Boolean(
      qs("#sp-md3e-drawer.is-open") || qs("#sp-md3e-settings.is-open") || qs("#sp-md3e-read-sheet.is-open") || qs("#sp-md3e-floor-sheet.is-open") || qs("#sp-md3e-qreply.is-open") || qs("#sp-md3e-lightbox.is-open")
    );
    document.documentElement.classList.toggle("sp-md3e-modal-open", hasOpen);
  }
  var activePopovers = /* @__PURE__ */ new Set();
  function closeAllPopovers() {
    activePopovers.forEach((p) => p.classList.remove("is-open"));
  }
  function openPopoverNear(pop, anchor) {
    closeAllPopovers();
    activePopovers.add(pop);
    pop.classList.add("is-open");
    const r = anchor.getBoundingClientRect();
    const pw = pop.offsetWidth || 240;
    const ph = pop.offsetHeight || 180;
    const preferredLeft = r.left + pw > window.innerWidth - 12 ? r.right - pw : r.left;
    const left = Math.min(window.innerWidth - pw - 12, Math.max(12, preferredLeft));
    const bottomReserve = 78;
    const maxTop = Math.max(12, window.innerHeight - ph - bottomReserve);
    const top = r.bottom + ph + 10 > window.innerHeight - bottomReserve + 12 ? Math.max(12, Math.min(maxTop, r.top - ph - 8)) : Math.min(maxTop, r.bottom + 8);
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  }
  var Lightbox = {
    images: [],
    idx: 0,
    root: null,
    imgEl: null,
    counterEl: null,
    openLink: null,
    ensure() {
      if (this.root) return;
      this.imgEl = el("img", { referrerpolicy: "no-referrer", alt: "Preview" });
      this.imgEl.addEventListener("click", () => this.imgEl.classList.toggle("is-zoomed"));
      this.counterEl = el("span", { style: "font-size:13px;font-weight:700;font-family:var(--md-font-mono);min-width:48px;text-align:center;" });
      this.openLink = el("a", { className: "m3-icon-btn", target: "_blank", rel: "noopener", title: "新标签打开原图", "aria-label": "新标签打开原图", style: "color:#fff;", html: icon("open_new") });
      this.root = el("div", { className: "m3-lightbox", id: "sp-md3e-lightbox" }, [
        this.imgEl,
        el("div", { className: "m3-lightbox-bar" }, [
          el("button", { type: "button", className: "m3-icon-btn", "aria-label": "上一张", style: "color:#fff;", html: icon("chevron_left"), onClick: () => this.step(-1) }),
          this.counterEl,
          el("button", { type: "button", className: "m3-icon-btn", "aria-label": "下一张", style: "color:#fff;", html: icon("chevron_right"), onClick: () => this.step(1) }),
          this.openLink,
          el("button", { type: "button", className: "m3-icon-btn", "aria-label": "关闭预览", style: "color:#fff;", html: icon("close"), onClick: () => this.close() })
        ])
      ]);
      let touchStartX = 0;
      let touchStartY = 0;
      this.root.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1 || this.imgEl.classList.contains("is-zoomed")) {
          touchStartX = 0;
          return;
        }
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      this.root.addEventListener("touchend", (e) => {
        if (!touchStartX || e.changedTouches.length !== 1 || this.images.length < 2) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        touchStartX = 0;
        if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          this.step(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
      this.root.addEventListener("click", (e) => {
        if (e.target === this.root) this.close();
      });
      document.body.appendChild(this.root);
    },
    open(list, index = 0) {
      if (!list?.length) return;
      this.ensure();
      this.images = list;
      this.idx = Math.max(0, Math.min(index, list.length - 1));
      this.sync();
      this.root.classList.add("is-open");
      syncModalScrollLock();
    },
    step(d) {
      if (!this.images.length) return;
      this.idx = (this.idx + d + this.images.length) % this.images.length;
      this.sync();
    },
    sync() {
      const src = this.images[this.idx];
      this.imgEl.classList.remove("is-zoomed");
      this.imgEl.src = src;
      this.openLink.href = src;
      this.counterEl.textContent = `${this.idx + 1} / ${this.images.length}`;
    },
    close() {
      this.root?.classList.remove("is-open");
      syncModalScrollLock();
    },
    isOpen() {
      return Boolean(this.root?.classList.contains("is-open"));
    }
  };
  function renderPagination(pag, extraClass = "") {
    if (!pag) return null;
    const nav = el("nav", { className: `m3-pagination${extraClass ? ` ${extraClass}` : ""}`, "aria-label": "分页导航" });
    const pushPage = (label, href, isCurrent = false, cls = "is-num") => {
      if (isCurrent) {
        nav.appendChild(el("span", { className: `m3-page-btn is-current ${cls}`, text: label }));
      } else if (href) {
        nav.appendChild(el("a", { className: `m3-page-btn ${cls}`, href, text: label }));
      }
    };
    if (pag.prevHref) pushPage("上一页", pag.prevHref, false, "is-prev");
    else if (extraClass) nav.appendChild(el("span", { className: "m3-page-btn is-prev is-disabled", text: "上一页" }));
    if (pag.currentPage > 3 && pag.buildPageUrl(1)) pushPage("首页", pag.buildPageUrl(1), false, "is-edge");
    if (pag.summary) nav.appendChild(el("span", { className: "m3-page-summary-inline", text: `第 ${pag.summary} 页` }));
    pag.items.forEach((it) => {
      if (/^[«»<>]+$/.test(it.label)) return;
      pushPage(it.label, it.href, it.current, "is-num");
    });
    if (pag.totalPages > 0 && pag.currentPage < pag.totalPages - 2 && pag.buildPageUrl(pag.totalPages)) {
      pushPage("末页", pag.buildPageUrl(pag.totalPages), false, "is-edge");
    }
    if (pag.nextHref) pushPage("下一页", pag.nextHref, false, "is-next");
    else if (extraClass) nav.appendChild(el("span", { className: "m3-page-btn is-next is-disabled", text: "下一页" }));
    if (pag.goTemplate || pag.summary) {
      const jumpWrap = el("div", { className: "m3-page-jump" });
      if (pag.summary) jumpWrap.appendChild(el("span", { text: `第 ${pag.summary} 页` }));
      if (pag.goTemplate) {
        const inp = el("input", { type: "number", min: "1", max: String(pag.totalPages || 9999), placeholder: "页码", "aria-label": "跳转页码" });
        const go = () => {
          const n = parseInt(inp.value, 10);
          if (!n || n < 1 || pag.totalPages && n > pag.totalPages) {
            showSnackbar(`请输入 1–${pag.totalPages || 9999} 之间的页码`);
            return;
          }
          location.href = pag.buildPageUrl(n);
        };
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            go();
          }
        });
        jumpWrap.appendChild(inp);
        jumpWrap.appendChild(el("button", { type: "button", className: "m3-btn m3-btn-sm m3-btn-tonal", text: "跳转", onClick: go }));
      }
      nav.appendChild(jumpWrap);
    }
    return nav;
  }
  function createForumDrawer(forumTree, userCtx, onClose, quickActions = []) {
    const searchInp = el("input", {
      type: "search",
      "aria-label": "搜索版块",
      placeholder: "搜索主版块或子版块（如 茶馆、免空、GALGAME）...",
      style: "width:100%;height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--md-outline-variant);background:var(--md-surface-container-high);color:var(--md-on-surface);outline:none;font-size:13px;"
    });
    const body = el("div", { className: "m3-drawer-body" });
    const renderList = (kw = "") => {
      const frag = document.createDocumentFragment();
      const q = kw.trim().toLowerCase();
      if (userCtx.shortcuts?.length && !q) {
        frag.appendChild(el("div", {}, [
          el("div", { text: "常用 / 收藏版块", style: "font-size:12px;font-weight:700;color:var(--md-primary);margin-bottom:8px;" }),
          el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;" }, userCtx.shortcuts.map(
            (s) => el("a", { className: "m3-chip", href: s.href, text: s.name })
          ))
        ]));
      }
      if (!forumTree.length) {
        frag.appendChild(el("div", { className: "m3-card", text: "请先访问首页以缓存全站版块目录。" }));
        body.replaceChildren(frag);
        return;
      }
      let matched = 0;
      forumTree.forEach((cat) => {
        const catHit = q && cat.title.toLowerCase().includes(q);
        const entries = [];
        (cat.boards || []).forEach((b) => {
          const subs = b.subs || [];
          const bHit = !q || catHit || b.name.toLowerCase().includes(q);
          const sHits = q ? subs.filter((s) => bHit || s.name.toLowerCase().includes(q)) : subs;
          if (bHit || sHits.length) entries.push({ board: b, subs: sHits });
        });
        if (!entries.length) return;
        matched += entries.length;
        const section = el("div", { style: "display:flex;flex-direction:column;gap:8px;" }, [
          el("a", { href: cat.href, text: cat.title, style: "font-size:12.5px;font-weight:800;color:var(--md-on-surface-variant);" })
        ]);
        entries.forEach(({ board, subs }) => {
          section.appendChild(el("a", { className: "m3-chip", href: board.href, text: board.name, style: "align-self:flex-start;font-weight:700;" }));
          if (subs.length) {
            const wrap = el("div", { className: "m3-drawer-subwrap" });
            const limit = q ? subs.length : 8;
            subs.forEach((s, idx) => {
              wrap.appendChild(el("a", { className: "m3-drawer-subchip", href: s.href, text: s.name, style: idx >= limit ? "display:none;" : "" }));
            });
            if (!q && subs.length > limit) {
              const moreBtn = el("button", {
                type: "button",
                className: "m3-drawer-subchip",
                text: `+${subs.length - limit} 展开`,
                onClick: () => {
                  qsa("a", wrap).forEach((a) => {
                    a.style.display = "";
                  });
                  moreBtn.remove();
                }
              });
              wrap.appendChild(moreBtn);
            }
            section.appendChild(wrap);
          }
        });
        frag.appendChild(section);
      });
      if (!matched) frag.appendChild(el("div", { className: "m3-card", text: "未匹配到相关版块。" }));
      body.replaceChildren(frag);
    };
    searchInp.addEventListener("input", () => renderList(searchInp.value));
    renderList();
    const quickBar = quickActions.length ? el("div", { className: "m3-drawer-quick" }, quickActions.map((act) => act.href ? el("a", { className: "m3-chip", href: act.href, html: `${icon(act.ic)}<span>${escapeHtml(act.label)}</span>` }) : el("button", { type: "button", className: "m3-chip", html: `${icon(act.ic)}<span>${escapeHtml(act.label)}</span>`, onClick: act.onClick }))) : null;
    const drawer = el("aside", { className: "m3-drawer", id: "sp-md3e-drawer", role: "dialog", "aria-label": "全站版块目录" }, [
      el("div", { className: "m3-drawer-head" }, [
        el("strong", { text: "全部版块目录", style: "font-family:var(--md-font-brand);font-size:16px;" }),
        el("button", { type: "button", className: "m3-icon-btn", "aria-label": "关闭目录", html: icon("close"), onClick: onClose })
      ]),
      quickBar,
      el("div", { style: "padding:12px 18px 4px;" }, [searchInp]),
      body
    ]);
    return { drawer };
  }
  function createSettingsDialog(onClose) {
    const segUpdaters = [];
    const seg = (key, opts) => {
      const wrap = el("div", { className: "m3-segmented" });
      const btns = opts.map(({ val, label }) => {
        const btn = el("button", {
          type: "button",
          className: `m3-seg-btn ${store.get(key) === val ? "is-active" : ""}`,
          dataset: { segVal: val },
          text: label,
          onClick: () => store.set(key, val)
        });
        wrap.appendChild(btn);
        return btn;
      });
      segUpdaters.push((s) => {
        const cur = s[key];
        btns.forEach((b) => b.classList.toggle("is-active", b.dataset.segVal === cur));
      });
      return wrap;
    };
    const swatchRow = el("div", { className: "m3-swatch-row" });
    const swatchBtns = MD3E_PALETTES.map((p) => {
      const btn = el("button", {
        type: "button",
        className: `m3-swatch${p.isLightSwatch ? " is-light-swatch" : ""}${store.get("palette") === p.id ? " is-active" : ""}`,
        title: p.name,
        "aria-label": p.name,
        dataset: { paletteId: p.id },
        style: `background:${p.swatch};`,
        html: store.get("palette") === p.id ? icon("check") : "",
        onClick: () => {
          store.set("palette", p.id);
          showSnackbar(`已切换至「${p.name}」动态色板`);
        }
      });
      swatchRow.appendChild(btn);
      return btn;
    });
    const toggleBtn = (key, onLabel = "已开启", offLabel = "已关闭") => {
      const btn = el("button", {
        type: "button",
        className: `m3-btn m3-btn-sm ${store.get(key) ? "m3-btn-tonal" : "m3-btn-outlined"}`,
        text: store.get(key) ? onLabel : offLabel,
        onClick: () => store.set(key, !store.get(key))
      });
      segUpdaters.push((s) => {
        const next = Boolean(s[key]);
        btn.className = `m3-btn m3-btn-sm ${next ? "m3-btn-tonal" : "m3-btn-outlined"}`;
        btn.textContent = next ? onLabel : offLabel;
      });
      return btn;
    };
    const dialog = el("section", { className: "m3-dialog", id: "sp-md3e-settings", role: "dialog", "aria-label": "MD3E 外观设置" }, [
      el("div", { style: "display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;" }, [
        el("h2", { text: "MD3E 外观与偏好设置", style: "margin:0;font-family:var(--md-font-brand);font-size:18px;" }),
        el("button", { type: "button", className: "m3-icon-btn", "aria-label": "关闭设置", html: icon("close"), onClick: onClose })
      ]),
      el("div", { className: "m3-setting-row" }, [
        el("span", { text: "外观模式", style: "font-weight:600;" }),
        seg("colorMode", [{ val: "auto", label: "跟随系统" }, { val: "light", label: "浅色" }, { val: "dark", label: "深色" }])
      ]),
      el("div", { className: "m3-setting-row" }, [
        el("span", { text: "Expressive 动态色板", style: "font-weight:600;" }),
        swatchRow
      ]),
      el("div", { className: "m3-setting-row" }, [
        el("span", { text: "信息密度", style: "font-weight:600;" }),
        seg("density", [{ val: "comfortable", label: "舒适" }, { val: "compact", label: "紧凑" }])
      ]),
      el("div", { className: "m3-setting-row" }, [
        el("span", { text: "全局字号", style: "font-weight:600;" }),
        (() => {
          const wrap = el("div", { className: "m3-segmented", dataset: { spFontSeg: "1" } });
          MD3E_FONT_SIZES.forEach(({ val, label }) => {
            wrap.appendChild(el("button", {
              type: "button",
              className: `m3-seg-btn ${store.get("fontSize") === val ? "is-active" : ""}`,
              dataset: { fontVal: val },
              text: label,
              onClick: () => store.set("fontSize", val)
            }));
          });
          return wrap;
        })()
      ]),
      el("div", { className: "m3-setting-row" }, [
        el("span", { text: "默认折叠置顶/公告帖", style: "font-weight:600;" }),
        toggleBtn("collapsePinnedByDefault")
      ]),
      el("div", { className: "m3-setting-row" }, [
        el("span", { text: "过滤广告推广帖", style: "font-weight:600;" }),
        toggleBtn("cleanAds")
      ])
    ]);
    dialog.__syncPrefs = (s) => {
      segUpdaters.forEach((fn) => fn(s));
      swatchBtns.forEach((btn) => {
        const active = btn.dataset.paletteId === s.palette;
        if (btn.classList.contains("is-active") !== active) {
          btn.classList.toggle("is-active", active);
          btn.innerHTML = active ? icon("check") : "";
        }
      });
    };
    return dialog;
  }

  // src/shared/ajax.js
  function getVerifyHash(doc = document) {
    const inp = qs('input[name="verify"]', doc);
    if (inp?.value) return inp.value.trim();
    const a = qs('a[href*="verify-"], a[href*="verify="]', doc);
    const href = a?.getAttribute("href") || "";
    const m = href.match(/verify[-=]([a-z0-9]+)/i);
    if (m) return m[1];
    const html = doc?.documentElement?.innerHTML || "";
    const hm = html.match(/verifyhash\s*=\s*['"]([a-z0-9]+)['"]/i);
    return hm ? hm[1] : "";
  }
  function parseAjaxText(raw) {
    if (!raw) return "";
    const cdata = raw.match(/<!\[CDATA\[([\s\S]*?)\]\]>/i);
    const body = cdata ? cdata[1] : raw;
    return body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
  function toSameOriginUrl(relOrAbs) {
    if (!relOrAbs) return "";
    try {
      const hasHttpLoc = typeof location !== "undefined" && /^https?:$/i.test(location.protocol);
      const base = hasHttpLoc ? `${location.origin}${location.pathname.replace(/[^/]*$/, "")}` : "https://south-plus.net/";
      const u = new URL(relOrAbs, base);
      if (hasHttpLoc && u.origin !== location.origin) {
        return `${location.origin}${u.pathname}${u.search}${u.hash}`;
      }
      return u.href;
    } catch (_) {
      return relOrAbs;
    }
  }
  async function favorThread(tid, { onNotify, onDone } = {}) {
    if (!tid) return false;
    const verify = getVerifyHash();
    const url = toSameOriginUrl(`pw_ajax.php?action=favor&tid=${encodeURIComponent(tid)}${verify ? `&verify=${encodeURIComponent(verify)}` : ""}&nowtime=${Date.now()}`);
    try {
      const res = await fetch(url, { credentials: "include" });
      const txt = parseAjaxText(await res.text());
      if (/已收藏|已经收藏|已在收藏|已经在收藏|重复/.test(txt)) {
        onDone?.(true);
        onNotify?.(txt || "该主题已在收藏夹中");
        return true;
      }
      if (!res.ok || /失败|错误|请先登录|未登录|登录后|没有权限|无权限|非法|不存在/.test(txt)) {
        onNotify?.(txt || "收藏请求未生效，请先登录");
        return false;
      }
      if (/成功|已加入/.test(txt)) {
        onDone?.(true);
        onNotify?.(txt || "已加入个人收藏");
        return true;
      }
      onNotify?.(txt || "收藏请求未生效，请先登录");
      return false;
    } catch (_) {
      onNotify?.("网络异常，收藏失败");
      return false;
    }
  }
  async function toggleForumShortcut(fid, origAnchor, { onNotify, onDone } = {}) {
    if (origAnchor && typeof origAnchor.onclick === "function") {
      try {
        origAnchor.click();
        onDone?.(true);
        onNotify?.("已触发版块收藏切换");
        return true;
      } catch (_) {
      }
    }
    if (!fid) return false;
    const verify = getVerifyHash();
    const url = toSameOriginUrl(`pw_ajax.php?action=shortcut&fid=${encodeURIComponent(fid)}${verify ? `&verify=${encodeURIComponent(verify)}` : ""}&nowtime=${Date.now()}`);
    try {
      const res = await fetch(url, { credentials: "include" });
      const txt = parseAjaxText(await res.text());
      if (!res.ok || /失败|错误|请先登录|未登录|登录后|没有权限|无权限|非法|不存在/.test(txt)) {
        onNotify?.(txt || "版块收藏操作失败");
        return false;
      }
      onDone?.(true);
      onNotify?.(txt || "已更新常用版块");
      return true;
    } catch (_) {
      onNotify?.("版块收藏操作失败");
      return false;
    }
  }
  function cleanFeedTitle(txt) {
    return String(txt || "").replace(/^[\s●•·]+/, "").trim();
  }
  function parseDocumentWriteFeed(scriptText) {
    const items = [];
    const seen = /* @__PURE__ */ new Set();
    const normalized = String(scriptText || "").replace(/\\(["'])/g, "$1");
    for (const m of normalized.matchAll(/<a\s+[^>]*href=(?:['"]([^'"]+)['"]|([^\s>]+))[^>]*>([\s\S]*?)<\/a>/gi)) {
      const href = m[1] || m[2] || "";
      const stripped = (m[3] || "").replace(/<[^>]+>/g, "");
      const title = cleanFeedTitle(decodeHtmlEntities(stripped));
      if (!title || !href) continue;
      const key = parseTidFromHref(href) || href;
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({ title, href, meta: "" });
    }
    return items;
  }
  var FEEDS_CACHE_KEY = "sp_shared_feeds_v2";
  function writeFeedsSessionCache(mapObj) {
    try {
      sessionStorage.setItem(FEEDS_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: mapObj }));
    } catch (_) {
    }
  }
  async function loadExpandedFeedItems(feedState, maxCount = 16, filterAds = true) {
    const merged = [];
    const byKey = /* @__PURE__ */ new Map();
    const upsert = (item) => {
      if (!item?.title) return;
      const key = parseTidFromHref(item.href) || item.href;
      const existing = byKey.get(key);
      if (!existing) {
        const entry = { title: item.title, href: item.href, meta: item.meta || "" };
        byKey.set(key, entry);
        merged.push(entry);
      } else if (/\.\.$/.test(existing.title) && item.title.length > existing.title.length && !/\.\.$/.test(item.title)) {
        existing.title = item.title;
      }
    };
    try {
      if (feedState.scriptSrc) {
        const expandedSrc = toSameOriginUrl(
          feedState.scriptSrc.replace(/num=\d+/i, `num=${maxCount}`).replace(/length=\d+/i, "length=96")
        );
        const res = await fetch(expandedSrc, { credentials: "include" });
        if (res.ok) {
          parseDocumentWriteFeed(await res.text()).forEach(upsert);
        }
      }
    } catch (_) {
    }
    (feedState.initialItems || []).forEach(upsert);
    if (merged.length < 8 && feedState.boardHref) {
      try {
        const res = await fetch(toSameOriginUrl(feedState.boardHref), { credentials: "include" });
        if (res.ok) {
          const doc = new DOMParser().parseFromString(await res.text(), "text/html");
          const rows = qsa("#ajaxtable tr", doc);
          let inNormal = !rows.some((r) => r.classList.contains("tr2") && /普通主题/.test(r.textContent));
          for (const tr of rows) {
            if (tr.classList.contains("tr2")) {
              if (/普通主题/.test(tr.textContent)) inNormal = true;
              continue;
            }
            if (!tr.classList.contains("tr3") || !inNormal || filterAds && isAdElement(tr)) continue;
            const cells = qsa(":scope > td, :scope > th", tr);
            if (cells.length < 4) continue;
            const titleA = qs("h3 a", cells[1]) || qs("a", cells[1]);
            if (!titleA) continue;
            const author = qs("a", cells[2])?.textContent.trim() || "";
            const stat = cells[3]?.textContent.replace(/\s+/g, " ").trim() || "";
            upsert({
              title: cleanFeedTitle(titleA.textContent),
              href: titleA.getAttribute("href") || "#",
              meta: [author, stat].filter(Boolean).join(" · ")
            });
            if (merged.length >= maxCount) break;
          }
        }
      } catch (_) {
      }
    }
    return merged.slice(0, maxCount);
  }
  var FEEDS_CACHE_TTL = 5 * 60 * 1e3;
  var FEEDS_REVALIDATE_MS = 30 * 1e3;
  function createFeedsController(feeds, onChange, filterAds = true) {
    let cachedTs = 0;
    let cached = {};
    try {
      const raw = sessionStorage.getItem(FEEDS_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Date.now() - parsed.ts < FEEDS_CACHE_TTL && parsed.data) {
          cachedTs = parsed.ts;
          cached = parsed.data;
        }
      }
    } catch (_) {
    }
    const itemsById = /* @__PURE__ */ new Map();
    const sigById = /* @__PURE__ */ new Map();
    const readyIds = /* @__PURE__ */ new Set();
    const calcSig = (list) => list.map((it) => `${it.href}|${it.title}`).join("\n");
    feeds.forEach((f) => {
      const init = Array.isArray(cached[f.id]) && cached[f.id].length >= 6 ? cached[f.id] : f.initialItems || [];
      itemsById.set(f.id, init);
      sigById.set(f.id, calcSig(init));
      if (init === cached[f.id]) readyIds.add(f.id);
    });
    const prefetchTargets = (targets) => {
      if (!targets.length) return;
      Promise.all(targets.map(async (f) => {
        const full = await loadExpandedFeedItems(f, 16, filterAds);
        if (!full.length) return;
        const nextSig = calcSig(full);
        const changed = nextSig !== sigById.get(f.id);
        itemsById.set(f.id, full);
        sigById.set(f.id, nextSig);
        readyIds.add(f.id);
        if (changed) onChange?.(f.id);
      })).then(() => {
        const snap = {};
        itemsById.forEach((val, key) => {
          if (readyIds.has(key)) snap[key] = val;
        });
        if (Object.keys(snap).length) writeFeedsSessionCache(snap);
      }).catch(() => {
      });
    };
    const coldTargets = feeds.filter((f) => !readyIds.has(f.id) && f.scriptSrc);
    if (coldTargets.length) {
      prefetchTargets(coldTargets);
    } else if (Date.now() - cachedTs > FEEDS_REVALIDATE_MS) {
      prefetchTargets(feeds.filter((f) => f.scriptSrc));
    }
    return {
      getItems(feedId, overviewLimit = 5) {
        const list = itemsById.get(feedId) || [];
        return overviewLimit > 0 ? list.slice(0, overviewLimit) : list;
      }
    };
  }

  // src/themes/md3e/pages.js
  var SHELL_SEL = "#sp-md3e-shell";
  var NON_BLANK_TAGS = /* @__PURE__ */ new Set([
    "IMG",
    "A",
    "IFRAME",
    "VIDEO",
    "AUDIO",
    "INPUT",
    "BUTTON",
    "SELECT",
    "TEXTAREA",
    "TABLE",
    "PRE",
    "BLOCKQUOTE",
    "HR",
    "SVG",
    "CANVAS",
    "OBJECT",
    "EMBED"
  ]);
  function trimTrailingBlankNodes(node) {
    if (!node || !node.lastChild) return;
    const hasMeaningfulContent = (elNode) => Boolean(
      elNode.querySelector?.("img,a,iframe,video,audio,input,button,select,textarea,table,pre,blockquote,hr,svg,canvas,object,embed") || elNode.textContent.replace(/[\s\u00a0\u200b]+/g, "")
    );
    while (node.lastChild) {
      const ch = node.lastChild;
      if (ch.nodeType === 3) {
        if (!ch.textContent.replace(/[\s\u00a0\u200b]+/g, "")) {
          ch.remove();
          continue;
        }
        break;
      }
      if (ch.nodeType !== 1) {
        ch.remove();
        continue;
      }
      if (ch.tagName === "BR") {
        ch.remove();
        continue;
      }
      if (NON_BLANK_TAGS.has(ch.tagName)) break;
      if (!hasMeaningfulContent(ch)) {
        ch.remove();
        continue;
      }
      trimTrailingBlankNodes(ch);
      break;
    }
  }
  function renderTags(tags = []) {
    return tags.map((t) => el("span", { className: `m3-badge m3-badge-${t.tone}`, text: t.label }));
  }
  function renderBoardCard(b) {
    const subs = b.subs || b.nestedSubs || [];
    return el("article", {
      className: "m3-board-card",
      dataset: { filterText: `${b.name} ${subs.map((s) => s.name).join(" ")}`.toLowerCase() }
    }, [
      el("div", { className: "m3-board-head" }, [
        el("div", { style: "display:flex;align-items:flex-start;gap:12px;min-width:0;" }, [
          el("div", { className: `m3-board-icon ${b.hasNew ? "has-new" : ""}`, html: icon(b.isLocked ? "lock" : "forum") }),
          el("div", { style: "min-width:0;" }, [
            el("a", { className: "m3-board-title", href: b.href, text: b.name }),
            b.descHtml ? el("div", { className: "m3-board-desc", html: b.descHtml }) : null
          ])
        ]),
        b.todayCount ? el("span", { className: "m3-badge m3-badge-primary", text: `今日 +${b.todayCount}` }) : null
      ]),
      subs.length ? el("div", { className: "m3-subforum-wrap" }, subs.map((s) => el("a", { className: "m3-sub-chip", href: s.href, text: s.name }))) : null,
      b.statsText || b.lastTitle || b.authOnly ? el("div", { className: "m3-board-foot" }, [
        el("span", { text: b.statsText || (b.authOnly ? "认证论坛" : ""), style: "flex-shrink:0;" }),
        b.lastTitle ? el("div", { className: "m3-board-last", title: b.lastTitle }, [
          el("a", { href: b.lastHref, text: b.lastTitle }),
          b.lastMeta ? el("span", { text: ` · ${b.lastMeta}` }) : null
        ]) : null
      ]) : null
    ]);
  }
  function renderThreadItem(item) {
    return el("article", {
      className: "m3-thread-row",
      dataset: { filterText: item.filterText }
    }, [
      el("div", { className: `m3-thread-status is-${item.statusTone}`, html: icon(item.statusIcon) }),
      el("div", { className: "m3-thread-main" }, [
        el("div", { className: "m3-thread-title-line" }, [
          item.typeTag ? el("span", { className: "m3-badge m3-badge-secondary", text: item.typeTag }) : null,
          el("a", { className: "m3-thread-title", href: item.href, text: item.cleanTitle }),
          item.isNew ? el("span", { className: "m3-badge m3-badge-danger", text: "NEW" }) : null,
          item.hasImg ? el("span", { className: "m3-badge m3-badge-neutral", text: "图" }) : null,
          ...renderTags(item.tags.slice(0, 4)),
          ...item.pageLinks.slice(0, 4).map((p) => el("a", { className: "m3-tpage-chip", href: p.href, text: p.label }))
        ]),
        el("div", { className: "m3-thread-meta" }, [
          item.authorHref ? el("a", { href: item.authorHref, text: item.authorName }) : el("span", { text: item.authorName }),
          item.dateText ? el("span", { text: `· ${item.dateText}` }) : null,
          item.lastTime ? el("span", { text: `· 最新 ${item.lastTime}${item.lastAuthor ? ` (${item.lastAuthor})` : ""}` }) : null
        ])
      ]),
      el("div", { className: "m3-thread-stats" }, [
        el("span", { className: "m3-badge m3-badge-primary", text: `回复 ${item.replies}` }),
        item.views ? el("span", { className: "m3-badge m3-badge-neutral", text: `人气 ${item.views}` }) : null
      ])
    ]);
  }
  function renderIndexPage(mount, userCtx, preloadedData = null) {
    const data = preloadedData || extractIndexData();
    const statPills = [
      userCtx.statsToday && `今日 ${userCtx.statsToday}`,
      userCtx.statsYesterday && `昨日 ${userCtx.statsYesterday}`,
      userCtx.statsMax && `最高日 ${userCtx.statsMax}`,
      userCtx.statsTotal,
      userCtx.onlineText
    ].filter(Boolean);
    mount.appendChild(el("section", { className: "m3-hero" }, [
      el("div", {}, [
        el("h1", { className: "m3-hero-title", text: "南+ South Plus" }),
        el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;" }, statPills.map(
          (s) => el("span", { className: "m3-badge m3-badge-neutral", text: s })
        ))
      ]),
      el("div", { style: "display:flex;flex-wrap:wrap;gap:8px;" }, [
        el("a", { className: "m3-btn m3-btn-sm m3-btn-filled", href: "search2.php?orderway-postdate-asc-desc-newatc-1.html", html: `${icon("bolt")}<span>最新帖子</span>` }),
        el("a", { className: "m3-btn m3-btn-sm m3-btn-tonal", href: "job.php?action-sign.html", html: `${icon("check")}<span>标记已读</span>` }),
        el("a", { className: "m3-btn m3-btn-sm m3-btn-outlined", href: "plugin.php?H_name-tasks.html", html: `${icon("task")}<span>社区任务</span>` })
      ])
    ]));
    if (data.notices.length) {
      mount.appendChild(el("div", { className: "m3-notice-strip" }, [
        el("span", { html: icon("campaign") }),
        el("strong", { text: "站点公告" }),
        el("div", { className: "m3-notice-items" }, data.notices.map((n) => el("a", { href: n.href, text: n.text })))
      ]));
    }
    if (data.feeds.length) {
      const segBar = el("div", { className: "m3-segmented" });
      const feedGrid = el("div", { className: "m3-feeds-grid" });
      let activeTab = "all";
      const selectTab = (id) => {
        activeTab = id;
        qsa(".m3-seg-btn", segBar).forEach((b) => b.classList.toggle("is-active", b.dataset.tabId === id));
        renderFeeds();
      };
      const feedCtrl = createFeedsController(data.feeds, (updatedId) => renderFeeds(updatedId), store.get("cleanAds") !== false);
      const renderFeeds = (updatedId = "") => {
        if (updatedId && activeTab !== "all" && activeTab !== updatedId) return;
        const frag = document.createDocumentFragment();
        const visible = activeTab === "all" ? data.feeds : data.feeds.filter((f) => f.id === activeTab);
        visible.forEach((f) => {
          const items = feedCtrl.getItems(f.id, activeTab === "all" ? 5 : 16);
          frag.appendChild(el("div", { className: "m3-feed-col" }, [
            el("div", { className: "m3-feed-col-title" }, [
              el("span", { text: f.title }),
              activeTab !== "all" ? el("a", { href: f.boardHref, text: "进入版块 →", style: "font-size:12px;font-weight:600;" }) : null
            ]),
            ...items.map((it, idx) => el("a", { className: "m3-feed-link", href: it.href, target: "_blank", title: it.title }, [
              el("span", { className: "m3-feed-rank", text: String(idx + 1) }),
              el("span", { className: "m3-feed-link-text", text: it.title })
            ])),
            activeTab === "all" ? el("div", { className: "m3-feed-more" }, [
              el("button", { type: "button", className: "m3-feed-more-btn", text: "展开更多 ›", onClick: () => selectTab(f.id) })
            ]) : null
          ]));
        });
        feedGrid.replaceChildren(frag);
      };
      [{ id: "all", title: "全部看板" }, ...data.feeds].forEach((t) => {
        segBar.appendChild(el("button", {
          type: "button",
          className: `m3-seg-btn ${t.id === "all" ? "is-active" : ""}`,
          dataset: { tabId: t.id },
          text: t.title,
          onClick: () => selectTab(t.id)
        }));
      });
      renderFeeds();
      mount.appendChild(el("section", { className: "m3-card" }, [
        el("div", { className: "m3-feeds-head" }, [
          el("strong", { text: "实时动态聚合", style: "font-family:var(--md-font-brand);font-size:16px;font-weight:700;" }),
          segBar
        ]),
        feedGrid
      ]));
    }
    data.categories.forEach((cat) => {
      const acc = el("section", { className: "m3-accordion" }, [
        el("button", { type: "button", className: "m3-accordion-head", onClick: () => acc.classList.toggle("is-collapsed") }, [
          el("span", { text: `${cat.title} (${cat.boards.length})` }),
          el("span", { className: "m3-accordion-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "m3-accordion-body" }, [
          el("div", { className: "m3-cat-grid" }, cat.boards.map(renderBoardCard))
        ])
      ]);
      mount.appendChild(acc);
    });
    if (data.friendLinks.length) {
      mount.appendChild(el("section", { className: "m3-card" }, [
        el("div", { text: "友情链接", style: "font-weight:700;margin-bottom:8px;" }),
        el("div", { className: "m3-subforum-wrap" }, data.friendLinks.map(
          (f) => el("a", { className: "m3-chip", href: f.href, target: "_blank", rel: "noopener", text: f.name })
        ))
      ]));
    }
  }
  function renderForumHeader(mount, crumbsInfo, isWall) {
    const hdr = extractForumHeaderData(document, crumbsInfo, isWall);
    const actions = el("div", { className: "m3-forum-actions" });
    if (hdr.listHref && hdr.wallHref) {
      actions.appendChild(el("div", { className: "m3-segmented" }, [
        el("a", { className: `m3-seg-btn ${!isWall ? "is-active" : ""}`, href: hdr.listHref, html: `${icon("list")}<span>列表</span>` }),
        el("a", { className: `m3-seg-btn ${isWall ? "is-active" : ""}`, href: hdr.wallHref, html: `${icon("grid")}<span>图墙</span>` })
      ]));
    }
    if (hdr.shortcutOrigA || hdr.shortcutFid) {
      actions.appendChild(el("button", {
        type: "button",
        className: "m3-btn m3-btn-sm m3-btn-tonal",
        html: `${icon("star")}<span>收藏版块</span>`,
        onClick: () => toggleForumShortcut(hdr.shortcutFid, hdr.shortcutOrigA, { onNotify: showSnackbar })
      }));
    }
    if (hdr.rssHref) {
      actions.appendChild(el("a", { className: "m3-icon-btn is-tonal", href: hdr.rssHref, target: "_blank", title: "RSS", html: icon("rss") }));
    }
    if (hdr.postHref) {
      actions.appendChild(el("a", { className: "m3-btn m3-btn-sm m3-btn-filled", href: hdr.postHref, html: `${icon("edit")}<span>发布新帖</span>` }));
    }
    if (actions.childNodes.length) {
      mount.appendChild(el("section", { className: "m3-hero m3-forum-hero" }, [actions]));
    }
    if (hdr.subForums.length) {
      const acc = el("section", { className: "m3-accordion" }, [
        el("button", { type: "button", className: "m3-accordion-head", onClick: () => acc.classList.toggle("is-collapsed") }, [
          el("span", { style: "display:inline-flex;align-items:center;gap:8px;", html: `${icon("forum")}<span>子版块 (${hdr.subForums.length})</span>` }),
          el("span", { className: "m3-accordion-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "m3-accordion-body" }, [
          el("div", { className: "m3-cat-grid" }, hdr.subForums.map(renderBoardCard))
        ])
      ]);
      mount.appendChild(acc);
    }
    if (hdr.filterChips.length || hdr.sortForm) {
      const row = el("div", { className: "m3-toolbar-row m3-forum-toolbar" });
      row.appendChild(el("div", { className: "m3-chip-strip" }, hdr.filterChips.map(
        (c) => el("a", { className: `m3-chip ${c.active ? "is-selected" : ""}`, href: c.href, text: c.text })
      )));
      if (hdr.sortForm) {
        const sortBar = el("div", { className: "m3-sort-bar" });
        qsa("select", hdr.sortForm).forEach((origSel) => {
          const cloneSel = el("select", { className: "m3-select", name: origSel.name });
          qsa("option", origSel).forEach((opt) => {
            const o = el("option", { value: opt.value, text: opt.textContent });
            if (opt.selected) o.selected = true;
            cloneSel.appendChild(o);
          });
          cloneSel.addEventListener("change", () => {
            origSel.value = cloneSel.value;
            hdr.sortForm.submit();
          });
          sortBar.appendChild(cloneSel);
        });
        if (hdr.readlogBtn) {
          sortBar.appendChild(el("button", {
            type: "button",
            className: "m3-btn m3-btn-sm m3-btn-outlined",
            html: `${icon("history")}<span>浏览记录</span>`,
            onClick: () => hdr.readlogBtn.click()
          }));
        }
        row.appendChild(sortBar);
      }
      mount.appendChild(row);
    }
  }
  function renderThreadListPage(mount, crumbsInfo) {
    renderForumHeader(mount, crumbsInfo, false);
    const data = extractThreadListData(document, SHELL_SEL, store.get("cleanAds") !== false);
    const topPag = renderPagination(data.pagination, "m3-pag-top");
    if (topPag) mount.appendChild(topPag);
    if (data.pinned.length) {
      const forceExpand = data.normals.length === 0;
      const collapsed = !forceExpand && store.get("collapsePinnedByDefault");
      const acc = el("section", { className: `m3-accordion ${collapsed ? "is-collapsed" : ""}` }, [
        el("button", { type: "button", className: "m3-accordion-head", onClick: () => acc.classList.toggle("is-collapsed") }, [
          el("span", { style: "display:inline-flex;align-items:center;gap:8px;", html: `${icon("push_pin")}<span>置顶与版块公告 (${data.pinned.length})</span>` }),
          el("span", { className: "m3-accordion-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "m3-accordion-body" }, [
          el("div", { className: "m3-thread-list" }, data.pinned.map(renderThreadItem))
        ])
      ]);
      mount.appendChild(acc);
    }
    if (data.normals.length) {
      mount.appendChild(el("section", { className: "m3-thread-list" }, data.normals.map(renderThreadItem)));
    } else if (data.pinned.length > 0 && data.nextPageHref) {
      mount.appendChild(el("div", { className: "m3-card", style: "display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;" }, [
        el("span", { text: "当前第 1 页仅包含置顶与公告主题。" }),
        el("a", { className: "m3-btn m3-btn-sm m3-btn-filled", href: data.nextPageHref, text: "前往第 2 页查看普通主题 →" })
      ]));
    } else if (!data.pinned.length) {
      mount.appendChild(el("div", { className: "m3-card", text: "当前版块暂无可显示的主题帖。" }));
    }
    const botPag = renderPagination(data.pagination);
    if (botPag) mount.appendChild(botPag);
    return data.pagination;
  }
  function renderThreadWallPage(mount, crumbsInfo) {
    renderForumHeader(mount, crumbsInfo, true);
    const data = extractThreadWallData(document, SHELL_SEL, store.get("cleanAds") !== false);
    if (data.pinned.length) {
      const acc = el("section", { className: `m3-accordion ${store.get("collapsePinnedByDefault") ? "is-collapsed" : ""}` }, [
        el("button", { type: "button", className: "m3-accordion-head", onClick: () => acc.classList.toggle("is-collapsed") }, [
          el("span", { style: "display:inline-flex;align-items:center;gap:8px;", html: `${icon("push_pin")}<span>置顶主题 (${data.pinned.length})</span>` }),
          el("span", { className: "m3-accordion-chev", html: icon("chevron_down") })
        ]),
        el("div", { className: "m3-accordion-body" }, [
          el("div", { className: "m3-thread-list" }, data.pinned.map(renderThreadItem))
        ])
      ]);
      mount.appendChild(acc);
    }
    const grid = el("section", { className: `m3-wall-grid ${store.get("wallAspect") === "contain" ? "is-contain" : ""}` });
    const aspectSeg = el("div", { className: "m3-segmented" });
    [{ val: "cover", label: "裁剪填充" }, { val: "contain", label: "完整比例" }].forEach(({ val, label }) => {
      const btn = el("button", {
        type: "button",
        className: `m3-seg-btn ${store.get("wallAspect") === val ? "is-active" : ""}`,
        text: label,
        onClick: () => {
          store.set("wallAspect", val);
          grid.classList.toggle("is-contain", val === "contain");
          qsa(".m3-seg-btn", aspectSeg).forEach((b) => b.classList.toggle("is-active", b === btn));
        }
      });
      aspectSeg.appendChild(btn);
    });
    mount.appendChild(el("div", { className: "m3-toolbar-row" }, [
      el("strong", { text: `资源图墙 (${data.cards.length})`, style: "font-size:13.5px;color:var(--md-on-surface-variant);" }),
      aspectSeg
    ]));
    const topPag = renderPagination(data.pagination, "m3-pag-top");
    if (topPag) mount.appendChild(topPag);
    data.cards.forEach((c) => {
      grid.appendChild(el("article", { className: "m3-wall-card", dataset: { filterText: c.filterText } }, [
        el("div", { className: "m3-wall-media" }, [
          c.isNoImg ? el("div", { style: "height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:var(--md-on-surface-variant);", html: `${icon("image", "m3-icon m3-icon-lg")}<span style="font-size:12px;">暂无封面</span>` }) : el("a", { href: c.href, target: "_blank" }, [el("img", { src: c.imgSrc, loading: "lazy", referrerpolicy: "no-referrer", alt: c.parsed.clean })]),
          el("div", { className: "m3-wall-overlay" }, [
            !c.isNoImg ? el("button", { type: "button", className: "m3-wall-float-btn", title: "放大预览", "aria-label": "放大预览", html: icon("zoom_in"), onClick: (e) => {
              e.preventDefault();
              Lightbox.open(data.wallImages, c.imgIndex);
            } }) : null,
            c.tid ? el("button", { type: "button", className: "m3-wall-float-btn", title: "收藏主题", "aria-label": "收藏主题", html: icon("bookmark"), onClick: (e) => {
              e.preventDefault();
              favorThread(c.tid, { onNotify: showSnackbar });
            } }) : null
          ])
        ]),
        el("div", { className: "m3-wall-body" }, [
          c.parsed.tags.length ? el("div", { className: "m3-wall-tags" }, renderTags(c.parsed.tags.slice(0, 4))) : null,
          el("a", { className: "m3-wall-title", href: c.href, target: "_blank", title: c.parsed.raw, text: c.parsed.clean }),
          el("div", { className: "m3-wall-foot" }, [
            c.authorName ? el("a", { href: c.authorHref, target: "_blank", text: c.authorName }) : el("span"),
            el("span", { text: `${c.statsStr ? `${c.statsStr} · ` : ""}${c.dateStr}` })
          ])
        ])
      ]));
    });
    mount.appendChild(grid);
    const botPag = renderPagination(data.pagination);
    if (botPag) mount.appendChild(botPag);
    return data.pagination;
  }
  function renderReadPage(mount, opts = {}) {
    const data = extractReadData(document, SHELL_SEL);
    const { openSheet = () => {
    }, closeModals = () => {
    }, openSettings = () => {
    }, openDrawer = () => {
    } } = opts;
    const makeFontSeg = () => {
      const seg = el("div", { className: "m3-segmented", dataset: { spFontSeg: "1" } });
      MD3E_FONT_SIZES.forEach(({ val, label }) => {
        seg.appendChild(el("button", {
          type: "button",
          className: `m3-seg-btn ${store.get("fontSize") === val ? "is-active" : ""}`,
          dataset: { fontVal: val },
          text: label,
          onClick: () => store.set("fontSize", val)
        }));
      });
      return seg;
    };
    const fontSeg = makeFontSeg();
    const copyFallback = () => {
      let ok = false;
      try {
        const tmp = document.createElement("textarea");
        tmp.value = location.href;
        tmp.setAttribute("readonly", "");
        tmp.style.cssText = "position:fixed;top:-9999px;left:-9999px;opacity:0;";
        document.body.appendChild(tmp);
        tmp.select();
        ok = document.execCommand("copy");
        tmp.remove();
      } catch (_) {
        ok = false;
      }
      showSnackbar(ok ? "已复制帖子链接" : "复制失败，请手动复制地址栏链接");
    };
    const copyThreadLink = () => {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(location.href).then(
          () => showSnackbar("已复制帖子链接"),
          copyFallback
        );
      } else {
        copyFallback();
      }
    };
    const inlineToggleBtn = el("button", {
      type: "button",
      className: `m3-btn m3-btn-sm ${store.get("mobileReadActions") ? "m3-btn-tonal" : "m3-btn-outlined"}`,
      text: store.get("mobileReadActions") ? "已显示" : "已隐藏",
      onClick: () => store.set("mobileReadActions", !store.get("mobileReadActions"))
    });
    const syncInlineToggle = (s) => {
      const next = Boolean(s.mobileReadActions);
      inlineToggleBtn.className = `m3-btn m3-btn-sm ${next ? "m3-btn-tonal" : "m3-btn-outlined"}`;
      inlineToggleBtn.textContent = next ? "已显示" : "已隐藏";
    };
    const sheetActions = [
      data.replyPageHref ? { label: "高级回复", href: data.replyPageHref, ic: "reply", cls: "m3-btn-filled" } : null,
      data.tid ? { label: "收藏主题", ic: "bookmark", cls: "m3-btn-tonal", onClick: () => {
        closeModals();
        favorThread(data.tid, { onNotify: showSnackbar });
      } } : null,
      data.opOnlyHref ? { label: "只看楼主", href: data.opOnlyHref, ic: "eye", cls: "m3-btn-tonal" } : null,
      { label: "复制链接", ic: "copy", cls: "m3-btn-outlined", onClick: () => {
        closeModals();
        copyThreadLink();
      } },
      data.prevThreadHref ? { label: "上一主题", href: data.prevThreadHref, ic: "chevron_left", cls: "m3-btn-outlined" } : null,
      data.nextThreadHref ? { label: "下一主题", href: data.nextThreadHref, ic: "chevron_right", cls: "m3-btn-outlined" } : null,
      data.newPostHref ? { label: "发新帖", href: data.newPostHref, ic: "edit", cls: "m3-btn-outlined" } : null,
      data.printHref ? { label: "打印 / 简版", href: data.printHref, ic: "print", cls: "m3-btn-outlined" } : null
    ].filter(Boolean);
    const readSheet = el("section", { className: "m3-dialog", id: "sp-md3e-read-sheet", role: "dialog", "aria-label": "帖子操作" }, [
      el("div", { style: "display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;" }, [
        el("h2", { text: "帖子操作", style: "margin:0;font-family:var(--md-font-brand);font-size:18px;" }),
        el("button", { type: "button", className: "m3-icon-btn", "aria-label": "关闭操作菜单", html: icon("close"), onClick: closeModals })
      ]),
      el("div", { className: "m3-setting-row" }, [
        el("span", { text: "全局字号", style: "font-weight:600;" }),
        makeFontSeg()
      ]),
      sheetActions.length ? el("div", { className: "m3-sheet-grid" }, sheetActions.map((a) => a.href ? el("a", { className: `m3-btn m3-btn-sm ${a.cls}`, href: a.href, html: `${icon(a.ic)}<span>${a.label}</span>` }) : el("button", { type: "button", className: `m3-btn m3-btn-sm ${a.cls}`, html: `${icon(a.ic)}<span>${a.label}</span>`, onClick: a.onClick }))) : null,
      el("div", { className: "m3-sheet-grid" }, [
        el("a", { className: "m3-btn m3-btn-sm m3-btn-tonal", href: "index.php", html: `${icon("home")}<span>返回首页</span>` }),
        el("button", { type: "button", className: "m3-btn m3-btn-sm m3-btn-tonal", html: `${icon("grid")}<span>全部版块</span>`, onClick: openDrawer })
      ]),
      el("div", { className: "m3-setting-row", style: "margin-top:4px;" }, [
        el("span", { text: "展开页面内联操作栏", style: "font-weight:600;" }),
        inlineToggleBtn
      ]),
      el("button", {
        type: "button",
        className: "m3-menu-item",
        style: "margin-top:4px;justify-content:space-between;",
        html: `<span style="display:inline-flex;align-items:center;gap:8px;">${icon("palette")}<span>外观与主题设置</span></span>${icon("chevron_right")}`,
        onClick: openSettings
      })
    ]);
    readSheet.__syncPrefs = syncInlineToggle;
    document.body.appendChild(readSheet);
    const openReadSheet = () => openSheet(readSheet);
    const floorSheetTitle = el("h2", { text: "楼层操作", style: "margin:0;font-family:var(--md-font-brand);font-size:17px;" });
    const floorSheetSub = el("div", { style: "font-size:12.5px;color:var(--md-on-surface-variant);margin-top:2px;" });
    const floorSheetBody = el("div", { className: "m3-floor-actions-list" });
    const floorSheet = el("section", { className: "m3-dialog", id: "sp-md3e-floor-sheet", role: "dialog", "aria-label": "楼层操作" }, [
      el("div", { style: "display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid var(--md-outline-variant);" }, [
        el("div", { style: "min-width:0;" }, [floorSheetTitle, floorSheetSub]),
        el("button", { type: "button", className: "m3-icon-btn", "aria-label": "关闭楼层操作", html: icon("close"), onClick: closeModals })
      ]),
      floorSheetBody
    ]);
    document.body.appendChild(floorSheet);
    const openFloorSheet = (f) => {
      floorSheetTitle.textContent = `${f.authorName} · ${f.floorText}`;
      floorSheetSub.textContent = f.timeText ? `${f.timeText}${f.bianjiText ? ` · ${f.bianjiText}` : ""}` : "";
      const frag = document.createDocumentFragment();
      const addLink = (label, href, ic, onClick) => {
        frag.appendChild(el("a", {
          className: "m3-menu-item",
          href: href || "#",
          html: `${icon(ic)}<span>${escapeHtml(label)}</span>`,
          onClick: (e) => {
            closeModals();
            if (onClick) onClick(e);
          }
        }));
      };
      const addBtn = (label, ic, onClick) => {
        frag.appendChild(el("button", {
          type: "button",
          className: "m3-menu-item",
          html: `${icon(ic)}<span>${escapeHtml(label)}</span>`,
          onClick: () => {
            closeModals();
            onClick();
          }
        }));
      };
      if (f.replyOrigA) {
        const rHref = f.replyOrigA.getAttribute("href") || "#";
        addLink("回复该楼层", rHref, "reply", (e) => {
          if (/^javascript:/i.test(rHref)) {
            e.preventDefault();
            f.replyOrigA.click();
          }
        });
      }
      if (f.quoteOrigA) addLink("引用回复", f.quoteOrigA.getAttribute("href") || "#", "quote");
      if (f.editHref) addLink("编辑", f.editHref, "edit");
      (f.bianjiActions || []).forEach((act) => addLink(act.text, act.href, "edit"));
      if (f.favorOrigA) addBtn("收藏主题", "bookmark", () => favorThread(data.tid, { onNotify: showSnackbar }));
      if (f.onlyAuthorHref) addLink("只看该作者", f.onlyAuthorHref, "eye");
      f.peacemakers.forEach((pm) => {
        const label = pm.textContent.trim() || "屏蔽操作";
        addBtn(label, "shield", () => pm.click());
      });
      floorSheetBody.replaceChildren(frag);
      openSheet(floorSheet);
    };
    mount.appendChild(el("section", { className: "m3-thread-hero" }, [
      data.parsedTitle.tags.length ? el("div", { className: "m3-wall-tags m3-read-tags" }, renderTags(data.parsedTitle.tags)) : null,
      el("h1", { className: "m3-thread-h1", text: data.rawTitle }),
      el("div", { className: "m3-thread-hero-bar" }, [
        el("div", { className: "m3-thread-hero-group" }, [
          data.prevThreadHref ? el("a", { className: "m3-btn m3-btn-sm m3-btn-outlined", href: data.prevThreadHref, html: `${icon("chevron_left")}<span>上一主题</span>` }) : null,
          data.nextThreadHref ? el("a", { className: "m3-btn m3-btn-sm m3-btn-outlined", href: data.nextThreadHref, html: `<span>下一主题</span>${icon("chevron_right")}` }) : null,
          data.opOnlyHref ? el("a", { className: "m3-btn m3-btn-sm m3-btn-tonal", href: data.opOnlyHref, html: `${icon("eye")}<span>只看楼主</span>` }) : null,
          data.tid ? el("button", { type: "button", className: "m3-btn m3-btn-sm m3-btn-tonal", html: `${icon("bookmark")}<span>收藏主题</span>`, onClick: () => favorThread(data.tid, { onNotify: showSnackbar }) }) : null,
          el("button", { type: "button", className: "m3-btn m3-btn-sm", html: `${icon("copy")}<span>复制链接</span>`, onClick: copyThreadLink }),
          data.printHref ? el("a", { className: "m3-icon-btn is-tonal", href: data.printHref, title: "打印 / 简版", html: icon("print") }) : null
        ]),
        el("div", { className: "m3-thread-hero-group" }, [
          fontSeg,
          data.replyPageHref ? el("a", { className: "m3-btn m3-btn-sm m3-btn-filled", href: data.replyPageHref, html: `${icon("reply")}<span>高级回复</span>` }) : null,
          data.newPostHref ? el("a", { className: "m3-btn m3-btn-sm m3-btn-tonal", href: data.newPostHref, html: `${icon("edit")}<span>发新帖</span>` }) : null
        ])
      ])
    ]));
    const topPag = renderPagination(data.pagination, "m3-read-pag-top");
    if (topPag) mount.appendChild(topPag);
    const authorPop = el("div", { className: "m3-popover", id: "sp-md3e-author-pop" });
    document.body.appendChild(authorPop);
    const openAuthorPop = (f, anchor) => {
      const frag = document.createDocumentFragment();
      frag.appendChild(el("div", { text: f.authorName, style: "font-weight:800;font-size:15px;margin-bottom:8px;" }));
      if (f.showFace) {
        const stats = htmlToLines(f.showFace).filter((l) => /^(UID|发帖|SP币|注册时间):/i.test(l));
        if (stats.length) {
          frag.appendChild(el("div", { style: "display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;" }, stats.map(
            (s) => el("span", { className: "m3-badge m3-badge-neutral", text: s })
          )));
        }
        qsa(".listread li a", f.showFace).forEach((actA) => {
          frag.appendChild(el("button", {
            type: "button",
            className: "m3-menu-item",
            text: actA.parentElement?.getAttribute("title") || actA.textContent.trim() || "操作",
            onClick: () => {
              closeAllPopovers();
              const h = actA.getAttribute("href");
              if (h && !h.startsWith("javascript:")) window.open(h, "_blank");
              else actA.click();
            }
          }));
        });
      } else if (f.authorHref) {
        frag.appendChild(el("a", { className: "m3-menu-item", href: f.authorHref, target: "_blank", text: "访问个人主页" }));
      }
      authorPop.replaceChildren(frag);
      openPopoverNear(authorPop, anchor);
    };
    const postList = el("div", { className: "m3-post-list" });
    postList.addEventListener("click", (e) => {
      const target = e.target;
      if (!target || target.nodeType !== 1) return;
      const img = target.closest("img[data-sp-img-idx]");
      if (img && postList.contains(img)) {
        const idx = parseInt(img.dataset.spImgIdx || "-1", 10);
        if (idx >= 0) {
          e.preventDefault();
          Lightbox.open(data.allImages, idx);
        }
        return;
      }
      const avatarBtn = target.closest(".m3-avatar-btn[data-sp-floor-idx]");
      if (avatarBtn && postList.contains(avatarBtn)) {
        const floor = data.floors[parseInt(avatarBtn.dataset.spFloorIdx || "-1", 10)];
        if (floor) {
          e.stopPropagation();
          openAuthorPop(floor, avatarBtn);
        }
        return;
      }
      const moreBtn = target.closest(".m3-post-more-btn[data-sp-floor-idx]");
      if (moreBtn && postList.contains(moreBtn)) {
        const floor = data.floors[parseInt(moreBtn.dataset.spFloorIdx || "-1", 10)];
        if (floor) openFloorSheet(floor);
      }
    });
    const postFrag = document.createDocumentFragment();
    data.floors.forEach((f, floorIdx) => {
      f.floorImages.forEach(({ img, imgIdx }) => {
        img.removeAttribute("width");
        img.removeAttribute("height");
        img.removeAttribute("onload");
        img.removeAttribute("onclick");
        img.decoding = "async";
        if (imgIdx >= 2 && !img.getAttribute("loading")) img.loading = "lazy";
        img.dataset.spImgIdx = String(imgIdx);
      });
      f.buyBlocks.forEach((b) => {
        if (!b.hasBuyAction) {
          b.node.replaceWith(el("div", { className: "m3-buy-card is-unlocked" }, [
            el("div", { className: "m3-buy-info" }, [
              el("div", { className: "m3-buy-icon", html: icon("check") }),
              el("div", {}, [
                el("div", { text: "资源已解锁 · 已购买", style: "font-weight:800;" }),
                el("div", { text: b.text, style: "font-size:12.5px;opacity:.85;" })
              ])
            ]),
            el("span", { className: "m3-badge m3-badge-primary", text: "已购买" })
          ]));
        } else {
          const locMatch = b.onclickCode.match(/location\.href\s*=\s*['"]([^'"]+)['"]/);
          if (b.origBtn && !locMatch) {
            b.origBtn.style.display = "none";
            b.node.after(b.origBtn);
          }
          b.node.replaceWith(el("div", { className: "m3-buy-card" }, [
            el("div", { className: "m3-buy-info" }, [
              el("div", { className: "m3-buy-icon", html: icon("lock") }),
              el("div", {}, [
                el("div", { text: "付费资源内容", style: "font-weight:800;" }),
                el("div", { text: b.text, style: "font-size:12.5px;opacity:.88;" })
              ])
            ]),
            el("button", {
              type: "button",
              className: "m3-btn m3-btn-filled",
              html: `${icon("coins")}<span>${escapeHtml(b.origBtn?.value || "购买主题")}</span>`,
              onClick: () => {
                if (locMatch) {
                  location.href = locMatch[1];
                  return;
                }
                b.origBtn?.click();
              }
            })
          ]));
        }
      });
      trimTrailingBlankNodes(f.contentBox);
      const avatarBtn = el("button", {
        type: "button",
        className: "m3-avatar-btn",
        title: "查看作者信息",
        "aria-label": `查看 ${f.authorName} 信息`,
        dataset: { spFloorIdx: String(floorIdx) }
      }, [el("img", { src: f.avatarSrc || "images/face/none.gif", alt: f.authorName, loading: "lazy", referrerpolicy: "no-referrer" })]);
      const hasFloorActions = Boolean(
        f.replyOrigA || f.quoteOrigA || f.editHref || f.bianjiActions && f.bianjiActions.length || f.favorOrigA || f.onlyAuthorHref || f.peacemakers.length
      );
      const footLeft = el("div", { style: "display:flex;gap:6px;flex-wrap:wrap;" }, [
        f.replyOrigA ? el("a", { className: "m3-btn m3-btn-sm m3-btn-tonal", href: f.replyOrigA.getAttribute("href") || "#", html: `${icon("reply")}<span>回复</span>`, onClick: (e) => {
          if (/^javascript:/i.test(f.replyOrigA.getAttribute("href") || "")) {
            e.preventDefault();
            f.replyOrigA.click();
          }
        } }) : null,
        f.quoteOrigA ? el("a", { className: "m3-btn m3-btn-sm", href: f.quoteOrigA.getAttribute("href") || "#", html: `${icon("quote")}<span>引用</span>` }) : null,
        f.editHref ? el("a", { className: "m3-btn m3-btn-sm m3-btn-outlined", href: f.editHref, html: `${icon("edit")}<span>编辑</span>` }) : null,
        ...(f.bianjiActions || []).map((act) => el("a", { className: "m3-btn m3-btn-sm", href: act.href, text: act.text })),
        f.favorOrigA ? el("button", { type: "button", className: "m3-btn m3-btn-sm", html: `${icon("bookmark")}<span>收藏</span>`, onClick: () => favorThread(data.tid, { onNotify: showSnackbar }) }) : null
      ]);
      const footRight = el("div", { style: "display:flex;gap:6px;align-items:center;flex-wrap:wrap;" }, [
        f.onlyAuthorHref ? el("a", { className: "m3-chip", href: f.onlyAuthorHref, text: "只看该作者" }) : null,
        ...f.peacemakers.map((pm) => {
          pm.classList.add("m3-chip");
          return pm;
        })
      ]);
      postFrag.appendChild(el("article", { className: `m3-post-card ${f.isOP ? "is-op" : ""}`, id: `sp-floor-${f.anchorName}` }, [
        el("header", { className: "m3-post-head" }, [
          el("div", { className: "m3-post-author" }, [
            avatarBtn,
            el("div", { style: "min-width:0;" }, [
              el("div", { style: "display:flex;align-items:center;gap:6px;flex-wrap:wrap;" }, [
                f.authorHref ? el("a", { className: "m3-author-name", href: f.authorHref, target: "_blank", text: f.authorName }) : el("span", { className: "m3-author-name", text: f.authorName }),
                f.isOP ? el("span", { className: "m3-badge m3-badge-primary", text: "楼主" }) : null
              ]),
              el("div", { className: "m3-post-time", text: `${f.timeText}${f.bianjiText ? ` · ${f.bianjiText}` : ""}` })
            ])
          ]),
          el("div", { className: "m3-post-head-right" }, [
            el("span", { className: "m3-badge m3-badge-secondary", text: f.floorText }),
            hasFloorActions ? el("button", {
              type: "button",
              className: "m3-icon-btn m3-post-more-btn",
              title: "楼层操作",
              "aria-label": `${f.floorText} 操作`,
              dataset: { spFloorIdx: String(floorIdx) },
              html: icon("more_vert")
            }) : null
          ])
        ]),
        el("div", { className: "m3-post-body" }, [f.contentBox]),
        f.markEl ? el("div", { className: "m3-marks-box" }, [f.markEl]) : null,
        el("footer", { className: "m3-post-foot" }, [footLeft, footRight])
      ]));
    });
    postList.appendChild(postFrag);
    mount.appendChild(postList);
    const botPag = renderPagination(data.pagination);
    if (botPag) mount.appendChild(botPag);
    if (data.quickReplyForm) {
      const qreplyCard = el("section", { className: "m3-qreply-card m3-native-host", id: "sp-md3e-qreply", "aria-label": "快速回复" }, [
        el("div", { className: "m3-qreply-head" }, [
          el("h3", { text: "快速回复", style: "margin:0;font-family:var(--md-font-brand);font-size:calc(16px * var(--md-font-scale));" }),
          el("button", { type: "button", className: "m3-icon-btn m3-qreply-close", title: "收起快速回复", "aria-label": "收起快速回复", html: icon("close"), onClick: closeModals })
        ]),
        data.quickReplyForm
      ]);
      mount.appendChild(qreplyCard);
      let qreplyFocusTimer = null;
      qreplyCard.__cancelFocus = () => {
        clearTimeout(qreplyFocusTimer);
        qreplyFocusTimer = null;
      };
      const openQuickReply = () => {
        openSheet(qreplyCard);
        const ta = qs("textarea", qreplyCard);
        if (ta) {
          clearTimeout(qreplyFocusTimer);
          qreplyFocusTimer = setTimeout(() => {
            if (qreplyCard.classList.contains("is-open")) ta.focus();
          }, 120);
        }
      };
      const qreplyFab = el("button", {
        type: "button",
        className: "m3-qreply-fab",
        title: "快速回复",
        "aria-label": "快速回复",
        html: `${icon("reply")}<span>回复</span>`,
        onClick: openQuickReply
      });
      document.documentElement.classList.add("sp-md3e-has-qreply");
      document.body.appendChild(qreplyFab);
    }
    return { pagination: data.pagination, openReadSheet, readSheet };
  }
  function renderPostPage(mount, crumbsInfo) {
    const data = extractPostData(document, crumbsInfo);
    if (!data.form) {
      renderGenericPage(mount);
      return;
    }
    mount.appendChild(el("section", { className: "m3-hero" }, [
      el("div", {}, [
        el("h1", { className: "m3-hero-title", text: data.forumName ? `${data.modeTitle} · ${data.forumName}` : data.modeTitle }),
        el("p", { className: "m3-hero-sub", text: "原生 WindCode / 富文本编辑器已完整保留" })
      ]),
      el("a", { className: "m3-btn m3-btn-sm m3-btn-outlined", href: data.backHref, html: `${icon("chevron_left")}<span>返回版块</span>` })
    ]));
    if (data.postRuleEl) mount.appendChild(el("div", { className: "m3-post-rule" }, [data.postRuleEl]));
    const card = el("section", { className: "m3-native-host" }, [data.form]);
    if (data.previewForm) card.appendChild(data.previewForm);
    mount.appendChild(card);
  }
  function renderUserPage(mount, userCtx) {
    const data = extractUserSpaceData(document, userCtx);
    const honorRow = el("div", { style: "display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px;font-size:13px;color:var(--md-on-surface-variant);" });
    if (data.honorEl) honorRow.appendChild(data.honorEl);
    if (data.setHonorEl) {
      data.setHonorEl.classList.add("m3-chip");
      honorRow.appendChild(data.setHonorEl);
    }
    mount.appendChild(el("section", { className: "m3-u-hero" }, [
      el("div", { className: "m3-u-identity" }, [
        el("img", { className: "m3-u-avatar", src: data.avatarSrc, alt: data.profileName, referrerpolicy: "no-referrer" }),
        el("div", { style: "min-width:0;" }, [
          el("h1", { className: "m3-hero-title", text: data.profileName }),
          honorRow,
          el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;" }, data.statLines.map(
            (l) => el("span", { className: "m3-badge m3-badge-neutral", text: l })
          ))
        ])
      ]),
      el("div", { style: "display:flex;flex-wrap:wrap;gap:8px;" }, data.actions.map(
        (a) => el("a", { className: "m3-btn m3-btn-sm m3-btn-tonal", href: a.href, text: a.text })
      ))
    ]));
    if (data.tabs.length) {
      mount.appendChild(el("nav", { className: "m3-u-tabs" }, data.tabs.map(
        (t) => el("a", { className: `m3-chip ${t.active ? "is-selected" : ""}`, href: t.href, text: t.text })
      )));
    }
    if (data.uMain && data.uSide) {
      mount.appendChild(el("div", { className: "m3-u-grid" }, [
        el("div", { className: "m3-native-host" }, [data.uMain]),
        el("div", { className: "m3-native-host" }, [data.uSide])
      ]));
    } else if (data.uProfileMain || data.uProfileSide) {
      mount.appendChild(el("div", { className: data.uProfileSide ? "m3-u-grid" : "" }, [
        data.uProfileMain ? el("div", { className: "m3-native-host" }, [data.uProfileMain]) : null,
        data.uProfileSide ? el("div", { className: "m3-native-host" }, [data.uProfileSide]) : null
      ]));
    } else if (data.uMain || data.uContent) {
      mount.appendChild(el("div", { className: "m3-native-host" }, [data.uMain || data.uContent]));
    } else {
      renderGenericPage(mount);
    }
  }
  function renderSettingsCenterPage(mount, crumbsInfo, routeType) {
    const data = extractSettingsCenterData(document, crumbsInfo, routeType);
    mount.appendChild(el("section", { className: "m3-hero" }, [
      el("div", {}, [
        el("h1", { className: "m3-hero-title", text: data.title }),
        el("p", { className: "m3-hero-sub", text: data.desc })
      ]),
      el("a", { className: "m3-btn m3-btn-sm m3-btn-filled", href: data.actionHref, text: data.actionLabel })
    ]));
    const contentHost = el("div", { className: "m3-native-host" });
    if (data.contentWrap) contentHost.appendChild(data.contentWrap);
    else renderGenericPage(contentHost);
    if (data.menuItems.length) {
      mount.appendChild(el("div", { className: "m3-settings-grid" }, [
        el("aside", { className: "m3-settings-nav" }, data.menuItems.map(
          (m) => el("a", { className: m.active ? "is-active" : "", href: m.href, text: m.text })
        )),
        contentHost
      ]));
    } else {
      mount.appendChild(contentHost);
    }
  }
  function renderTasksPage(mount) {
    const data = extractTasksData(document);
    mount.appendChild(el("section", { className: "m3-hero" }, [
      el("div", {}, [
        el("h1", { className: "m3-hero-title", text: "社区论坛任务" }),
        el("p", { className: "m3-hero-sub", text: data.introLines[0] || "完成指定任务即可领取 SP 币与积分奖励" })
      ]),
      data.opsTabs.length ? el("nav", { className: "m3-segmented" }, data.opsTabs.map(
        (t) => el("a", { className: `m3-seg-btn ${t.active ? "is-active" : ""}`, href: t.href, text: t.text })
      )) : null
    ]));
    if (data.tasks.length) {
      mount.appendChild(el("section", { className: "m3-task-grid" }, data.tasks.map((t) => {
        const actionHost = el("div", { style: "display:inline-flex;align-items:center;" });
        if (t.actionCell) {
          while (t.actionCell.firstChild) actionHost.appendChild(t.actionCell.firstChild);
        }
        return el("article", { className: "m3-task-card", dataset: { filterText: t.filterText } }, [
          el("div", { style: "display:flex;align-items:flex-start;gap:12px;" }, [
            el("div", { className: "m3-task-icon-box", html: t.iconSrc ? `<img src="${escapeHtml(t.iconSrc)}" alt="">` : icon("task") }),
            el("div", { style: "min-width:0;" }, [
              el("h3", { text: t.title, style: "margin:0;font-family:var(--md-font-brand);font-size:15.5px;" }),
              el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;" }, [
                t.popularity ? el("span", { className: "m3-badge m3-badge-neutral", text: t.popularity }) : null,
                t.validity ? el("span", { className: "m3-badge m3-badge-secondary", text: t.validity }) : null
              ])
            ])
          ]),
          t.descText ? el("div", { text: t.descText, style: "font-size:13px;color:var(--md-on-surface-variant);line-height:1.6;" }) : null,
          el("div", { className: "m3-task-foot" }, [
            t.rewardText ? el("span", { className: "m3-badge m3-badge-accent", html: `${icon("coins")}<span>${escapeHtml(t.rewardText)}</span>` }) : el("span"),
            actionHost
          ])
        ]);
      })));
    } else {
      mount.appendChild(el("div", { className: "m3-card", text: data.emptyText || "当前分类暂无任务。" }));
    }
  }
  function renderSearchPage(mount) {
    mount.appendChild(el("section", { className: "m3-hero" }, [
      el("div", {}, [
        el("h1", { className: "m3-hero-title", text: "全站高级搜索" }),
        el("p", { className: "m3-hero-sub", text: "按关键词、作者、版块与时间精准检索社区主题" })
      ])
    ]));
    const form = qs('form[name="sF"]');
    if (form) {
      const kw = new URLSearchParams(location.search).get("keyword");
      const kwInp = qs('input[name="keyword"]', form);
      if (kw && kwInp && !kwInp.value) kwInp.value = kw;
      mount.appendChild(el("section", { className: "m3-native-host" }, [form]));
    } else {
      renderGenericPage(mount);
    }
  }
  function renderSearchResultsPage(mount, crumbsInfo) {
    const data = extractSearchResultsData(document, crumbsInfo, SHELL_SEL, store.get("cleanAds") !== false);
    mount.appendChild(el("section", { className: "m3-hero" }, [
      el("div", {}, [
        el("h1", { className: "m3-hero-title", text: `${data.title} (${data.rows.length})` }),
        el("p", { className: "m3-hero-sub", text: "可使用顶部栏实时筛选本页结果或重新检索" })
      ]),
      el("a", { className: "m3-btn m3-btn-sm m3-btn-tonal", href: "search.php", html: `${icon("search")}<span>高级搜索</span>` })
    ]));
    const topPag = renderPagination(data.pagination, "m3-pag-top");
    if (topPag) mount.appendChild(topPag);
    if (data.rows.length) {
      mount.appendChild(el("section", { className: "m3-thread-list" }, data.rows.map((r) => el("article", {
        className: "m3-thread-row",
        dataset: { filterText: r.filterText }
      }, [
        el("div", { className: `m3-thread-status is-${r.statusTone}`, html: icon(r.statusIcon) }),
        el("div", { className: "m3-thread-main" }, [
          el("div", { className: "m3-thread-title-line" }, [
            r.forumName ? el("a", { className: "m3-badge m3-badge-secondary", href: r.forumHref, text: r.forumName }) : null,
            el("a", { className: "m3-thread-title", href: r.href, target: "_blank", text: r.parsed.clean }),
            ...renderTags(r.parsed.tags.slice(0, 3))
          ]),
          el("div", { className: "m3-thread-meta" }, [
            r.authorName ? el("span", { text: `作者: ${r.authorName}` }) : null,
            r.lastInfo ? el("span", { text: `· ${r.lastInfo}` }) : null
          ])
        ]),
        el("div", { className: "m3-thread-stats" }, [
          el("span", { className: "m3-badge m3-badge-primary", text: `回复 ${r.replies}` }),
          r.views ? el("span", { className: "m3-badge m3-badge-neutral", text: `人气 ${r.views}` }) : null
        ])
      ]))));
    } else {
      mount.appendChild(el("div", { className: "m3-card", text: "未找到符合条件的主题帖。" }));
    }
    const botPag = renderPagination(data.pagination);
    if (botPag) mount.appendChild(botPag);
    return data.pagination;
  }
  function renderAuthPage(mount) {
    const { form, isRegister } = extractAuthData(document);
    const card = el("section", { className: "m3-auth-card m3-native-host" }, [
      el("h1", { className: "m3-hero-title", text: isRegister ? "注册 南+ South Plus" : "登录 南+ South Plus" })
    ]);
    if (form) card.appendChild(form);
    else renderGenericPage(card);
    mount.appendChild(card);
  }
  function renderRedirectPage() {
    if (qs("#sp-md3e-redirect")) return;
    ensureIconSprite(document);
    const data = extractRedirectData(document);
    Array.from(document.body.children).forEach((ch) => {
      if (ch.tagName !== "SCRIPT" && ch.tagName !== "STYLE" && ch.id !== "sp-md3e-sprite") ch.style.display = "none";
    });
    document.body.appendChild(el("main", { id: "sp-md3e-redirect", className: "m3-status-screen" }, [
      el("div", { className: "m3-status-card" }, [
        el("div", { className: "m3-status-icon", html: icon("check", "m3-icon m3-icon-lg") }),
        el("h1", { text: data.statusTitle, style: "margin:0;font-family:var(--md-font-brand);font-size:20px;" }),
        el("p", { text: data.statusSub, style: "margin:0;font-size:13.5px;color:var(--md-on-surface-variant);" }),
        el("div", { style: "display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:8px;" }, [
          el("a", { className: "m3-btn m3-btn-filled", href: data.targetHref, text: "立即前往 →" }),
          el("a", { className: "m3-btn m3-btn-tonal", href: "index.php", text: "返回首页" })
        ])
      ])
    ]));
  }
  function renderGenericPage(mount) {
    const legacyMain = qs("#main");
    if (!legacyMain) return;
    const host = el("section", { className: "m3-native-host" });
    while (legacyMain.firstChild) host.appendChild(legacyMain.firstChild);
    mount.appendChild(host);
  }

  // src/themes/md3e/shell.js
  var syncSystemThemeUi = null;
  function mountMd3eShell(route) {
    if (qs("#sp-md3e-shell")) return;
    if (route.type === "redirect") {
      renderRedirectPage();
      document.documentElement.classList.remove("sp-md3e-loading");
      document.documentElement.classList.add("sp-md3e-ready");
      return;
    }
    ensureIconSprite(document);
    const userCtx = extractUserContext(document, userProfileCache);
    const indexData = route.type === "index" ? extractIndexData() : null;
    const forumTree = indexData ? (() => {
      const leanTree = indexData.categories.map((cat) => ({
        title: cat.title,
        href: cat.href,
        boards: (cat.boards || []).map(({ fid, name, href, subs }) => ({ fid, name, href, subs }))
      }));
      if (leanTree.length) {
        forumTreeCache.set(leanTree);
        return leanTree;
      }
      return forumTreeCache.get([]);
    })() : extractForumTree(document, forumTreeCache);
    const crumbsInfo = extractBreadcrumbs(document);
    document.documentElement.setAttribute("data-sp-route", route.type);
    const shell = el("div", { id: "sp-md3e-shell" });
    const scrim = el("div", { className: "m3-scrim" });
    let drawerObj = null;
    let settingsDialog = null;
    let readSheetEl = null;
    let bottomForumBtn = null;
    const closeModals = () => {
      scrim.classList.remove("is-open");
      drawerObj?.drawer.classList.remove("is-open");
      settingsDialog?.classList.remove("is-open");
      qs("#sp-md3e-read-sheet")?.classList.remove("is-open");
      qs("#sp-md3e-floor-sheet")?.classList.remove("is-open");
      const qrEl = qs("#sp-md3e-qreply");
      qrEl?.__cancelFocus?.();
      if (qrEl?.classList.contains("is-open")) {
        qrEl.classList.remove("is-open");
        if (isEditableTarget(document.activeElement) && qrEl.contains(document.activeElement)) {
          document.activeElement.blur();
        }
        document.documentElement.classList.remove("sp-md3e-editing");
      }
      bottomForumBtn?.classList.remove("is-active");
      closeAllPopovers();
      syncModalScrollLock();
    };
    scrim.addEventListener("click", closeModals);
    const openSheet = (sheetEl) => {
      if (!sheetEl) return;
      closeModals();
      scrim.classList.add("is-open");
      sheetEl.classList.add("is-open");
      syncModalScrollLock();
    };
    const openPeacemaker = () => {
      closeModals();
      if (!triggerNativePeacemaker()) showSnackbar("当前页面未挂载原站屏蔽面板");
    };
    const openSettings = () => openSheet(settingsDialog);
    drawerObj = createForumDrawer(forumTree, userCtx, closeModals, [
      { label: "社区任务", href: "plugin.php?H_name-tasks.html", ic: "task" },
      { label: "屏蔽配置", ic: "shield", onClick: openPeacemaker },
      { label: "主题设置", ic: "palette", onClick: openSettings }
    ]);
    settingsDialog = createSettingsDialog(closeModals);
    const openDrawer = () => {
      closeModals();
      scrim.classList.add("is-open");
      drawerObj.drawer.classList.add("is-open");
      bottomForumBtn?.classList.add("is-active");
      syncModalScrollLock();
    };
    let searchBtn = null;
    let filterItemsCache = null;
    let filterAccordionsCache = null;
    let filterDebounceTimer = null;
    const ensureFilterCache = () => {
      if (!filterItemsCache) {
        filterItemsCache = qsa("[data-filter-text]", mainContent).map((node) => ({
          node,
          text: node.dataset.filterText || ""
        }));
      }
      if (!filterAccordionsCache) {
        filterAccordionsCache = qsa(".m3-accordion", mainContent).map((acc) => ({
          acc,
          items: qsa("[data-filter-text]", acc).map((node) => ({
            node,
            text: node.dataset.filterText || ""
          })),
          wasCollapsed: null
        })).filter((entry) => entry.items.length > 0);
      }
    };
    const applyFilter = () => {
      const q = searchInp.value.trim().toLowerCase();
      searchBtn?.classList.toggle("has-filter", Boolean(q));
      if (!q && !filterItemsCache) return;
      ensureFilterCache();
      for (const item of filterItemsCache) {
        item.node.style.display = !q || item.text.includes(q) ? "" : "none";
      }
      for (const entry of filterAccordionsCache) {
        if (!q) {
          entry.acc.style.display = "";
          if (entry.wasCollapsed !== null) {
            entry.acc.classList.toggle("is-collapsed", entry.wasCollapsed);
            entry.wasCollapsed = null;
          }
          continue;
        }
        const hasMatch = entry.items.some((it) => it.text.includes(q));
        if (entry.wasCollapsed === null) {
          entry.wasCollapsed = entry.acc.classList.contains("is-collapsed");
        }
        entry.acc.style.display = hasMatch ? "" : "none";
        if (hasMatch) entry.acc.classList.remove("is-collapsed");
      }
    };
    const searchInp = el("input", {
      type: "search",
      "aria-label": "搜索或过滤",
      placeholder: route.isForum || route.type === "search_results" || route.type === "tasks" ? "实时过滤当前页，或回车全站搜索..." : "过滤版块，或回车站内搜索..."
    });
    searchInp.addEventListener("input", () => {
      clearTimeout(filterDebounceTimer);
      filterDebounceTimer = setTimeout(applyFilter, 80);
    });
    searchInp.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && searchInp.value.trim()) {
        location.href = `search.php?keyword=${encodeURIComponent(searchInp.value.trim())}`;
      }
    });
    const themeToggleBtn = el("button", {
      type: "button",
      className: "m3-icon-btn is-tonal",
      title: "切换深浅色",
      "aria-label": "切换深浅色",
      html: icon(resolveColorMode(store.get("colorMode")) === "dark" ? "light_mode" : "dark_mode"),
      onClick: () => {
        const next = resolveColorMode(store.get("colorMode")) === "dark" ? "light" : "dark";
        store.set("colorMode", next);
      }
    });
    const syncThemeToggleIcon = () => {
      const nextIcon = resolveColorMode(store.get("colorMode")) === "dark" ? "light_mode" : "dark_mode";
      themeToggleBtn.innerHTML = icon(nextIcon);
    };
    syncSystemThemeUi = syncThemeToggleIcon;
    store.onChange((s, key) => {
      applyThemeAttrs(key);
      if (key === "*" || key === "colorMode") syncThemeToggleIcon();
      settingsDialog?.__syncPrefs?.(s);
      readSheetEl?.__syncPrefs?.(s);
    });
    const userPop = el("div", { className: "m3-popover", id: "sp-md3e-user-pop" });
    document.body.appendChild(userPop);
    const userBtn = el("button", {
      type: "button",
      className: "m3-user-chip",
      "aria-label": userCtx.loggedIn ? userCtx.username : "登录",
      onClick: (e) => {
        e.stopPropagation();
        if (!userCtx.loggedIn) {
          location.href = "login.php";
          return;
        }
        const frag = document.createDocumentFragment();
        frag.appendChild(el("div", { style: "padding:4px 8px 10px;border-bottom:1px solid var(--md-outline-variant);margin-bottom:6px;" }, [
          el("div", { text: userCtx.username, style: "font-weight:700;font-size:15px;" }),
          userCtx.sp ? el("div", { text: `SP币 ${userCtx.sp}${userCtx.uid ? ` · UID ${userCtx.uid}` : ""}`, style: "font-size:12px;color:var(--md-on-surface-variant);margin-top:2px;" }) : null
        ]));
        [
          { label: "个人中心", href: userCtx.userHref, ic: "person" },
          { label: "短消息", href: "message.php", ic: "mail" },
          { label: "社区任务", href: "plugin.php?H_name-tasks.html", ic: "task" },
          { label: "账号设置", href: "profile.php", ic: "settings" },
          { label: "积分钱包", href: "userpay.php", ic: "coins" },
          { label: "屏蔽配置（原站）", ic: "shield", onClick: openPeacemaker },
          ...userCtx.quitHref ? [{ label: "退出登录", href: userCtx.quitHref, ic: "logout" }] : []
        ].forEach((m) => {
          if (m.onClick) {
            frag.appendChild(el("button", { type: "button", className: "m3-menu-item", html: `${icon(m.ic)}<span>${escapeHtml(m.label)}</span>`, onClick: m.onClick }));
          } else {
            frag.appendChild(el("a", { className: "m3-menu-item", href: m.href, html: `${icon(m.ic)}<span>${escapeHtml(m.label)}</span>` }));
          }
        });
        userPop.replaceChildren(frag);
        openPopoverNear(userPop, userBtn);
      }
    }, [
      userCtx.avatar ? el("img", { src: userCtx.avatar, alt: "", referrerpolicy: "no-referrer" }) : el("span", { html: icon("person") })
    ]);
    let topbar = null;
    let openReadSheet = null;
    let searchFocusTimer = null;
    const closeSearch = () => {
      clearTimeout(searchFocusTimer);
      searchFocusTimer = null;
      topbar?.classList.remove("is-search-open");
      searchInp.blur();
    };
    searchBtn = el("button", {
      type: "button",
      className: "m3-icon-btn is-tonal m3-search-trigger",
      title: "搜索与过滤",
      "aria-label": "搜索与过滤",
      html: icon("search"),
      onClick: () => {
        topbar.classList.add("is-search-open");
        clearTimeout(searchFocusTimer);
        searchFocusTimer = setTimeout(() => {
          if (topbar.classList.contains("is-search-open")) searchInp.focus();
        }, 40);
      }
    });
    const searchCloseBtn = el("button", {
      type: "button",
      className: "m3-icon-btn m3-search-close",
      title: "关闭搜索",
      "aria-label": "关闭搜索",
      html: icon("close"),
      onClick: closeSearch
    });
    const routeActionBtn = route.type === "read" ? el("button", {
      type: "button",
      className: "m3-icon-btn is-tonal",
      title: "帖子操作",
      "aria-label": "帖子操作",
      html: icon("more_vert"),
      onClick: () => openReadSheet?.()
    }) : el("button", {
      type: "button",
      className: "m3-icon-btn is-tonal",
      title: "主题设置",
      "aria-label": "主题设置",
      html: icon("settings"),
      onClick: openSettings
    });
    topbar = el("header", { className: "m3-topbar" }, [
      el("a", { className: "m3-brand", href: "index.php", html: `${BRAND_LOGO_SVG}<span class="m3-brand-text">南+</span>` }),
      el("div", { className: "m3-search-pill" }, [
        el("span", { html: icon("search"), style: "opacity:.65;display:inline-flex;flex-shrink:0;" }),
        searchInp,
        searchCloseBtn
      ]),
      el("div", { className: "m3-topbar-actions" }, [
        searchBtn,
        themeToggleBtn,
        routeActionBtn,
        userBtn
      ])
    ]);
    bottomForumBtn = el("button", {
      type: "button",
      className: "m3-bnav-item",
      "aria-label": "全部版块",
      html: `<span class="m3-bnav-indicator">${icon("grid")}</span><span class="m3-bnav-label">版块</span>`,
      onClick: () => drawerObj.drawer.classList.contains("is-open") ? closeModals() : openDrawer()
    });
    const bottomNav = el("nav", { className: "m3-bottom-nav", "aria-label": "移动端导航" }, [
      el("a", {
        className: `m3-bnav-item ${route.type === "index" ? "is-active" : ""}`,
        href: "index.php",
        html: `<span class="m3-bnav-indicator">${icon("home")}</span><span class="m3-bnav-label">讨论区</span>`
      }),
      bottomForumBtn,
      el("a", {
        className: `m3-bnav-item ${route.type === "search" || route.type === "search_results" ? "is-active" : ""}`,
        href: "search.php",
        html: `<span class="m3-bnav-indicator">${icon("search")}</span><span class="m3-bnav-label">搜索</span>`
      }),
      el("a", {
        className: `m3-bnav-item ${route.type === "message" ? "is-active" : ""}`,
        href: "message.php",
        html: `<span class="m3-bnav-indicator">${icon("mail")}${userCtx.hasUnreadMsg ? '<i class="m3-bnav-dot"></i>' : ""}</span><span class="m3-bnav-label">消息</span>`
      }),
      el("a", {
        className: `m3-bnav-item ${route.type === "user" ? "is-active" : ""}`,
        href: userCtx.userHref,
        html: `<span class="m3-bnav-indicator">${icon("person")}</span><span class="m3-bnav-label">${userCtx.loggedIn ? "我的" : "登录"}</span>`
      })
    ]);
    const mainContent = el("main", { className: "m3-content-wrap" });
    if (crumbsInfo.crumbs.length && route.type !== "index") {
      const bc = el("nav", { className: "m3-crumbs", "aria-label": "面包屑" });
      crumbsInfo.crumbs.forEach((c, idx) => {
        if (idx > 0) bc.appendChild(el("span", { text: "/" }));
        bc.appendChild(el("a", { href: c.href, className: c.isCurrent ? "is-current" : "", text: c.text }));
      });
      mainContent.appendChild(bc);
    }
    if (route.type === "index") renderIndexPage(mainContent, userCtx, indexData);
    else if (route.type === "thread_list") renderThreadListPage(mainContent, crumbsInfo);
    else if (route.type === "thread_wall") renderThreadWallPage(mainContent, crumbsInfo);
    else if (route.type === "read") {
      const readRes = renderReadPage(mainContent, { openSheet, closeModals, openSettings, openDrawer });
      openReadSheet = readRes?.openReadSheet || null;
      readSheetEl = readRes?.readSheet || null;
    } else if (route.type === "post") renderPostPage(mainContent, crumbsInfo);
    else if (route.type === "user") renderUserPage(mainContent, userCtx);
    else if (route.isSettingsCenter) renderSettingsCenterPage(mainContent, crumbsInfo, route.type);
    else if (route.type === "tasks") renderTasksPage(mainContent);
    else if (route.type === "search") renderSearchPage(mainContent);
    else if (route.type === "search_results") renderSearchResultsPage(mainContent, crumbsInfo);
    else if (route.isAuth) renderAuthPage(mainContent);
    else renderGenericPage(mainContent);
    const fab = el("button", {
      type: "button",
      className: "m3-fab",
      title: "返回顶部",
      "aria-label": "返回顶部",
      html: icon("arrow_up", "m3-icon m3-icon-lg"),
      onClick: () => window.scrollTo({ top: 0, behavior: "smooth" })
    });
    let lastScrollY = Math.max(0, window.scrollY || 0);
    let scrollRaf = 0;
    const runSyncFabAndNav = () => {
      scrollRaf = 0;
      const cur = Math.max(0, window.scrollY || 0);
      fab.classList.toggle("is-scrolled", cur > 240);
      if (route.type === "read") return;
      if (document.documentElement.classList.contains("sp-md3e-modal-open")) {
        document.documentElement.classList.remove("sp-md3e-bnav-hidden");
        lastScrollY = cur;
        return;
      }
      const delta = cur - lastScrollY;
      const nearBottom = cur + window.innerHeight >= document.documentElement.scrollHeight - 64;
      if (cur <= 64 || nearBottom) {
        document.documentElement.classList.remove("sp-md3e-bnav-hidden");
        lastScrollY = cur;
      } else if (delta > 10) {
        document.documentElement.classList.add("sp-md3e-bnav-hidden");
        lastScrollY = cur;
      } else if (delta < -8) {
        document.documentElement.classList.remove("sp-md3e-bnav-hidden");
        lastScrollY = cur;
      }
    };
    const syncFabAndNav = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(runSyncFabAndNav);
    };
    runSyncFabAndNav();
    window.addEventListener("scroll", syncFabAndNav, { passive: true });
    const isTextInputFocused = (node) => {
      if (!isEditableTarget(node)) return false;
      if (node.tagName === "INPUT") {
        const t = (node.getAttribute("type") || "text").toLowerCase();
        return !["checkbox", "radio", "button", "submit", "reset", "file", "range", "color"].includes(t);
      }
      return true;
    };
    let editBlurTimer = null;
    document.addEventListener("focusin", (e) => {
      clearTimeout(editBlurTimer);
      if (isTextInputFocused(e.target)) {
        document.documentElement.classList.add("sp-md3e-editing");
      }
    });
    document.addEventListener("focusout", () => {
      clearTimeout(editBlurTimer);
      editBlurTimer = setTimeout(() => {
        if (!isTextInputFocused(document.activeElement)) {
          document.documentElement.classList.remove("sp-md3e-editing");
        }
      }, 120);
    });
    const mainCol = el("div", { className: "m3-main-col" }, [topbar, mainContent]);
    shell.appendChild(mainCol);
    document.body.appendChild(shell);
    document.body.appendChild(bottomNav);
    document.body.appendChild(fab);
    document.body.appendChild(scrim);
    document.body.appendChild(drawerObj.drawer);
    document.body.appendChild(settingsDialog);
    document.addEventListener("click", closeAllPopovers);
    document.addEventListener("keydown", (e) => {
      if (Lightbox.isOpen()) {
        if (e.key === "Escape") Lightbox.close();
        else if (e.key === "ArrowLeft") Lightbox.step(-1);
        else if (e.key === "ArrowRight") Lightbox.step(1);
        return;
      }
      if (e.key === "Escape") {
        if (topbar.classList.contains("is-search-open")) closeSearch();
        else closeModals();
      }
    });
    if (typeof GM_registerMenuCommand === "function") {
      try {
        GM_registerMenuCommand("打开 MD3E 外观设置", openSettings);
        GM_registerMenuCommand("打开全部版块目录", openDrawer);
      } catch (_) {
      }
    }
    document.documentElement.classList.remove("sp-md3e-loading");
    document.documentElement.classList.add("sp-md3e-ready");
  }

  // src/themes/md3e/index.js
  var STYLE_IDS = ["sp-md3e-tokens", "sp-md3e-core", "sp-md3e-route"];
  watchSystemColorScheme(() => {
    if (store.get("colorMode") === "auto") {
      applyThemeAttrs("colorMode");
      syncSystemThemeUi?.();
    }
  });
  onDocumentElementReady((html) => {
    html.classList.add("sp-md3e-loading");
    ensureMobileViewport(document);
    applyThemeAttrs("colorMode");
    injectStyle("sp-md3e-tokens", tokens_default);
  });
  function injectRouteCss(route) {
    injectStyle("sp-md3e-core", core_default);
    if (route.group === "index") injectStyle("sp-md3e-route", styles_default);
    else if (route.group === "forum" || route.type === "search_results") injectStyle("sp-md3e-route", forum_default);
    else if (route.group === "read") injectStyle("sp-md3e-route", read_default);
    else injectStyle("sp-md3e-route", subpages_default);
    ensureStylesLast(STYLE_IDS);
  }
  function bootstrap() {
    try {
      ensureMobileViewport(document);
      const route = detectRoute();
      injectRouteCss(route);
      applyThemeAttrs();
      installMd3eRipple(document);
      mountMd3eShell(route);
    } catch (err) {
      console.error("[MD3E] bootstrap failed:", err);
      const html = document.documentElement;
      if (html) {
        html.classList.remove("sp-md3e-loading");
        if (!html.classList.contains("sp-md3e-ready")) {
          document.getElementById("sp-md3e-shell")?.remove();
        }
      }
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
  } else {
    bootstrap();
  }
  window.addEventListener("load", () => ensureStylesLast(STYLE_IDS), { once: true });
  window.addEventListener("pageshow", () => {
    ensureMobileViewport(document);
    applyThemeAttrs();
    ensureStylesLast(STYLE_IDS);
  });
})();
