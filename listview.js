/* ===== Page plein écran « Tout voir » =====
   SMBList.open({ title, subtitle, html, chips:[{key,label}], active, onChip })
   Les lignes réutilisent les classes CSS de l'écran appelant. */
(function(){
  "use strict";
  var CSS = ''
  + '.lv{position:absolute;inset:0;z-index:250;background:var(--bg,#F7F7F9);display:flex;flex-direction:column;'
  + 'transform:translateX(100%);transition:transform .32s cubic-bezier(.2,.8,.2,1);font-family:Inter,"Segoe UI",Arial,sans-serif}'
  + '.lv.open{transform:translateX(0)}'
  + '.lv-h{display:flex;align-items:center;gap:12px;padding:max(34px, calc(env(safe-area-inset-top) + 16px)) 20px 12px;flex-shrink:0}'
  + '.lv-back{width:44px;height:44px;border-radius:14px;flex-shrink:0;background:var(--surface,#fff);border:1px solid var(--border,#ECECEF);'
  + 'cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:18px;color:var(--text-1,#0E0E12)}'
  + '.lv-t{font-family:Outfit,sans-serif;font-weight:700;font-size:19px;color:var(--text-1,#0E0E12);letter-spacing:-.02em}'
  + '.lv-s{font-weight:500;font-size:11.5px;color:var(--text-3,#9B9BA4);margin-top:2px}'
  + '.lv-chips{display:flex;gap:7px;overflow-x:auto;padding:2px 20px 12px;flex-shrink:0;scrollbar-width:none}'
  + '.lv-chips::-webkit-scrollbar{display:none}'
  + '.lv-chip{flex-shrink:0;font-weight:600;font-size:12px;color:var(--text-2,#55555E);background:var(--surface,#fff);'
  + 'border:1px solid var(--border,#ECECEF);border-radius:999px;padding:7px 13px;cursor:pointer}'
  + '.lv-chip.on{background:var(--text-1,#0E0E12);border-color:var(--text-1,#0E0E12);color:#fff}'
  + 'html.dark .lv-chip.on{background:#fff;color:#0E0E12}'
  + '.lv-sc{flex:1;overflow-y:auto;padding:4px 20px 30px;scrollbar-width:none}.lv-sc::-webkit-scrollbar{display:none}'
  + '.lv-card{background:var(--surface,#fff);border:1px solid var(--border,#ECECEF);border-radius:20px;padding:4px 15px}'
  + '.lv-more{text-align:center;font-weight:600;font-size:12px;color:var(--accent,#0093E5);padding:10px 0 2px;cursor:pointer;'
  + 'border-top:1px solid var(--field,#F4F4F6)}'
  + '.lv-link{font-weight:600;font-size:12px;color:var(--accent,#0093E5);cursor:pointer;letter-spacing:0;text-transform:none}';

  var built = false, cur = null;
  /* styles injectés dès le chargement : liens « Tout voir » visibles avant ouverture */
  (function(){ var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st); })();
  function el(id){ return document.getElementById(id); }
  function build(){
    if(built){ return; }
    built = true;
    var host = document.querySelector(".app") || document.body;
    var v = document.createElement("div"); v.className = "lv"; v.id = "lv";
    v.innerHTML = '<div class="lv-h"><button class="lv-back" id="lvBack">←</button>'
      + '<div><div class="lv-t" id="lvT"></div><div class="lv-s" id="lvS"></div></div></div>'
      + '<div class="lv-chips" id="lvChips"></div>'
      + '<div class="lv-sc"><div class="lv-card" id="lvList"></div></div>';
    host.appendChild(v);
    el("lvBack").onclick = close;
  }
  function render(){
    el("lvT").textContent = cur.title;
    el("lvS").textContent = cur.subtitle || "";
    var chips = el("lvChips");
    if(cur.chips && cur.chips.length){
      chips.style.display = "flex";
      chips.innerHTML = cur.chips.map(function(c){
        return '<div class="lv-chip' + (c.key === cur.active ? ' on' : '') + '" data-k="' + c.key + '">' + c.label + '</div>';
      }).join("");
      Array.prototype.forEach.call(chips.children, function(n){
        n.onclick = function(){ cur.active = n.getAttribute("data-k"); if(cur.onChip){ cur.html = cur.onChip(cur.active); } render(); };
      });
    } else { chips.style.display = "none"; chips.innerHTML = ""; }
    el("lvList").innerHTML = cur.html;
  }
  function open(opts){ build(); cur = opts; render(); el("lv").scrollTop = 0; el("lv").classList.add("open"); }
  function close(){ if(built){ el("lv").classList.remove("open"); if(cur && cur.onClose){ cur.onClose(); } } }
  function refresh(html){ if(cur){ cur.html = html; render(); } }

  /* Lien « + N autres · Tout voir » sous une liste tronquée */
  function more(n, label, fn){
    return n > 0 ? '<div class="lv-more" onclick="' + fn + '">+ ' + n + ' ' + label + '</div>' : '';
  }

  window.SMBList = { open:open, close:close, refresh:refresh, more:more };
})();
