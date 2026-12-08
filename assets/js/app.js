/* Dream Bookshop — renderer */
(function () {
  "use strict";
  var C = window.CONFIG || {};
  var LK = C.storageKey || "dream-lang";
  var lang = localStorage.getItem(LK) || C.defaultLang || "ar";
  var data = null;
  var page = document.body.getAttribute("data-page") || "home";
  var NAV = ["home", "services", "wholesale", "about", "contact"];

  var ART = {
    notebook: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="9" y="6" width="22" height="28" rx="2"/><path d="M15 6v28M19 14h8M19 20h8"/></svg>',
    pen: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12 28l3-8 12-12 5 5-12 12z"/><path d="M15 20l5 5M27 8l5 5"/></svg>',
    colors: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="14" width="26" height="14" rx="2"/><path d="M13 14v-4M20 14v-5M27 14v-4M7 21h26"/></svg>',
    ruler: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="16" width="30" height="9" rx="1"/><path d="M12 16v4M18 16v5M24 16v4M30 16v5"/></svg>',
    scissors: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="12" cy="28" r="3.5"/><circle cx="12" cy="12" r="3.5"/><path d="M15 26L32 9M15 14l17 17"/></svg>',
    eraser: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="10" y="16" width="20" height="12" rx="2" transform="rotate(-20 20 22)"/><path d="M14 26l14-6"/></svg>',
    folder: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 12h11l3 4h14v18H6z"/><path d="M6 20h28"/></svg>',
    pouch: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 14h24l-2 20H10z"/><path d="M14 14v-3a6 6 0 0 1 12 0v3"/></svg>',
    paper: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="8" y="6" width="24" height="28" rx="2"/><path d="M13 13h14M13 19h14M13 25h9"/></svg>',
    stapler: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 24h26v6H7z"/><path d="M9 24l6-9h16l-2 9"/></svg>',
    clip: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M15 24V13a5 5 0 0 1 10 0v13a3 3 0 0 1-6 0V15"/></svg>',
    envelope: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="11" width="28" height="18" rx="2"/><path d="M6 12l14 10 14-10"/></svg>',
    marker: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M16 30V16l8-8 6 6-8 8v8z"/><path d="M16 30h8"/></svg>',
    book: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 9h11a4 4 0 0 1 4 4v20a4 4 0 0 0-4-4H7z"/><path d="M33 9H22a4 4 0 0 0-4 4v20a4 4 0 0 1 4-4h11z"/></svg>'
  };
  function ic(a) { return ART[a] || ART.notebook; }
  function t(p) { var a = p.split("."), v = data; for (var i = 0; i < a.length; i++) { if (v == null) return ""; v = v[a[i]]; } return v == null ? "" : v; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function wa(x) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(x); }
  function href(k) { return k === "home" ? "index.html" : k + ".html"; }
  function tel() { return "tel:" + (C.phone || "").replace(/\s/g, ""); }
  function orderMsg(p) { return t("js.orderTpl").replace("{name}", p.name).replace("{price}", p.price).replace("{unit}", p.unit); }
  function svcMsg(s) { return t("js.svcTpl").replace("{name}", s.t).replace("{price}", s.price).replace("{unit}", s.unit); }

  /* ---- cart ---- */
  var CK = C.cartKey || "dream-cart";
  var ARD = "٠١٢٣٤٥٦٧٨٩";
  function num(v) {
    return parseFloat(String(v).replace(/[٠-٩]/g, function (d) { return ARD.indexOf(d); }).replace(/[^0-9.]/g, "")) || 0;
  }
  function fmt(n) {
    var s = String(Math.round(n * 100) / 100);
    return lang === "ar" ? s.replace(/[0-9]/g, function (d) { return ARD.charAt(+d); }) : s;
  }
  function cartGet() { try { return JSON.parse(localStorage.getItem(CK) || "[]"); } catch (e) { return []; } }
  function cartSet(v) { try { localStorage.setItem(CK, JSON.stringify(v)); } catch (e) {} }
  function cartBadge() {
    var b = document.getElementById("cartCount");
    if (!b) return;
    var n = cartGet().reduce(function (a, i) { return a + i.q; }, 0);
    b.textContent = fmt(n);
    b.className = "badge num" + (n ? "" : " hide");
  }
  function cartTotal() { return cartGet().reduce(function (a, i) { return a + i.p * i.q; }, 0); }
  function cartAdd(id, kind, name, price, unit) {
    var c = cartGet(), f = null;
    for (var i = 0; i < c.length; i++) { if (c[i].id === id) f = c[i]; }
    if (f) { f.q += 1; } else { c.push({ id: id, k: kind, n: name, p: num(price), u: unit, q: 1 }); }
    cartSet(c); cartRender(); toast(t("cart.added"));
  }
  function cartQty(id, d) {
    var c = cartGet();
    for (var i = 0; i < c.length; i++) {
      if (c[i].id === id) { c[i].q += d; if (c[i].q < 1) { c.splice(i, 1); } break; }
    }
    cartSet(c); cartRender();
  }
  function cartRemove(id) {
    cartSet(cartGet().filter(function (x) { return x.id !== id; })); cartRender();
  }
  function cartMsg() {
    var c = cartGet();
    var lines = c.map(function (i) { return "• " + i.n + " × " + fmt(i.q) + " — " + fmt(i.p * i.q) + " " + t("js.egp"); });
    return t("cart.msgHdr") + "\n" + lines.join("\n") + "\n" + t("cart.msgTotal") + ": " + fmt(cartTotal()) + " " + t("js.egp");
  }
  function cartRender() {
    var box = document.getElementById("cartItems");
    if (!box) return;
    var c = cartGet();
    box.innerHTML = c.length ? c.map(function (i) {
      return '<div class="ci"><div class="ci-t"><b>' + esc(i.n) + '</b><span>' + esc(i.u) + "</span></div>" +
        '<div class="ci-q"><button type="button" data-q="-1" data-id="' + esc(i.id) + '" aria-label="-">−</button><b class="num">' + fmt(i.q) + "</b>" +
        '<button type="button" data-q="1" data-id="' + esc(i.id) + '" aria-label="+">+</button></div>' +
        '<b class="ci-p num">' + fmt(i.p * i.q) + "</b>" +
        '<button type="button" class="ci-x" data-rm="' + esc(i.id) + '" aria-label="' + esc(t("cart.remove")) + '">×</button></div>';
    }).join("") : '<p class="ci-empty">' + esc(t("cart.empty")) + "</p>";
    var tot = document.getElementById("cartTotal");
    if (tot) tot.textContent = fmt(cartTotal()) + " " + t("js.egp");
    var snd = document.getElementById("cartSend");
    if (snd) { snd.href = wa(cartMsg()); snd.className = "btn send" + (c.length ? "" : " off"); }
    cartBadge();
  }
  function toast(m) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = m; el.className = "toast on";
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.className = "toast"; }, 1800);
  }
  function cartOpen(open) {
    var d = document.getElementById("cartDrawer");
    if (!d) return;
    var on = open === undefined ? !d.classList.contains("open") : !!open;
    d.classList.toggle("open", on);
    var ov = document.getElementById("cartOv");
    if (ov) ov.classList.toggle("open", on);
    document.documentElement.classList.toggle("lock", on);
  }
  function cartShell() {
    if (document.getElementById("cartShell")) return;
    var el = document.createElement("div");
    el.id = "cartShell"; el.className = "cartshell";
    el.innerHTML = '<div class="cartov" id="cartOv"></div>' +
      '<aside class="cartdrw" id="cartDrawer" aria-label="' + esc(t("cart.h")) + '">' +
      '<div class="cart-hd"><b>' + esc(t("cart.h")) + '</b><button type="button" id="cartClose" aria-label="' + esc(t("cart.close")) + '">×</button></div>' +
      '<div class="cart-bd" id="cartItems"></div>' +
      '<div class="cart-ft"><div class="cart-tot"><span>' + esc(t("cart.total")) + '</span><b id="cartTotal" class="num"></b></div>' +
      '<a class="btn send off" id="cartSend" href="#" target="_blank" rel="noopener">' + esc(t("cart.send")) + '</a>' +
      '<p class="cart-note">' + esc(t("cart.note")) + '</p></div></aside>' +
      '<div class="toast" id="toast"></div>';
    document.body.appendChild(el);
    cartRender();
  }

  function chrome() {
    var top = document.getElementById("site-top");
    if (top) {
      top.innerHTML = '<div class="wrap">' +
        '<a class="brand" href="index.html"><span class="mk">د</span><span><b>' + esc(t("brand.nameAr")) + "</b><span>" + esc(t("brand.sub")) + "</span></span></a>" +
        '<nav class="nav" aria-label="Main">' + NAV.map(function (k) {
          return '<a href="' + href(k) + '"' + (page === k ? ' aria-current="page"' : "") + ">" + esc(t("nav." + k)) + "</a>";
        }).join("") + "</nav>" +
        '<div class="top-end"><a class="tel num" dir="ltr" href="' + tel() + '">' + esc(C.phone || "") + "</a>" +
        '<button class="cartbtn" type="button" id="cartBtn" aria-label="' + esc(t("cart.h")) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1.2 10.5a2 2 0 0 1-2 1.5H9.2a2 2 0 0 1-2-1.5z"/><path d="M9 7V5.5a3 3 0 0 1 6 0V7"/></svg><span class="badge num hide" id="cartCount">0</span></button>' +
        '<button class="lang" type="button" id="langBtn">' + (lang === "ar" ? "EN" : "ع") + "</button></div></div>";
      var lb = document.getElementById("langBtn");
      if (lb) lb.addEventListener("click", function () { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem(LK, lang); load(); });
    }
    var foot = document.getElementById("site-foot");
    if (foot) {
      foot.innerHTML = '<div class="wrap"><div class="cols">' +
        '<div><b style="font-family:var(--h);font-size:19px">' + esc(t("brand.nameAr")) + "</b>" +
        '<p style="margin-top:8px;font-size:13.5px;color:#C3D2C9">' + esc(t("foot.about")) + "</p>" +
        '<span class="demo-tag">' + esc(t("foot.demo")) + "</span></div>" +
        '<div><h4>' + esc(t("foot.linksH")) + "</h4>" + NAV.map(function (k) { return '<a href="' + href(k) + '">' + esc(t("nav." + k)) + "</a>"; }).join("") +
        '<a href="case-study.html">' + (lang === "ar" ? "دراسة الحالة" : "Case study") + "</a></div>" +
        '<div><h4>' + esc(t("foot.contactH")) + "</h4>" +
        '<a class="num" dir="ltr" href="' + tel() + '">' + esc(C.phone || "") + "</a>" +
        '<a href="' + wa(t("js.waIntro")) + '" target="_blank" rel="noopener">WhatsApp</a>' +
        "<span>" + esc(t("contact.addr")) + "</span><span>" + esc(t("contact.hours.0.d")) + " · " + esc(t("contact.hours.0.t")) + "</span></div>" +
        '</div><div class="base"><span>© ' + new Date().getFullYear() + " " + esc(t("brand.nameAr")) + " — " + esc(t("foot.rights")) + "</span><span>" + esc(t("foot.demo")) + "</span></div></div>";
    }
    var m = document.getElementById("mcta");
    if (m) m.innerHTML = '<a class="wa" href="' + wa(t("js.waIntro")) + '" target="_blank" rel="noopener">' + esc(t("cta.wa")) + "</a>" +
      '<a class="cl" href="' + tel() + '">' + esc(t("cta.call")) + "</a>";
    var b = document.getElementById("bulkstrip");
    if (b) b.innerHTML = '<div class="bulk">' + esc(t("bulk.text")) + ' — <b><a href="' + wa(t("js.bulkTpl")) + '" target="_blank" rel="noopener">' + esc(t("bulk.cta")) + "</a></b></div>";
  }

  function pageHead(k) {
    return '<section class="phead"><div class="wrap"><div class="crumbs">' + esc(t("nav." + k)) + " · " + esc(t("brand.name")) + "</div><h1>" + esc(t(k + ".h")) + "</h1><p>" + esc(t(k + ".p")) + "</p></div></section>";
  }

  function card(p, i) {
    return '<article class="p" data-cat="' + esc(p.cat) + '" data-name="' + esc((p.name || "").toLowerCase()) + '">' +
      '<div class="art">' + ic(p.art) + "</div>" +
      '<div class="info"><span class="cat-l">' + esc(p.catL) + "</span><h3>" + esc(p.name) + "</h3>" +
      '<span class="u">' + esc(p.unit) + "</span>" +
      '<div class="pf"><span class="pr num">' + esc(p.price) + " " + esc(t("js.egp")) + (p.old ? " <s>" + esc(p.old) + "</s>" : "") + "</span>" +
      '<div class="pf-b"><button class="add" type="button" data-add="p' + i + '" data-k="p" data-n="' + esc(p.name) + '" data-p="' + esc(p.price) + '" data-u="' + esc(p.unit) + '">' + esc(t("cart.add")) + "</button>" +
      '<a class="ord" href="' + wa(orderMsg(p)) + '" target="_blank" rel="noopener">' + esc(t("cta.order")) + "</a></div></div></div></article>";
  }

  function svcBlock() {
    return '<div class="svc-grid">' + (t("services.items") || []).map(function (s, k) {
      return '<div class="svc"><div><div class="t">' + esc(s.t) + '</div><div class="d">' + esc(s.d) + "</div></div>" +
        '<div class="pr num">' + esc(s.price) + ' <span style="font-family:var(--b);font-size:12px">' + esc(s.unit) + "</span></div>" +
        '<div class="svc-b"><button class="add" type="button" data-add="s' + k + '" data-k="s" data-n="' + esc(s.t) + '" data-p="' + esc(s.price) + '" data-u="' + esc(s.unit) + '">' + esc(t("cart.add")) + "</button>" +
        '<a href="' + wa(svcMsg(s)) + '" target="_blank" rel="noopener">' + esc(t("cta.svcOrder")) + "</a></div></div>";
    }).join("") + "</div>";
  }

  var R = {};
  R.home = function () {
    var cats = t("cats") || [], prods = t("products") || [], svcs = t("services.items") || [];
    var side = cats.map(function (c, i) {
      var n = c.id === "all" ? prods.length : prods.filter(function (p) { return p.cat === c.id; }).length;
      return '<button type="button" data-cat="' + esc(c.id) + '"' + (i === 0 ? ' class="on"' : "") + ">" + esc(c.label) + "<span>" + n + "</span></button>";
    }).join("");
    return '<section class="hero"><div class="wrap"><div class="hero-in"><div>' +
      '<span class="eyebrow">' + esc(t("hero.kicker")) + "</span><h1>" + t("hero.h1") + "</h1>" +
      '<p class="lead">' + esc(t("hero.lead")) + "</p>" +
      '<div class="hero-actions"><a class="btn" href="#catalogue">' + esc(t("cta.all")) + "</a>" +
      '<a class="btn btn-o" href="services.html">' + esc(t("cta.seeServices")) + "</a></div>" +
      '<p style="margin-top:16px;font-size:13.5px;color:var(--muted)">✓ ' + esc(t("hero.b1")) + " &nbsp;·&nbsp; ✓ " + esc(t("hero.b2")) + "</p></div>" +
      '<div class="svc-card"><div class="hd"><span>' + esc(t("hero.svcHd")) + "</span><span class=\"num\">" + esc(t("js.egp")) + "</span></div>" +
      svcs.slice(0, 4).map(function (s) {
        return '<div class="row"><span>' + esc(s.t) + "</span><b class=\"num\">" + esc(s.price) + "</b></div>";
      }).join("") + '<div class="ft">' + esc(t("hero.svcFt")) + "</div></div>" +
      "</div></div></section>" +
      '<div class="wrap"><div class="cat" id="catalogue"><aside class="side"><h3>' + esc(t("js.catH")) + '</h3><div class="side-list" id="sideList">' + side + "</div>" +
      '<p class="side-note">' + esc(t("js.catNote")) + "</p></aside>" +
      '<div><div class="main-head"><div class="search"><input id="q" type="search" placeholder="' + esc(t("home.searchPh")) + '" aria-label="' + esc(t("home.searchPh")) + '"><button type="button" id="qBtn">' + esc(t("home.searchBtn")) + "</button></div>" +
      '<span class="count" id="count">' + prods.length + " " + esc(t("js.results")) + "</span></div>" +
      '<div class="prods" id="grid">' + prods.map(card).join("") + '</div><p class="empty" id="empty">' + esc(t("js.noResults")) + "</p></div></div></div>" +
      '<section class="services"><div class="wrap"><h2>' + esc(t("services.h")) + '</h2><p class="s">' + esc(t("services.p")) + "</p>" + svcBlock() +
      '<p style="margin-top:18px;font-size:13.5px;color:#BCCDC4">' + esc(t("services.note")) + "</p></div></section>" +
      '<section class="wholesale"><div class="wrap"><div class="ws-in"><div><h2>' + esc(t("wholesale.h")) + "</h2><p style=\"margin-top:10px;font-size:15px;color:#3D463F\">" + esc(t("wholesale.p")) + "</p><ul>" +
      (t("wholesale.list") || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
      '<a class="btn btn-brick" href="' + wa(t("wholesale.msg")) + '" target="_blank" rel="noopener">' + esc(t("wholesale.cta")) + "</a></div></div></section>";
  };

  R.services = function () {
    return pageHead("services") + '<section style="padding:34px 0 46px"><div class="wrap">' + svcBlock() +
      '<p style="margin-top:18px;font-size:14px;color:var(--muted)">' + esc(t("services.note")) + "</p>" +
      '<div style="margin-top:26px;display:flex;gap:10px;flex-wrap:wrap">' +
      '<a class="btn" href="' + wa(t("js.waIntro")) + '" target="_blank" rel="noopener">' + esc(t("cta.wa")) + "</a>" +
      '<a class="btn btn-o" href="wholesale.html">' + esc(t("wholesale.h")) + "</a></div></div></section>" +
      '<section class="wholesale"><div class="wrap"><div class="ws-in"><div><h2>' + esc(t("wholesale.h")) + "</h2><p style=\"margin-top:10px;font-size:15px;color:#3D463F\">" + esc(t("wholesale.note")) + "</p></div>" +
      '<a class="btn btn-brick" href="' + wa(t("wholesale.msg")) + '" target="_blank" rel="noopener">' + esc(t("wholesale.cta")) + "</a></div></div></section>";
  };

  R.wholesale = function () {
    return pageHead("wholesale") + '<section style="padding:34px 0 46px"><div class="wrap" style="max-width:760px">' +
      '<ul style="padding-inline-start:18px;font-size:15.5px">' + (t("wholesale.list") || []).map(function (x) { return '<li style="margin:8px 0">' + esc(x) + "</li>"; }).join("") + "</ul>" +
      '<p style="margin-top:18px;font-size:14.5px;color:var(--muted)">' + esc(t("wholesale.note")) + "</p>" +
      '<div style="margin-top:24px;display:flex;gap:10px;flex-wrap:wrap">' +
      '<a class="btn btn-brick" href="' + wa(t("wholesale.msg")) + '" target="_blank" rel="noopener">' + esc(t("wholesale.cta")) + "</a>" +
      '<a class="btn btn-o" href="' + tel() + '">' + esc(t("cta.call")) + "</a></div></div></section>";
  };

  R.about = function () {
    return pageHead("about") + '<section style="padding:34px 0 46px"><div class="wrap" style="max-width:780px">' +
      '<p style="font-size:16.5px">' + esc(t("about.storyP")) + "</p>" +
      '<p style="margin-top:12px;color:var(--muted)">' + esc(t("about.storyP2")) + "</p>" +
      '<div class="prods" style="grid-template-columns:repeat(3,1fr);margin-top:26px">' + (t("about.vals") || []).map(function (v) {
        return '<div style="border:1px solid var(--line);border-radius:5px;padding:16px;background:#fff"><b style="font-family:var(--h);font-size:17px">' + esc(v.t) + '</b><p style="font-size:14px;color:var(--muted);margin-top:6px">' + esc(v.d) + "</p></div>";
      }).join("") + "</div></div></section>";
  };

  R.contact = function () {
    return pageHead("contact") + '<section style="padding:34px 0 46px"><div class="wrap" style="display:grid;grid-template-columns:1fr 1fr;gap:36px">' +
      "<div>" +
      '<div style="padding:14px 0;border-bottom:1px solid var(--line)"><small style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)">' + esc(t("contact.addrH")) + '</small><b style="display:block;margin-top:5px;font-size:16.5px">' + esc(t("contact.addr")) + '</b><p style="font-size:13.5px;color:var(--muted);margin-top:4px">' + esc(t("contact.addrNote")) + "</p></div>" +
      '<div style="padding:14px 0;border-bottom:1px solid var(--line)"><small style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)">' + esc(t("contact.phoneH")) + '</small><b style="display:block;margin-top:5px;font-size:16.5px"><a class="num" dir="ltr" href="' + tel() + '">' + esc(C.phone || "") + "</a></b>" +
      '<p style="font-size:13.5px;color:var(--muted);margin-top:4px">' + esc(t("contact.phoneNote")) + "</p></div>" +
      '<div style="padding:14px 0;border-bottom:1px solid var(--line)"><small style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)">' + esc(t("contact.hoursH")) + "</small>" +
      (t("contact.hours") || []).map(function (h) { return '<div style="display:flex;justify-content:space-between;max-width:340px;font-size:14.5px;padding:4px 0"><span>' + esc(h.d) + "</span><b>" + esc(h.t) + "</b></div>"; }).join("") + "</div>" +
      '<div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap"><a class="btn btn-brick" href="' + wa(t("js.waIntro")) + '" target="_blank" rel="noopener">' + esc(t("cta.wa")) + "</a>" +
      '<a class="btn btn-o" href="' + tel() + '">' + esc(t("cta.call")) + "</a></div></div>" +
      "<div><h2 style=\"font-size:20px;margin-bottom:8px\">" + esc(t("contact.faqH")) + "</h2>" +
      (t("contact.faq") || []).map(function (f) {
        return '<div style="padding:13px 0;border-bottom:1px solid var(--line)"><b style="font-family:var(--h);font-size:16px">' + esc(f.q) + '</b><p style="font-size:14px;color:var(--muted);margin-top:4px">' + esc(f.a) + "</p></div>";
      }).join("") + "</div></div></section>";
  };

  function wire() {
    var side = document.getElementById("sideList"), grid = document.getElementById("grid");
    var empty = document.getElementById("empty"), cnt = document.getElementById("count");
    var q = document.getElementById("q"), qb = document.getElementById("qBtn");
    if (!grid) return;
    var cur = "all";
    function apply() {
      var term = (q && q.value || "").trim().toLowerCase(), shown = 0;
      Array.prototype.forEach.call(grid.querySelectorAll(".p"), function (el) {
        var ok = (cur === "all" || el.getAttribute("data-cat") === cur) && (!term || (el.getAttribute("data-name") || "").indexOf(term) > -1);
        el.style.display = ok ? "" : "none"; if (ok) shown++;
      });
      if (empty) empty.style.display = shown ? "none" : "block";
      if (cnt) cnt.textContent = shown + " " + t("js.results");
    }
    if (side) side.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]"); if (!b) return;
      cur = b.getAttribute("data-cat");
      Array.prototype.forEach.call(side.querySelectorAll("button"), function (x) { x.classList.toggle("on", x === b); });
      apply();
    });
    if (q) q.addEventListener("input", apply);
    if (qb) qb.addEventListener("click", apply);
    apply();
  }

  function load() {
    fetch("content/" + lang + ".json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
      data = d;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.title = t("meta.title");
      var m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", t("meta.desc"));
      chrome();
      cartShell();
      var host = document.querySelector("[data-render]");
      var key = host ? host.getAttribute("data-render") : page;
      if (R[key]) host.innerHTML = R[key]();
      if (key === "home") wire();
    }).catch(function (e) { console.error(e); });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]");
    if (a) { e.preventDefault(); cartAdd(a.getAttribute("data-add"), a.getAttribute("data-k") || "p", a.getAttribute("data-n"), a.getAttribute("data-p"), a.getAttribute("data-u")); return; }
    var q = e.target.closest("[data-q]");
    if (q) { e.preventDefault(); cartQty(q.getAttribute("data-id"), parseInt(q.getAttribute("data-q"), 10)); return; }
    var r = e.target.closest("[data-rm]");
    if (r) { e.preventDefault(); cartRemove(r.getAttribute("data-rm")); return; }
    if (e.target.closest("#cartBtn")) { e.preventDefault(); cartOpen(); return; }
    if (e.target.closest("#cartClose") || e.target.closest("#cartOv")) { e.preventDefault(); cartOpen(false); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") cartOpen(false); });

  load();
})();
