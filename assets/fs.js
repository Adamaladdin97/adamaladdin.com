/* Full screen for every film on the site: a small corner button, or a double tap / double click.
   Works on the shared player boxes (.reel and .fm). iPhone only allows the video itself to go full screen.
   If a browser refuses, the film fills the page instead (top layer), so it always opens. */
(()=>{
const st=document.createElement('style');
st.textContent=`.reel,.fm{touch-action:manipulation}
.fsb{position:absolute;top:10px;right:10px;z-index:5;width:40px;height:40px;border-radius:50%;border:0;padding:0;background:rgba(6,7,9,.55);display:grid;place-items:center;cursor:pointer}
.fsb svg{width:17px;height:17px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.isfs[popover]{position:fixed!important;inset:0!important;margin:0!important;padding:0!important;overflow:hidden!important}
.isfs{width:100vw!important;height:100vh!important;height:100dvh!important;max-width:none!important;max-height:none!important;aspect-ratio:auto!important;border:0!important;border-radius:0!important;background:#000!important;transform:none!important;opacity:1!important}
.isfs video{width:100%!important;height:100%!important;object-fit:contain!important;transform:none!important}
.isfs .fsb{top:18px;right:18px;width:48px;height:48px}`;
document.head.appendChild(st);
const OPEN='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 6.5V2h4.5M11.5 2H16v4.5M16 11.5V16h-4.5M6.5 16H2v-4.5"/></svg>';
const SHUT='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M6.5 2v4.5H2M16 6.5h-4.5V2M11.5 16v-4.5H16M2 11.5h4.5V16"/></svg>';
let soft=null,went=false; // box shown by the fallback
const real=()=>document.fullscreenElement||document.webkitFullscreenElement;
const cur=()=>real()||soft;
// A film that goes full screen leaves the page's flow. Its holder keeps the film's height meanwhile, so a short page does not
// shrink and come back at another spot.
const hold=b=>{const p=b.parentNode;if(p.dataset.fsh===undefined){p.dataset.fsh=p.style.minHeight;p.style.minHeight=getComputedStyle(p).height}};
const free=()=>document.querySelectorAll('[data-fsh]').forEach(p=>{const b=cur();if(b&&b.parentNode===p)return;p.style.minHeight=p.dataset.fsh;delete p.dataset.fsh});
const fill=b=>{if(cur()||!b.showPopover)return;went=true;soft=b;hold(b);b.setAttribute('popover','manual');b.showPopover();document.documentElement.style.overflow='hidden';paint()};
const leave=()=>{if(soft){const b=soft;soft=null;b.hidePopover();b.removeAttribute('popover');document.documentElement.style.overflow='';paint();return}
  (document.exitFullscreen||document.webkitExitFullscreen).call(document)};
const go=b=>{
  const v=b.querySelector('video');
  if(cur()){if(v.paused)v.play().catch(()=>{});return leave()}
  const live=b.classList.contains('fm')?b.classList.contains('full'):!v.paused;
  if(!live)b.click(); else if(v.paused)v.play().catch(()=>{});
  const rq=b.requestFullscreen||b.webkitRequestFullscreen;
  if(rq){went=false;hold(b);const p=rq.call(b);if(p&&p.catch)p.catch(()=>fill(b));setTimeout(()=>{if(!went)fill(b);free()},900)}
  else if(v.webkitEnterFullscreen){const f=()=>{try{v.webkitEnterFullscreen()}catch(e){}};
    // iPhone: a film that has not shown a picture yet opens off-centre, so go full screen once it is really playing
    v.readyState>2&&!v.paused?f():v.addEventListener('playing',f,{once:true})}
};
const paint=()=>{document.querySelectorAll('.fsb').forEach(k=>{const b=k.parentNode,on=cur()===b;b.classList.toggle('isfs',on);
  k.innerHTML=on?SHUT:OPEN;k.setAttribute('aria-label',on?'Exit full screen':'Full screen')});if(!cur())free()};
document.querySelectorAll('.reel,.fm').forEach(b=>{if(!b.querySelector('video'))return;
  const k=document.createElement('button');k.type='button';k.className='fsb';
  k.addEventListener('click',e=>{e.stopPropagation();go(b)});b.appendChild(k);
  // the film ended: back to the page
  const v=b.querySelector('video');v.addEventListener('ended',()=>{if(cur()===b)leave();else if(v.webkitDisplayingFullscreen)v.webkitExitFullscreen()});
  let t=0;b.addEventListener('click',e=>{if(!e.isTrusted)return;const n=e.timeStamp;if(n-t<350){t=0;go(b)}else t=n})});
const chg=()=>{if(real()){went=true;if(soft)leave()}paint()};
document.addEventListener('fullscreenchange',chg);document.addEventListener('webkitfullscreenchange',chg);addEventListener('keydown',e=>{if(e.key==='Escape'&&soft)leave()});paint();
})();
