import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {SplitText} from 'gsap/SplitText';import {useGSAP} from '@gsap/react';import Lenis from 'lenis';
gsap.registerPlugin(useGSAP,ScrollTrigger,SplitText);
let lenis,seen=false;
export const lockScroll=v=>v?lenis?.stop():lenis?.start();
export const scrollToY=y=>lenis?lenis.scrollTo(y,{duration:1}):scrollTo(0,y);
// A pinned section is position:fixed mid-pin, so aim at its spacer instead
export const scrollToEl=target=>{const el=target.parentElement.classList.contains('pin-spacer')?target.parentElement:target;return lenis?lenis.scrollTo(el,{duration:1.4}):el.scrollIntoView()};
const all=s=>gsap.utils.toArray(s);
const scrub=(trigger,start='top bottom',end='bottom top')=>({trigger,start,end,scrub:1});
export function usePageMotion(root,lang){
 useGSAP((_,safe)=>{
  const mm=gsap.matchMedia();
  mm.add({motion:'(prefers-reduced-motion: no-preference)',wide:'(min-width: 900px) and (min-height: 600px)',fine:'(pointer: fine)'},({conditions:{motion,wide,fine}})=>{
   if(!motion)return;
   const off=[];const on=(el,type,fn)=>{el.addEventListener(type,fn);off.push(()=>el.removeEventListener(type,fn))};
   lenis=new Lenis();lenis.on('scroll',ScrollTrigger.update);const tick=t=>lenis.raf(t*1000);gsap.ticker.add(tick);
   // Hero: curtain, falling letters, then letters scatter on scroll
   const intro=gsap.timeline({defaults:{ease:'power4.out',duration:.7}})
    .set('.curtain',{display:'grid'})
    .fromTo('.curtain b',{yPercent:110},{yPercent:0,stagger:.12})
    .fromTo('.curtain em',{scaleX:0},{scaleX:1,duration:.6,ease:'power2.inOut'},.15)
    .to('.curtain b',{yPercent:-110,duration:.4,stagger:.06,ease:'power3.in'},'+=.15')
    .to('.curtain em',{scaleX:0,transformOrigin:'right',duration:.3},'<')
    .to('.curtain i',{yPercent:i=>i?101:-101,ease:'expo.inOut',duration:.8})
    .set('.curtain',{display:'none'})
    .from('.word span',{yPercent:110,stagger:.04},'-=.45')
    .from('.figure img',{yPercent:100},'<.1').from('.orb,.float,.hero-meta>*,.dock>*',{scale:0,stagger:.06},'-=.4')
    .set('.word',{overflow:'visible'});
   on(root.current.querySelector('.curtain'),'pointerdown',()=>intro.progress(1));
   if(seen)intro.progress(1);seen=true;
   const out=gsap.timeline({scrollTrigger:wide?{trigger:'.hero',start:'top top',end:'+=90%',pin:true,scrub:.8,refreshPriority:2}:scrub('.hero','top top')});
   all('.word span').forEach((c,i)=>out.to(c,{x:(i-4)*(wide?90:12),y:i%2?-220:180,rotation:(i-4)*14,ease:'power1.in'},0));
   out.to('.figure',{scale:wide?1.25:1.05,transformOrigin:'50% 100%'},0).to('.burst',{rotation:360,scale:2.5},0).to('.float',{y:i=>-150-i*90},0).to('.orb',{y:i=>-90-(i%3)*110},0);
   // Kinetic type: rows cross in opposite directions and lean with scroll speed
   all('.kinetic p').forEach((p,i)=>gsap.fromTo(p,{xPercent:i%2?-35:0},{xPercent:i%2?0:-35,ease:'none',scrollTrigger:scrub('.kinetic')}));
   const skew=gsap.quickTo('.kinetic div','skewX',{duration:.4});
   lenis.on('scroll',({velocity})=>skew(gsap.utils.clamp(-14,14,velocity*.5)));
   // Headlines, about text and portrait
   all('.title').forEach(el=>gsap.from(el.querySelectorAll('.wm>span'),{yPercent:120,rotate:8,stagger:.12,ease:'power4.out',scrollTrigger:{trigger:el,start:'top 92%'}}));
   const words=new SplitText('.line',{type:'words'});
   gsap.from(words.words,{opacity:.12,stagger:.1,scrollTrigger:scrub('.intro','top 80%','bottom 60%')});
   gsap.fromTo('.intro>img',{clipPath:'circle(8% at 50% 40%)',rotate:-12},{clipPath:'circle(100% at 50% 40%)',rotate:0,scrollTrigger:scrub('.intro','top 90%','top 25%')});
   all('[data-stagger]').forEach(g=>gsap.from(g.children,{x:-120,opacity:0,stagger:.15,scrollTrigger:{trigger:g,start:'top 85%'}}));
   // Closing
   gsap.fromTo('#contact',{clipPath:'circle(10% at 50% 0%)'},{clipPath:'circle(150% at 50% 0%)',scrollTrigger:scrub('#contact','top bottom','top 30%')});
   gsap.from('.sign b',{yPercent:100,stagger:.04,ease:'power4.out',scrollTrigger:{trigger:'.sign',start:'top 95%'}});
   all('.band>div').forEach(el=>gsap.to(el,{xPercent:-30,ease:'none',scrollTrigger:scrub(el)}));
   if(fine){
    // Magnetic buttons, layered mouse parallax
    const pull=(el,fn)=>{on(el,'pointermove',safe(e=>{const r=el.getBoundingClientRect();fn(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2,r)}));on(el,'pointerleave',safe(()=>gsap.to(el,{x:0,y:0,rotationX:0,rotationY:0,ease:'elastic.out(1,.4)',duration:.8})))};
    all('.btn:not(dialog .btn)').forEach(el=>pull(el,(x,y)=>gsap.to(el,{x:x*.3,y:y*.5,duration:.3})));
    on(root.current.querySelector('.hero'),'pointermove',safe(e=>all('[data-depth]').forEach(el=>gsap.to(el,{xPercent:(e.clientX/innerWidth-.5)*el.dataset.depth,duration:.8}))));
   }
   return()=>{off.forEach(f=>f());gsap.ticker.remove(tick);lenis.destroy();lenis=null};
  });
  document.fonts.ready.then(()=>ScrollTrigger.refresh());
 },{scope:root,dependencies:[lang],revertOnUpdate:true});
}
