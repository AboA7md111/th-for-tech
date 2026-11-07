(()=>{const btn=document.querySelector(".menu-btn"),menu=document.querySelector(".mobile-nav");if(btn&&menu){const close=()=>{btn.setAttribute("aria-expanded","false");menu.classList.remove("open")};btn.addEventListener("click",()=>{const open=btn.getAttribute("aria-expanded")!=="true";btn.setAttribute("aria-expanded",String(open));menu.classList.toggle("open",open)});menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});document.addEventListener("click",e=>{if(menu.classList.contains("open")&&!menu.contains(e.target)&&!btn.contains(e.target))close()})}
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
const whatsapp=document.getElementById("whatsapp-contact");if(whatsapp){const selected=new URLSearchParams(window.location.search).get("package");const labels={personal:"الباقة الشخصية",law:"باقة مكاتب المحاماة",nonprofit:"باقة القطاع غير الربحي",enterprise:"باقة المؤسسات"};const label=labels[selected];const message=label?"مرحباً TH for tech، أرغب بالاستفسار عن "+label+". أرجو توضيح تفاصيل التنفيذ.":"مرحباً TH for tech، أرغب بمناقشة مشروع جديد والاستفسار عن خدماتكم.";whatsapp.href="https://wa.me/966542728818?text="+encodeURIComponent(message);}
const items=document.querySelectorAll(".reveal");if("IntersectionObserver"in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -30px"});items.forEach(el=>io.observe(el))}else items.forEach(el=>el.classList.add("visible"));}
/* Reliable page-entry animation for service hero */
const servicePage=document.querySelector(".services-redesign");
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(servicePage&&!reduceMotion){
  const heroCopy=servicePage.querySelector(".svc-hero-copy");
  const heroVisual=servicePage.querySelector(".svc-hero-visual");
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    heroCopy?.classList.add("service-enter-copy","visible");
    heroVisual?.classList.add("service-enter-visual","visible");
  }));
}
/* Soft transition between internal pages (including the home -> services action) */
if(!reduceMotion){
  const veil=document.createElement("div");
  veil.className="site-transition-veil";
  veil.setAttribute("aria-hidden","true");
  document.body.appendChild(veil);
  document.addEventListener("click",event=>{
    const link=event.target.closest("a[href]");
    if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
    if(link.target==="_blank"||link.hasAttribute("download")) return;
    const destination=new URL(link.href,window.location.href);
    if(destination.origin!==window.location.origin) return;
    if(destination.pathname===window.location.pathname&&destination.search===window.location.search) return;
    event.preventDefault();
    document.body.classList.add("is-navigating");
    window.setTimeout(()=>window.location.assign(destination.href),360);
  },true);
  document.body.classList.add("page-arriving");
}
})();