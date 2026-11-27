/* ===== Composant de partage (prescription ou code promo) =====
   Feuille native du téléphone + canaux dédiés (WhatsApp, SMS, e-mail, copie)
   + QR code avec le logo de la marque au centre.
   Dépend de qr.js (qrcode-generator, embarqué). */
(function(){
  "use strict";

  var CSS = ''
  + '.shr-ov{position:absolute;inset:0;background:rgba(10,10,15,.45);z-index:300;opacity:0;pointer-events:none;transition:opacity .25s ease}'
  + '.shr-ov.open{opacity:1;pointer-events:auto}'
  + '.shr{position:absolute;left:0;right:0;bottom:0;z-index:301;background:var(--surface,#fff);border-radius:26px 26px 0 0;'
  + 'transform:translateY(105%);transition:transform .32s cubic-bezier(.2,.8,.2,1);max-height:88%;display:flex;flex-direction:column;'
  + 'padding:10px 20px max(22px, env(safe-area-inset-bottom));font-family:Inter,"Segoe UI",Arial,sans-serif}'
  + '.shr.open{transform:translateY(0)}'
  + '.shr-grab{width:40px;height:5px;border-radius:9px;background:var(--border,#ECECEF);margin:0 auto 14px;flex-shrink:0}'
  + '.shr-body{overflow-y:auto;scrollbar-width:none}.shr-body::-webkit-scrollbar{display:none}'
  + '.shr-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}'
  + '.shr-x{width:36px;height:36px;border-radius:12px;border:none;background:var(--field,#F4F4F6);color:var(--text-2,#55555E);font-size:14px;font-weight:700;cursor:pointer;flex-shrink:0}'
  + '.shr-t{font-family:Outfit,sans-serif;font-weight:700;font-size:18px;color:var(--text-1,#0E0E12)}'
  + '.shr-s{font-weight:500;font-size:12.5px;color:var(--text-3,#9B9BA4);margin:2px 0 14px}'
  + '.shr-seg{display:flex;background:var(--field,#F4F4F6);border-radius:12px;padding:3px;margin-bottom:14px}'
  + '.shr-seg button{flex:1;border:none;background:transparent;font:600 13px Inter,sans-serif;color:var(--text-2,#55555E);padding:9px 0;border-radius:10px;cursor:pointer}'
  + '.shr-seg button.on{background:var(--surface,#fff);color:var(--text-1,#0E0E12);box-shadow:0 2px 8px rgba(0,0,0,.08)}'
  + '.shr-msg{background:var(--field,#F4F4F6);border-radius:16px;padding:13px 14px;margin-bottom:14px}'
  + '.shr-msg .lb{font-weight:700;font-size:10.5px;letter-spacing:.06em;color:var(--text-3,#9B9BA4);margin-bottom:6px}'
  + '.shr-msg .tx{font-weight:500;font-size:13px;line-height:1.5;color:var(--text-1,#0E0E12);white-space:pre-line;word-break:break-word}'
  + '.shr-msg .tx b{color:var(--accent,#0093E5);font-weight:600}'
  + '.shr-native{width:100%;border:none;border-radius:16px;background:var(--accent,#0093E5);color:#fff;font:700 15px Outfit,sans-serif;'
  + 'padding:15px 0;cursor:pointer;box-shadow:0 10px 24px var(--accent-glow,rgba(0,147,229,.32));margin-bottom:14px;display:flex;align-items:center;justify-content:center;gap:8px}'
  + '.shr-native:active{transform:scale(.98)}'
  + '.shr-or{display:flex;align-items:center;gap:10px;font-weight:600;font-size:11px;letter-spacing:.06em;color:var(--text-3,#9B9BA4);margin-bottom:12px}'
  + '.shr-or:before,.shr-or:after{content:"";flex:1;height:1px;background:var(--border,#ECECEF)}'
  + '.shr-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}'
  + '.shr-ch{display:flex;flex-direction:column;align-items:center;gap:7px;border:none;background:transparent;cursor:pointer;padding:4px 0;'
  + 'font:600 11.5px Inter,sans-serif;color:var(--text-2,#55555E)}'
  + '.shr-ch .ic{width:54px;height:54px;border-radius:17px;display:flex;align-items:center;justify-content:center}'
  + '.shr-ch .ic svg{width:25px;height:25px}'
  + '.shr-ch:active .ic{transform:scale(.94)}'
  + '.shr-qr{display:flex;flex-direction:column;align-items:center}'
  + '.shr-qrbox{position:relative;background:#fff;border-radius:22px;padding:16px;border:1px solid var(--border,#ECECEF);width:236px;height:236px}'
  + '.shr-qrbox svg{width:100%;height:100%;display:block}'
  + '.shr-qrlogo{position:absolute;left:50%;top:50%;width:52px;height:52px;transform:translate(-50%,-50%);border-radius:13px;'
  + 'background:#fff;border:2px solid #fff;display:flex;align-items:center;justify-content:center;overflow:hidden}'
  + '.shr-qrlogo img{border-radius:9px}'
  + '.shr-url{font-weight:600;font-size:12.5px;color:var(--text-2,#55555E);margin:12px 0 4px;text-align:center;word-break:break-all}'
  + '.shr-hint{font-weight:500;font-size:12px;color:var(--text-3,#9B9BA4);text-align:center;margin-bottom:14px;line-height:1.45}'
  + '.shr-row{display:flex;gap:10px;width:100%}'
  + '.shr-btn{flex:1;border-radius:14px;border:1.5px solid var(--border,#ECECEF);background:var(--surface,#fff);color:var(--text-1,#0E0E12);'
  + 'font:600 13.5px Inter,sans-serif;padding:13px 0;cursor:pointer}'
  + '.shr-btn.pri{background:var(--accent,#0093E5);border-color:var(--accent,#0093E5);color:#fff}'
  + 'html.dark .shr-qrbox{border-color:transparent}';

  var LOGO = '<img src="img/nm-squad-icon.png" alt="" style="width:100%;height:100%;display:block">';

  var IC = {
    wa:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2.2A9.7 9.7 0 0 0 3.7 16.9L2.3 21.7l4.9-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.6c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 19.8zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.4-.4z"/></svg>',
    sms:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.7 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/></svg>',
    mail:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>',
    copy:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>',
    share:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>'
  };

  var cur = null, mode = "send", built = false;

  function el(id){ return document.getElementById(id); }
  function say(m){ if(typeof window.toast === "function"){ window.toast(m); } }

  function build(){
    if(built){ return; }
    built = true;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    var host = document.querySelector(".app") || document.body;
    var ov = document.createElement("div"); ov.className = "shr-ov"; ov.id = "shrOv"; ov.onclick = close;
    var sh = document.createElement("div"); sh.className = "shr"; sh.id = "shr";
    sh.innerHTML = '<div class="shr-grab"></div><div class="shr-body">'
      + '<div class="shr-head"><div><div class="shr-t" id="shrT"></div><div class="shr-s" id="shrS"></div></div>'
      + '<button class="shr-x" id="shrX" aria-label="Fermer">✕</button></div>'
      + '<div class="shr-seg"><button id="shrSegSend" class="on">Envoyer</button><button id="shrSegQr">QR code</button></div>'
      + '<div id="shrSend">'
      +   '<div class="shr-msg"><div class="lb">MESSAGE ENVOYÉ</div><div class="tx" id="shrMsg"></div></div>'
      +   '<button class="shr-native" id="shrNative">' + IC.share + ' Partager…</button>'
      +   '<div class="shr-or">OU DIRECTEMENT</div>'
      +   '<div class="shr-grid">'
      +     '<button class="shr-ch" data-ch="wa"><div class="ic" style="background:#25D366">' + IC.wa + '</div>WhatsApp</button>'
      +     '<button class="shr-ch" data-ch="sms"><div class="ic" style="background:#34C759">' + IC.sms + '</div>SMS</button>'
      +     '<button class="shr-ch" data-ch="mail"><div class="ic" style="background:#3B82F6">' + IC.mail + '</div>E-mail</button>'
      +     '<button class="shr-ch" data-ch="copy"><div class="ic" style="background:#55555E">' + IC.copy + '</div>Copier</button>'
      +   '</div>'
      + '</div>'
      + '<div id="shrQr" class="shr-qr" style="display:none">'
      +   '<div class="shr-qrbox"><div id="shrQrSvg"></div><div class="shr-qrlogo" id="shrQrLogo">' + LOGO + '</div></div>'
      +   '<div class="shr-url" id="shrUrl"></div>'
      +   '<div class="shr-hint" id="shrHint">Faites-le scanner en rendez-vous, ou imprimez-le pour votre cabinet.</div>'
      +   '<div class="shr-row"><button class="shr-btn" id="shrDl">Télécharger</button><button class="shr-btn pri" id="shrQrShare">Partager le QR</button></div>'
      + '</div>'
      + '</div>';
    host.appendChild(ov); host.appendChild(sh);

    el("shrX").onclick = close;
    el("shrSegSend").onclick = function(){ setMode("send"); };
    el("shrSegQr").onclick = function(){ setMode("qr"); };
    el("shrNative").onclick = nativeShare;
    el("shrDl").onclick = download;
    el("shrQrShare").onclick = nativeShare;
    Array.prototype.forEach.call(sh.querySelectorAll(".shr-ch"), function(b){
      b.onclick = function(){ channel(b.getAttribute("data-ch")); };
    });
  }

  function fullUrl(){ return "https://" + cur.url; }
  function text(){ return cur.message + "\n" + fullUrl(); }

  function setMode(m){
    mode = m;
    el("shrSegSend").classList.toggle("on", m === "send");
    el("shrSegQr").classList.toggle("on", m === "qr");
    el("shrSend").style.display = m === "send" ? "block" : "none";
    el("shrQr").style.display = m === "qr" ? "flex" : "none";
    if(m === "qr"){ drawQr(); }
  }

  function drawQr(){
    if(typeof window.qrcode !== "function"){ el("shrQrSvg").textContent = "QR indisponible"; return; }
    var q = window.qrcode(0, "Q");
    q.addData(fullUrl());
    q.make();
    var n = q.getModuleCount(), r = "";
    for(var y = 0; y < n; y++){
      for(var x = 0; x < n; x++){
        if(q.isDark(y, x)){ r += "M" + x + " " + y + "h1v1h-1z"; }
      }
    }
    el("shrQrSvg").innerHTML = '<svg viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges"><path d="' + r + '" fill="#0E0E12"/></svg>';
    var logo = el("shrQrLogo");
    logo.style.background = "#fff";
  }

  function download(){
    var svg = el("shrQrSvg").querySelector("svg");
    if(!svg){ return; }
    var data = new XMLSerializer().serializeToString(svg);
    var a = document.createElement("a");
    a.href = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(data.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" style="background:#fff"'));
    a.download = "qr-" + (cur.slug || "prescription") + ".svg";
    document.body.appendChild(a); a.click(); a.remove();
    say("QR code téléchargé ✓");
  }

  function nativeShare(){
    if(navigator.share){
      navigator.share({ title:cur.title, text:cur.message, url:fullUrl() })
        .then(function(){ done("Partagé ✓"); })
        .catch(function(){});
    } else {
      /* Prototype desktop : la feuille native n'existe que sur mobile */
      say("Ouvre la feuille de partage du téléphone (iOS / Android)");
    }
  }

  function channel(c){
    var t = encodeURIComponent(text());
    if(c === "wa"){ window.open("https://wa.me/?text=" + t, "_blank"); done("Ouverture de WhatsApp…"); }
    if(c === "sms"){ window.location.href = "sms:?&body=" + t; done("Ouverture des messages…"); }
    if(c === "mail"){ window.location.href = "mailto:?subject=" + encodeURIComponent(cur.title) + "&body=" + t; done("Ouverture de l'e-mail…"); }
    if(c === "copy"){
      var ok = function(){ done("Lien copié ✓"); };
      if(navigator.clipboard){ navigator.clipboard.writeText(text()).then(ok, ok); } else { ok(); }
    }
  }
  function done(m){ say(m); if(cur && cur.onShared){ cur.onShared(); } }

  function open(opts){
    build();
    cur = opts;
    el("shrT").textContent = opts.title;
    el("shrS").textContent = opts.subtitle || "";
    var esc = function(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;"); };
    el("shrMsg").innerHTML = esc(opts.message) + "\n<b>" + esc(fullUrl()) + "</b>";
    el("shrUrl").textContent = opts.url;
    if(opts.hint){ el("shrHint").textContent = opts.hint; }
    setMode(opts.mode || "send");
    el("shrOv").classList.add("open");
    el("shr").classList.add("open");
  }
  function close(){
    if(!built){ return; }
    el("shrOv").classList.remove("open");
    el("shr").classList.remove("open");
    if(cur && cur.onClose){ var f = cur.onClose; cur.onClose = null; setTimeout(f, 280); }
  }

  /* Raccourci : partager une prescription du store */
  function prescription(p, extra){
    var lines = ["Voici la sélection que je vous recommande : « " + p.name + " »."];
    if(p.note){ lines.push(p.note); }
    lines.push("Votre remise de " + window.SMB.RULES.clientDiscount + " % est déjà appliquée au panier.");
    open(Object.assign({
      title: "Partager la prescription",
      subtitle: p.name,
      url: window.SMB.url(p),
      slug: p.id,
      message: lines.join("\n")
    }, extra || {}));
  }

  window.SMBShare = { open:open, close:close, prescription:prescription };
})();
