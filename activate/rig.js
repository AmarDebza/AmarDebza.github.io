/* Rig chrome: page language from ?lang=fr|en (else the browser), written to
   <html lang> BEFORE the deferred widget script runs; FR/EN links keep the
   current page + query; the "current case" card is highlighted. */
(function(){try{
  var q=new URLSearchParams(location.search);var l=q.get("lang");
  var nav=(navigator.language||"fr").toLowerCase();
  document.documentElement.lang=(l==="fr"||l==="en")?l:(nav.indexOf("en")===0?"en":"fr");
}catch(e){}})();
document.addEventListener("DOMContentLoaded",function(){try{
  var lang=document.documentElement.lang;
  document.querySelectorAll(".ag-lang a").forEach(function(a){
    var q=new URLSearchParams(location.search);q.set("lang",a.getAttribute("data-lang"));
    a.href=location.pathname+"?"+q.toString();
    a.classList.toggle("on",a.getAttribute("data-lang")===lang);
  });
  var here=location.pathname.split("/").pop()||"index.html";
  document.querySelectorAll(".ag-case").forEach(function(c){c.classList.toggle("on",c.getAttribute("href")===here);});
  var el=document.querySelector("#ag-snippet"),t=document.querySelector("#ag-src");
  if(el&&t){var d=document.createElement("textarea");d.innerHTML=t.textContent.trim();el.textContent=d.value;}
}catch(e){}});
