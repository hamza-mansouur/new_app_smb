/* ===== NM Squad, comportement PWA ===== */
(function(){
  "use strict";
  /* Couleur de la barre système alignée sur le thème clair/sombre */
  function syncBar(){
    var dark = document.documentElement.classList.contains("dark");
    var m = document.querySelector('meta[name="theme-color"]');
    if(!m){ m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); }
    m.content = dark ? "#0F0F15" : "#F7F7F9";
  }
  syncBar();
  try{ new MutationObserver(syncBar).observe(document.documentElement, { attributes:true, attributeFilter:["class"] }); }catch(e){}

  /* Service worker : installation et mode hors ligne */
  if("serviceWorker" in navigator && window.top === window.self){
    window.addEventListener("load", function(){
      navigator.serviceWorker.register("sw.js").catch(function(){});
    });
  }
})();
