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
