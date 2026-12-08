/* adamaladdin.com — shared scroll reveal (repeats).
   Usage: <script src="…/assets/site.js"></script> then siteReveal('.rv, .door')
   CSS: elements start at opacity 0 + translateY and get class "in" while visible
   (see .rv in assets/site.css). They animate out when fully out of view and in again
   when they come back. prefers-reduced-motion → shown at once, no observer. */
function siteReveal(sel){
  const els=document.querySelectorAll(sel);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.intersectionRatio>=.12)e.target.classList.add('in');
    else if(!e.isIntersecting)e.target.classList.remove('in');   // only once fully off-screen: no flicker at the edge
  }),{threshold:[0,.12]});
  els.forEach(e=>io.observe(e));
}

/* Hero video: desktop (landscape) vs phone (portrait) file.
   Markup: <video data-hero="path/hero" …><source media="(min-aspect-ratio: 1/1)" src="path/hero-d.mp4"><source src="path/hero-m.mp4"></video>
   Browsers that honour <source media> already pick the right file; this sets the matching poster
   and fixes the source on browsers that ignore the media attribute. */
function siteHeroVideo(v){
  if(!v)return;
  const base=v.dataset.hero,wide=matchMedia('(min-aspect-ratio: 1/1)').matches,want=base+(wide?'-d.mp4':'-m.mp4');
  v.poster=base+(wide?'-d.jpg':'-m.jpg');
  const fix=()=>{const f=want.split('/').pop();if(v.currentSrc&&!v.currentSrc.endsWith(f)){v.src=want;v.load();v.play().catch(()=>{})}};
  if(v.currentSrc)fix();else v.addEventListener('loadstart',fix,{once:true});
}
