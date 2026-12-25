import {useLayoutEffect,useRef,useState,useSyncExternalStore} from 'react';
import gsap from 'gsap';import {Flip} from 'gsap/Flip';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {useGSAP} from '@gsap/react';
import {ArrowUpRight,BookOpen,Plus,Minus} from 'lucide-react';
import {projects} from './data';
import {useT} from './i18n';
import Title from './Title';
gsap.registerPlugin(useGSAP,Flip,ScrollTrigger);
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const filters=[['all','All',()=>true],['web','Website',p=>p.type==='web'],['app','Apps',p=>p.type==='app'],['game','Games',p=>p.type==='game'],['client','Client work',p=>p.tech.includes('Freelance')]];
const narrow='(max-width:600px)';
const watch=f=>{const m=matchMedia(narrow);m.addEventListener('change',f);return()=>m.removeEventListener('change',f)};
const host=url=>{try{return new URL(url).host.replace(/^www\./,'')}catch{return url}};
// Sorot mengikuti kursor dan kartu sedikit miring.
const tilt=e=>{if(e.pointerType!=='mouse'||still())return;const el=e.currentTarget,r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');el.style.setProperty('--rx',(.5-y)*5+'deg');el.style.setProperty('--ry',(x-.5)*7+'deg')};
const flat=e=>{e.currentTarget.style.setProperty('--rx','0deg');e.currentTarget.style.setProperty('--ry','0deg')};

export default function Projects({open}){
 const t=useT();const grid=useRef(null);const state=useRef(null);
 const [filter,setFilter]=useState('all');const [live,setLive]=useState(false);const [all,setAll]=useState(false);
 const phone=useSyncExternalStore(watch,()=>matchMedia(narrow).matches);const [pos,setPos]=useState(0);
 const test=filters.find(f=>f[0]===filter)[2];
 const liveCount=projects.filter(p=>test(p)&&p.link).length;
 // Proyek yang punya demo selalu tampil paling depan.
 const list=projects.filter(p=>test(p)&&(!live||p.link)).sort((a,b)=>!!b.link-!!a.link);
 // Di HP semua kartu digeser ke samping; di layar lebar tampil bertahap.
 const limit=6,shown=all||phone?list:list.slice(0,limit);
 const change=fn=>{if(!still()&&!phone)state.current=Flip.getState(grid.current.children);fn()};
 const swipe=e=>{const el=e.currentTarget,max=el.scrollWidth-el.clientWidth,step=el.children[1]?el.children[1].offsetLeft-el.children[0].offsetLeft:1;
  setPos(el.scrollLeft>=max-4?list.length-1:Math.round(el.scrollLeft/step))};
 useLayoutEffect(()=>{grid.current.scrollLeft=0;setPos(0)},[filter,live]);
 const first=useRef(true);
 useLayoutEffect(()=>{
  if(first.current){first.current=false;return}
  const done=()=>ScrollTrigger.refresh();
  if(!state.current){done();return}
  Flip.from(state.current,{targets:grid.current.children,duration:.55,ease:'power3.inOut',onEnter:els=>gsap.fromTo(els,{opacity:0,scale:.8},{opacity:1,scale:1,duration:.4,stagger:.05,delay:.15}),onComplete:done});
  state.current=null;
 },[filter,live,all,phone]);
 return <section id="projects" className="dark bg-ink text-white"><div className="pad">
  <Title>{t('All projects')}</Title>
  <div className="pj-tools">
   <div className="pj-tabs" role="group" aria-label={t('Filter projects')}>{filters.map(([k,label,f])=><button key={k} aria-pressed={filter===k} onClick={()=>change(()=>{setFilter(k);setAll(false);if(!projects.some(p=>f(p)&&p.link))setLive(false)})}>{t(label)}<sup>{projects.filter(f).length}</sup></button>)}</div>
   <button className="pj-live" role="switch" aria-checked={live} disabled={!liveCount} onClick={()=>change(()=>{setLive(v=>!v);setAll(false)})}><i aria-hidden="true"/>{t('With live demo only')}<b>{liveCount}</b></button>
  </div>
  <ul className="pj-grid" ref={grid} onScroll={phone?swipe:undefined}>{shown.map(p=><li key={p.title} data-flip-id={p.title}>
   <article className="pj" style={{'--c':p.color}} onPointerMove={tilt} onPointerLeave={flat}>
    <div className="pj-bar" aria-hidden="true"><span className="dots"><i/><i/><i/></span><span className="pj-url">{p.link?host(p.link):t('Case study only')}</span></div>
    <button className="pj-shot" onClick={()=>open(p)} aria-label={t('Read case study')+': '+p.title}><img src={p.image} alt="" loading="lazy"/></button>
    <div className="pj-body">
     <h3>{p.title}{p.link&&<span className="pj-badge">{t('Live')}</span>}</h3>
     <p>{t(p.text)}</p>
     <ul>{p.tech.map(n=><li key={n}>{t(n)}</li>)}</ul>
     <div className="pj-actions">
      {p.link&&<a className="pj-visit" href={p.link} target="_blank" rel="noreferrer">{t('Visit website')}<ArrowUpRight size={18}/></a>}
      <button onClick={()=>open(p)}><BookOpen size={17}/>{t('Read case study')}</button>
     </div>
    </div>
   </article></li>)}</ul>
  {phone&&list.length>1&&<div className="pj-pos" aria-hidden="true"><span>{t('Swipe')}</span><i><b style={{width:(pos+1)/list.length*100+'%'}}/></i><span>{Math.min(pos+1,list.length)} / {list.length}</span></div>}
  {!phone&&list.length>limit&&<button className="btn pj-more" onClick={()=>change(()=>setAll(v=>!v))}>{all?<Minus size={18}/>:<Plus size={18}/>}{all?t('Show fewer'):`${t('Show all')} (${list.length})`}</button>}
 </div></section>;
}
