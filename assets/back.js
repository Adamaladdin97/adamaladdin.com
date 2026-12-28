/* The top-left back link returns to the page the visitor came from, at the same spot (e.g. Food, not always Talking head).
   Opened directly or from another client page: the link keeps its normal target. */
// Going back (or reloading) lands on the same spot: browsers miss it when the page is still laying out.
(()=>{
const K='y:'+location.pathname;
let S;try{S=sessionStorage}catch(e){return}
history.scrollRestoration='manual';
addEventListener('pagehide',()=>{try{S.setItem(K,Math.round(scrollY))}catch(e){}});
const hold=y=>{let on=true;const stop=()=>on=false,go=()=>{if(on&&Math.abs(scrollY-y)>1)scrollTo({top:y,behavior:'instant'})};
  ['wheel','touchstart','keydown','pointerdown'].forEach(n=>addEventListener(n,stop,{once:true,passive:true}));
  const end=performance.now()+1500;(function f(){go();if(on&&performance.now()<end)requestAnimationFrame(f)})()};
// Safari brings a page back from its memory at the top (no script runs again): put it where the visitor left it.
addEventListener('pageshow',e=>{if(e.persisted){const y=+S.getItem(K);if(y)hold(y)}});
const t=performance.getEntriesByType('navigation')[0],y=+S.getItem(K);
if(!t||!/back_forward|reload/.test(t.type)||!y)return;
hold(y);
})();
(()=>{
const N={'/':'Home','/food/':'Food','/food/lo-fi/':'Lo-fi food','/cars/':'Cars','/talking-head/':'Talking head','/lo-fi/':'Lo-fi content','/designers/':'Interiors','/podcasts/':'Podcasts'};
const a=document.querySelector('.nav .back'),logo=document.querySelector('.nav .logo');if(!(a||logo)||!document.referrer)return;
let r;try{r=new URL(document.referrer)}catch(e){return}
if(r.origin!==location.origin)return;
const p=r.pathname.replace(/index\.html$/,'');if(!N[p])return;
const back=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button||history.length<2)return;e.preventDefault();history.back()};
if(!a){if(p==='/')logo.addEventListener('click',back);return} // category page opened from the homepage: the name goes back to the same door
a.textContent='← '+N[p];a.href=p;a.addEventListener('click',back);
})();
// The site can be added to the home screen (opens with no browser bar), but visitors are never asked to: only from the browser's own menu.
addEventListener('beforeinstallprompt',e=>e.preventDefault());
