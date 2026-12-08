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
    notebook: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="8" y="5" width="24" height="30" rx="3" fill="#14392E"/><rect x="12" y="8" width="17" height="24" rx="2" fill="#FBF7EE"/><rect x="15" y="13" width="11" height="1.8" rx=".9" fill="#B4553A"/><rect x="15" y="18" width="8" height="1.8" rx=".9" fill="#D6E4DC"/><rect x="15" y="23" width="10" height="1.8" rx=".9" fill="#D6E4DC"/><rect x="8" y="5" width="4" height="30" fill="#0F2E24"/></svg>',
    pen: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M25 6l9 9-17 17-9-9z" fill="#B4553A"/><path d="M25 6l9 9-4 4-9-9z" fill="#8E3F27"/><path d="M8 23l9 9-11 2z" fill="#14392E"/><rect x="14" y="24" width="8" height="2" rx="1" fill="#FBF7EE" transform="rotate(45 18 25)"/></svg>',
    colors: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="16" width="30" height="15" rx="3" fill="#14392E"/><rect x="10" y="7" width="5" height="14" rx="2" fill="#B4553A"/><rect x="18" y="5" width="5" height="16" rx="2" fill="#F2CBA9"/><rect x="26" y="8" width="5" height="13" rx="2" fill="#D6E4DC"/><rect x="5" y="24" width="30" height="3" fill="#0F2E24"/></svg>',
    ruler: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="15" width="32" height="10" rx="2" fill="#F2CBA9"/><rect x="9" y="15" width="1.8" height="5" fill="#14392E"/><rect x="15" y="15" width="1.8" height="7" fill="#14392E"/><rect x="21" y="15" width="1.8" height="5" fill="#14392E"/><rect x="27" y="15" width="1.8" height="7" fill="#14392E"/><rect x="4" y="15" width="32" height="2" fill="#B4553A"/></svg>',
    scissors: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="11" cy="29" r="4.5" fill="none" stroke="#14392E" stroke-width="3"/><circle cx="11" cy="11" r="4.5" fill="none" stroke="#14392E" stroke-width="3"/><path d="M15 26L33 8M15 14l18 18" stroke="#B4553A" stroke-width="3" stroke-linecap="round"/></svg>',
    eraser: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="9" y="14" width="22" height="13" rx="3" fill="#B4553A" transform="rotate(-18 20 20)"/><rect x="9" y="14" width="9" height="13" rx="3" fill="#F2CBA9" transform="rotate(-18 20 20)"/></svg>',
    folder: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 10h12l3 4h17v20H4z" fill="#14392E"/><path d="M8 17h24v13H8z" fill="#FBF7EE"/><rect x="12" y="21" width="16" height="1.8" rx=".9" fill="#B4553A"/><rect x="12" y="25" width="11" height="1.8" rx=".9" fill="#D6E4DC"/></svg>',
    pouch: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 13h24l-2 22H10z" fill="#B4553A"/><path d="M8 13h24l-.5 6H8.5z" fill="#8E3F27"/><rect x="15" y="4" width="10" height="9" rx="3" fill="none" stroke="#14392E" stroke-width="2.4"/></svg>',
    paper: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="4" width="26" height="32" rx="2" fill="#FBF7EE" stroke="#E4DCCB"/><rect x="12" y="11" width="16" height="2" rx="1" fill="#14392E"/><rect x="12" y="17" width="16" height="2" rx="1" fill="#D6E4DC"/><rect x="12" y="23" width="10" height="2" rx="1" fill="#D6E4DC"/><path d="M33 4v9h-9z" fill="#B4553A"/></svg>',
    stapler: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 24h30v6H5z" fill="#0F2E24"/><path d="M8 22l7-11h19l-3 11z" fill="#14392E"/><rect x="14" y="15" width="12" height="2.4" rx="1.2" fill="#F2CBA9"/></svg>',
    clip: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M14 26V13a6 6 0 0 1 12 0v14a4 4 0 0 1-8 0V16" fill="none" stroke="#B4553A" stroke-width="3.4" stroke-linecap="round"/></svg>',
    envelope: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="10" width="32" height="20" rx="2" fill="#FBF7EE" stroke="#E4DCCB"/><path d="M4 11l16 11 16-11" fill="none" stroke="#14392E" stroke-width="2.6" stroke-linejoin="round"/><rect x="4" y="10" width="32" height="3" fill="#B4553A"/></svg>',
    marker: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M16 31V17l8-9 7 6-8 9v8z" fill="#14392E"/><path d="M16 31h9v4h-9z" fill="#B4553A"/><path d="M24 8l7 6-3 3-7-6z" fill="#F2CBA9"/></svg>',
    pencil: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M28 5l7 7-20 20-9 2 2-9z" fill="#B4553A"/><path d="M28 5l7 7-4 4-7-7z" fill="#F2CBA9"/><path d="M6 34l2-9 9 9z" fill="#14392E"/><rect x="20" y="18" width="8" height="2.4" rx="1.2" fill="#FBF7EE" transform="rotate(-45 24 19)"/></svg>',
    stack: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="24" width="28" height="8" rx="2" fill="#0F2E24"/><rect x="9" y="17" width="28" height="8" rx="2" fill="#B4553A"/><rect x="5" y="10" width="26" height="8" rx="2" fill="#FBF7EE" stroke="#E4DCCB"/><rect x="9" y="13" width="12" height="1.6" rx=".8" fill="#14392E"/></svg>',
    dictionary: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="6" width="26" height="29" rx="3" fill="#0F2E24"/><rect x="11" y="6" width="18" height="29" fill="#FBF7EE"/><path d="M15 12h10M15 17h10M15 22h6" stroke="#B4553A" stroke-width="1.8" stroke-linecap="round"/><rect x="7" y="6" width="4" height="29" fill="#14392E"/><path d="M27 6v9l-3-2-3 2V6z" fill="#B4553A"/></svg>',
    atlas: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="5" width="28" height="30" rx="3" fill="#14392E"/><circle cx="20" cy="20" r="9" fill="#D6E4DC"/><path d="M11 20h18M20 11c4 5 4 13 0 18M20 11c-4 5-4 13 0 18" stroke="#14392E" stroke-width="1.4" fill="none"/><rect x="6" y="5" width="3" height="30" fill="#0F2E24"/></svg>',
    papers: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="10" y="8" width="24" height="28" rx="2" fill="#E7DCC7"/><rect x="7" y="5" width="24" height="28" rx="2" fill="#FBF7EE" stroke="#E4DCCB"/><path d="M12 13h14M12 18h14M12 23h9" stroke="#14392E" stroke-width="1.6" stroke-linecap="round"/><circle cx="28" cy="27" r="4" fill="#B4553A"/></svg>',
    file: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 12h11l3 4h16v18H5z" fill="#B4553A"/><rect x="12" y="9" width="18" height="10" rx="2" fill="#FBF7EE" stroke="#E4DCCB"/><rect x="15" y="12" width="10" height="1.6" rx=".8" fill="#14392E"/></svg>',
    book: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 8h11a4 4 0 0 1 3 1.6A4 4 0 0 1 23 8h11v25H23a4 4 0 0 0-3 1.5A4 4 0 0 0 17 33H6z" fill="#14392E"/><path d="M9 12h8v17H9z" fill="#FBF7EE"/><path d="M23 12h8v17h-8z" fill="#FBF7EE"/><rect x="11" y="16" width="4" height="1.6" fill="#B4553A"/><rect x="25" y="16" width="4" height="1.6" fill="#B4553A"/></svg>'
  };
  function ic(a) { return ART[a] || ART.notebook; }
  var VIS = '<svg class="vis-art" viewBox="0 0 520 296" role="img" aria-label="مكتبة دريم">' +
    '<rect width="520" height="340" rx="10" fill="#F6EFE1"/>' +
    '<circle cx="420" cy="72" r="86" fill="#D6E4DC" opacity=".55"/>' +
    '<rect x="0" y="252" width="520" height="44" fill="#E7DCC7"/>' +
    '<rect x="54" y="196" width="188" height="26" rx="6" fill="#14392E"/>' +
    '<rect x="66" y="170" width="164" height="26" rx="6" fill="#B4553A"/>' +
    '<rect x="58" y="144" width="180" height="26" rx="6" fill="#0F2E24"/>' +
    '<rect x="86" y="96" width="124" height="48" rx="6" fill="#FBF7EE" stroke="#E4DCCB" stroke-width="2"/>' +
    '<rect x="98" y="110" width="86" height="6" rx="3" fill="#14392E"/>' +
    '<rect x="98" y="122" width="58" height="6" rx="3" fill="#B4553A"/>' +
    '<rect x="286" y="120" width="150" height="102" rx="10" fill="#FFFDF9" stroke="#E4DCCB" stroke-width="2"/>' +
    '<rect x="304" y="140" width="86" height="7" rx="3.5" fill="#14392E"/>' +
    '<rect x="304" y="156" width="114" height="6" rx="3" fill="#D6E4DC"/>' +
    '<rect x="304" y="170" width="98" height="6" rx="3" fill="#D6E4DC"/>' +
    '<rect x="304" y="190" width="52" height="16" rx="8" fill="#B4553A"/>' +
    '<g transform="translate(352 40) rotate(7)"><rect width="128" height="44" rx="10" fill="#14392E"/><text x="64" y="28" text-anchor="middle" font-family="PlexAr,sans-serif" font-size="15" fill="#F2CBA9">أسعار معلنة</text></g>' +
    "</svg>";
  var TRUST = [
    { i: '<svg viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>', a: "طلبات المدارس والشركات", b: "بالكمية على واتساب" },
    { i: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/></svg>', a: "طلب واحد لكل الأصناف", b: "بدل رسالة لكل منتج" },
    { i: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M6 15h4"/></svg>', a: "الطلب على واتساب", b: "من غير تسجيل حساب" }
  ].map(function (x) { return '<div><span class="ic">' + x.i + '</span><span><b>' + x.a + '</b><small>' + x.b + "</small></span></div>"; }).join("");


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
    return String(Math.round(n * 100) / 100);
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
        '<div class="top-end"><a class="tel num phn" dir="ltr" href="' + tel() + '">' + esc(C.phone || "") + "</a>" +
        '<button class="cartbtn" type="button" id="cartBtn" aria-label="' + esc(t("cart.h")) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1.2 10.5a2 2 0 0 1-2 1.5H9.2a2 2 0 0 1-2-1.5z"/><path d="M9 7V5.5a3 3 0 0 1 6 0V7"/></svg><span class="badge num hide" id="cartCount">0</span></button>' +
        '<button class="lang" type="button" id="langBtn">' + (lang === "ar" ? "EN" : "ع") + "</button></div></div>";
      var lb = document.getElementById("langBtn");
      if (lb) lb.addEventListener("click", function () { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem(LK, lang); load(); });
    }
    var foot = document.getElementById("site-foot");
    if (foot) {
      foot.innerHTML = '<div class="wrap"><div class="cols">' +
        '<div><b style="font-family:var(--h);font-size:21px;color:var(--cream)">' + esc(t("brand.nameAr")) + "</b>" +
        '<p class="about">' + esc(t("foot.about")) + "</p>" +
        '<span class="demo-tag">' + esc(t("foot.demo")) + "</span>" + '<p class="demo-line">' + esc(t("foot.demoNote")) + "</p></div>" +
        '<div><h4>' + esc(t("foot.linksH")) + "</h4>" + NAV.map(function (k) { return '<a href="' + href(k) + '">' + esc(t("nav." + k)) + "</a>"; }).join("") +
        '<a href="case-study.html">' + (lang === "ar" ? "دراسة الحالة" : "Case study") + "</a></div>" +
        '<div><h4>' + esc(t("services.h")) + "</h4>" + (t("services.items") || []).slice(0, 4).map(function (x) {
          return '<a href="services.html">' + esc(x.t) + "</a>";
        }).join("") + "</div>" +
        '<div><h4>' + esc(t("foot.contactH")) + "</h4>" +
        '<a class="num phn" dir="ltr" href="' + tel() + '">' + esc(C.phone || "") + "</a>" +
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
      '<div class="pf"><span class="pr num">' + esc(p.price) + "<small>" + esc(t("js.egp")) + "</small>" + (p.old ? " <s>" + esc(p.old) + "</s>" : "") + "</span>" +
      '<div class="pf-b"><button class="add" type="button" data-add="p' + i + '" data-k="p" data-n="' + esc(p.name) + '" data-p="' + esc(p.price) + '" data-u="' + esc(p.unit) + '">' + esc(t("cart.add")) + "</button>" +
      '<a class="ord" href="' + wa(orderMsg(p)) + '" target="_blank" rel="noopener">' + esc(t("cta.order")) + "</a></div></div></div></article>";
  }

  function svcBlock() {
    return '<div class="svc-grid">' + (t("services.items") || []).map(function (s, k) {
      return '<div class="svc"><div class="svc-top"><div class="t">' + esc(s.t) + '</div><div class="d">' + esc(s.d) + "</div></div>" +
        '<div class="svc-f"><div class="pr num">' + esc(s.price) + " <span>" + esc(s.unit) + "</span></div>" +
        '<div class="svc-b"><button class="add" type="button" data-add="s' + k + '" data-k="s" data-n="' + esc(s.t) + '" data-p="' + esc(s.price) + '" data-u="' + esc(s.unit) + '">' + esc(t("cart.add")) + "</button>" +
        '<a href="' + wa(svcMsg(s)) + '" target="_blank" rel="noopener">' + esc(t("cta.svcOrder")) + "</a></div></div></div>";
    }).join("") + "</div>";
  }


  function calcSection() {
    var sizes = t("calc.opts") || [], binds = t("calc.binds") || [];
    function opts(list, id) {
      return '<div class="calc-opts" id="' + id + '">' + list.map(function (o, i) {
        return '<button type="button" data-rate="' + o.rate + '" data-label="' + esc(o.label) + '"' + (i === 0 ? ' class="on"' : "") + ">" + esc(o.label) + "</button>";
      }).join("") + "</div>";
    }
    return '<section class="calc" id="calc" data-msg-hdr="' + esc(t("calc.msgHdr")) + '" data-size-l="' + esc(t("calc.sizeL")) + '" data-bind-l="' + esc(t("calc.bindL")) + '" data-total-l="' + esc(t("calc.totalL")) + '" data-unit="' + esc(t("calc.unit")) + '"><div class="wrap"><div class="calc-in">' +
      '<div class="calc-hd"><span class="eyebrow">' + esc(t("calc.kicker")) + "</span><h2>" + esc(t("calc.h")) + "</h2><p>" + esc(t("calc.p")) + "</p></div>" +
      '<div class="calc-bd">' +
      '<label class="calc-f"><span class="calc-l">' + esc(t("calc.copiesL")) + '<b class="num" id="pcCopiesOut">60</b></span>' +
      '<input type="range" id="pcCopies" min="1" max="400" step="1" value="60" aria-label="' + esc(t("calc.copiesL")) + '"></label>' +
      '<div class="calc-f"><span class="calc-l">' + esc(t("calc.sizeL")) + "</span>" + opts(sizes, "pcSize") + "</div>" +
      '<div class="calc-f"><span class="calc-l">' + esc(t("calc.bindL")) + "</span>" + opts(binds, "pcBind") + "</div>" +
      '<div class="calc-out"><span>' + esc(t("calc.totalL")) + '</span><b class="num" id="pcTotal">60</b><small>' + esc(t("calc.unit")) + "</small></div>" +
      '<a class="btn btn-brick calc-cta" id="pcCta" href="#" target="_blank" rel="noopener">' + esc(t("calc.cta")) + "</a>" +
      '<p class="calc-note">' + esc(t("calc.note")) + "</p>" +
      "</div></div></div></section>";
  }
  var R = {};
  R.home = function () {
    var cats = t("cats") || [], prods = t("products") || [], svcs = t("services.items") || [];
    var side = cats.map(function (c, i) {
      var n = c.id === "all" ? prods.length : prods.filter(function (p) { return p.cat === c.id; }).length;
      return '<button type="button" data-cat="' + esc(c.id) + '"' + (i === 0 ? ' class="on"' : "") + ">" + esc(c.label) + "<span>" + n + "</span></button>";
    }).join("");
    return '<section class="hero"><div class="wrap"><div class="hero-in"><div>' +
      '<span class="hero-top"><span class="eyebrow">' + esc(t("hero.kicker")) + '</span><span class="demo-badge">' + esc(t("hero.demoBadge")) + "</span></span><h1>" + t("hero.h1") + "</h1>" +
      '<p class="lead">' + esc(t("hero.lead")) + "</p>" +
      '<div class="hero-actions"><a class="btn" href="#catalogue">' + esc(t("cta.all")) + "</a>" +
      '<a class="btn btn-o" href="services.html">' + esc(t("cta.seeServices")) + "</a></div>" +
      '<div class="hero-points"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>' + esc(t("hero.b1")) + "</span>" +
      '<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>' + esc(t("hero.b2")) + "</span></div></div>" +
      '<div class="hero-vis"><div class="vis-card">' + VIS + "</div>" +
      '<div class="svc-card"><div class="hd"><span>' + esc(t("hero.svcHd")) + "</span><span class=\"num\">" + esc(t("js.egp")) + "</span></div>" +
      svcs.slice(0, 4).map(function (s) {
        return '<div class="row"><span>' + esc(s.t) + "</span><b class=\"num\">" + esc(s.price) + "</b></div>";
      }).join("") + '<div class="ft">' + esc(t("hero.svcFt")) + "</div></div></div>" +
      "</div></div></section>" +
      '<section class="trust"><div class="wrap">' + TRUST + "</div></section>" +
      calcSection() + '<div class="wrap"><div class="cat" id="catalogue"><aside class="side"><h3>' + esc(t("js.catH")) + '</h3><div class="side-list" id="sideList">' + side + "</div>" +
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
      '<div style="padding:14px 0;border-bottom:1px solid var(--line)"><small style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)">' + esc(t("contact.phoneH")) + '</small><b style="display:block;margin-top:5px;font-size:16.5px"><a class="num phn" dir="ltr" href="' + tel() + '">' + esc(C.phone || "") + "</a></b>" +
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

/* ================= PRO layer: reveal, count-up, print calculator ================= */
(function () {
  "use strict";
  var C = window.CONFIG || {};
  var RM = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var STAG = ".p,.svc,.trust .wrap>div,.calc-opts button";
  var CNT = ".svc-card .row b";

  function toNum(v) {
    return parseFloat(String(v).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/[^0-9.]/g, "")) || 0;
  }
  function animNum(el, to) {
    if (!el) return;
    if (RM) { el.textContent = to; return; }
    var from = toNum(el.textContent);
    if (from === to) { el.textContent = to; return; }
    var t0 = performance.now(), D = 520;
    el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    function step(now) {
      var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e).toLocaleString("en-US");
      if (k < 1) requestAnimationFrame(step); else el.textContent = to.toLocaleString("en-US");
    }
    requestAnimationFrame(step);
  }
  function countUp(el) {
    if (el.__c) return; el.__c = 1;
    var raw = el.textContent.trim();
    var m = raw.match(/^([^0-9٠-٩]*)([0-9٠-٩][0-9٠-٩,.]*)([^0-9]*)$/);
    if (!m) return;
    var pre = m[1], digits = m[2], suf = m[3], target = toNum(digits);
    if (!isFinite(target) || target <= 0) return;
    if (RM) { el.textContent = raw; return; }
    var dec = (digits.split(".")[1] || "").length, t0 = performance.now(), D = 900;
    function step(now) {
      var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3), v = target * e;
      el.textContent = pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-US")) + suf;
      if (k < 1) requestAnimationFrame(step); else el.textContent = raw;
    }
    el.textContent = pre + (dec ? (0).toFixed(dec) : "0") + suf;
    requestAnimationFrame(step);
  }

  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return;
      if (en.target.hasAttribute("data-cnt")) countUp(en.target);
      else en.target.classList.add("in");
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }) : null;

  function watch(el) {
    if (!io) { el.classList.add("in"); if (el.hasAttribute("data-cnt")) countUp(el); return; }
    io.observe(el);
  }
  var busy = false;
  function enhance() {
    if (busy) return; busy = true;
    var root = document.querySelector("[data-render]") || document.body;
    if (root) {
      Array.prototype.forEach.call(root.querySelectorAll("section,.strip,.stats,.trustbar"), function (s) {
        if (s.classList.contains("reveal") || s.closest(".hero")) return;
        s.classList.add("reveal"); watch(s);
      });
      Array.prototype.forEach.call(root.querySelectorAll(STAG), function (el) {
        if (el.classList.contains("reveal")) return;
        var sibs = el.parentNode ? el.parentNode.children : [], idx = Array.prototype.indexOf.call(sibs, el);
        el.classList.add("reveal");
        el.style.setProperty("--d", Math.min(idx, 6) * 70 + "ms");
        watch(el);
      });
      Array.prototype.forEach.call(root.querySelectorAll(CNT), function (el) {
        if (el.hasAttribute("data-cnt")) return;
        el.setAttribute("data-cnt", "1"); watch(el);
      });
    }
    busy = false;
  }

  /* ---- print + binding calculator ---- */
  function waLink(x) { return "https://wa.me/" + (C.whatsapp || "") + "?text=" + encodeURIComponent(x); }
  function lab(box, k) { return box.getAttribute("data-" + k) || ""; }
  function calc() {
    var box = document.getElementById("calc");
    if (!box || box.__w) return;
    box.__w = 1;
    var st = { copies: 60, size: null, bind: null };
    var inp = document.getElementById("pcCopies"), out = document.getElementById("pcCopiesOut");
    var tot = document.getElementById("pcTotal"), cta = document.getElementById("pcCta");
    function picked(sel) {
      var b = box.querySelector(sel + " button.on");
      return b ? { rate: parseFloat(b.getAttribute("data-rate")) || 0, label: b.getAttribute("data-label") || "" } : { rate: 0, label: "" };
    }
    function render(anim) {
      st.size = picked("#pcSize"); st.bind = picked("#pcBind");
      var printCost = st.copies * st.size.rate, total = printCost + st.bind.rate;
      if (anim) animNum(tot, total); else tot.textContent = total.toLocaleString("en-US");
      if (out) out.textContent = st.copies;
      var c = lab(box, "msg-hdr") + "\n" +
        "• " + lab(box, "size-l") + ": " + st.size.label + " × " + st.copies + " = " + printCost + " " + lab(box, "unit") + "\n" +
        "• " + lab(box, "bind-l") + ": " + st.bind.label + (st.bind.rate ? " (+" + st.bind.rate + ")" : "") + "\n" +
        lab(box, "total-l") + ": " + total + " " + lab(box, "unit");
      if (cta) cta.href = waLink(c);
    }
    if (inp) inp.addEventListener("input", function () { st.copies = parseInt(inp.value, 10) || 1; render(true); });
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".calc-opts button");
      if (!b) return;
      var grp = b.parentNode;
      Array.prototype.forEach.call(grp.children, function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      render(true);
    });
    render(false);
  }

  function boot() {
    var host = document.querySelector("[data-render]");
    if (host && !host.__mo) {
      host.__mo = 1;
      new MutationObserver(function () { setTimeout(function () { enhance(); calc(); }, 60); }).observe(host, { childList: true });
    }
    enhance(); calc();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  /* the renderer fetches JSON then paints: hook the fetch resolution too */
  var iv = setInterval(function () {
    var host = document.querySelector("[data-render]");
    if (host && host.children.length) { clearInterval(iv); boot(); }
  }, 80);
})();
