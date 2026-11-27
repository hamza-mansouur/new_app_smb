/* ===== Thème clair/sombre — prototype ===== */
(function(){
  "use strict";
  var theme = "dark";
  try{ theme = localStorage.getItem("nm_theme") || "dark"; }catch(e){}

  function apply(t){
    theme = t;
    try{ localStorage.setItem("nm_theme", t); }catch(e){}
    document.documentElement.classList.toggle("dark", t === "dark");
  }

  window.addEventListener("message", function(e){
    var d = e.data || {};
    if(d.theme === "dark" || d.theme === "light"){ apply(d.theme); }
  });

  apply(theme);
  window.__protoTheme = function(){ return theme; };
})();
