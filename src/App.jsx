import {useEffect,useRef,useState} from 'react';
import {flushSync} from 'react-dom';
import {ArrowUp,Mail} from 'lucide-react';
import {usePageMotion,scrollToEl,lockScroll} from './animations';
import {me} from './data';
import {Modal,Skills,Board,Cursor} from './Interactive';
import {LangContext,translate} from './i18n';
import BrandIcon from './BrandIcon';
import Title from './Title';
import Projects from './Projects';
import Achievements from './Achievements';
import Journey from './Journey';
import Contact from './Contact';
import portrait from './assets/portrait.svg';import mascot from './assets/mascot.svg';

// Logo brand asli (Devicon). Merek dagang milik masing-masing pemilik.
const orbs=['React','Laravel','PHP','JavaScript','CSS','Python','Next.js'];
const links=['top','about','projects','skills','journey','playground'];
const Band=({word})=><div className="band" aria-hidden="true"><div>{Array(12).fill(word).map((w,i)=><span key={i}>{w} ✦</span>)}</div></div>;

export default function App(){
 const root=useRef(null);const [open,setOpen]=useState(false);const [picked,setPicked]=useState(null);const [active,setActive]=useState('');
 const [lang,setLang]=useState(()=>{try{return localStorage.getItem('lang')||'id'}catch{return 'id'}});
 const t=s=>translate(lang,s);
 useEffect(()=>{document.documentElement.lang=lang;try{localStorage.setItem('lang',lang)}catch{}},[lang]);
 useEffect(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:'-45% 0px -50%'});root.current.querySelectorAll('section[id]').forEach(el=>io.observe(el));return()=>io.disconnect()},[lang]);
 const head=useRef(null);
 useEffect(()=>{const f=()=>{const h=head.current,max=document.documentElement.scrollHeight-innerHeight;h.toggleAttribute('data-compact',scrollY>80);h.style.setProperty('--p',max?scrollY/max:0)};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
 useEffect(()=>{if(!open)return;const k=e=>e.key==='Escape'&&setOpen(false),m=matchMedia('(min-width:981px)'),w=()=>m.matches&&setOpen(false);document.documentElement.style.overflow='hidden';lockScroll(true);addEventListener('keydown',k);m.addEventListener('change',w);return()=>{document.documentElement.style.overflow='';lockScroll(false);removeEventListener('keydown',k);m.removeEventListener('change',w)}},[open]);
 const swap=(next,e)=>{if(next===lang)return;const apply=()=>flushSync(()=>setLang(next));
  if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches)return apply();
  const r=e.currentTarget.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  document.startViewTransition(apply).ready.then(()=>document.documentElement.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(150% at ${x}px ${y}px)`]},{duration:700,easing:'cubic-bezier(.7,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})};
 const go=e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const el=document.querySelector(a.getAttribute('href'));if(open){lockScroll(false);setOpen(false)}el&&scrollToEl(el)};
 usePageMotion(root,lang);
 return <LangContext.Provider value={t}><div ref={root} onClick={go}>
  <div className="curtain" aria-hidden="true"><i/><i/><p>{me.name.split(' ').map(w=><span key={w}><b>{w}</b></span>)}</p><em/></div><Cursor/>{picked&&<Modal project={picked} close={()=>setPicked(null)}/>}
  <header ref={head} className="nav fixed z-9 top-3 left-1/2 -translate-x-1/2 w-[min(96%,980px)] flex justify-between items-center bg-white border-2 border-ink rounded-full py-2 pr-2.5 pl-5">
   <a href="#top"><b>{me.name}</b></a>
   <button className="menu btn min-[981px]:!hidden" aria-expanded={open} onClick={()=>setOpen(!open)}><span className="burger" aria-hidden="true"><i/><i/><i/></span><span>{t(open?'Close':'Menu')}</span></button>
   <nav data-lenis-prevent className={open?'open':''} onClick={()=>setOpen(false)}>{links.map((l,i)=><a key={l} style={{'--i':i}} href={'#'+l} aria-current={active===l||undefined}>{t(l==='top'?'home':l)}</a>)}<a className="btn" style={{'--i':links.length}} href="#contact"><Mail size={16}/>{t('Contact')}</a></nav>
  </header>
  <div className={'scrim'+(open?' open':'')} aria-hidden="true" onClick={e=>{e.stopPropagation();setOpen(false)}}/>
  <main key={'main-'+lang}>
   <section className="hero relative h-svh min-h-150 overflow-hidden" id="top">
    <h1 className="absolute inset-0 flex flex-col justify-start pt-22 min-[801px]:flex-row min-[801px]:pt-0 min-[801px]:justify-between items-center px-[2vw] text-[34vw] min-[801px]:text-[clamp(5rem,18vw,19rem)] text-lime font-black uppercase leading-[.95] [font-stretch:75%]" aria-label="Portfolio">{['PoRT','FoLiO'].map(w=><span className="word" key={w} aria-hidden="true">{[...w].map((c,i)=><span key={i}>{c}</span>)}</span>)}</h1>
    {[['Hello!','f0 bg-orange',8],['Freelance','f2 bg-yellow max-[800px]:hidden',16]].map(([l,c,d])=><span key={l} data-depth={d} className={'float absolute z-2 rounded-full border-3 border-ink px-5 py-3 font-black '+c}>{t(l)}</span>)}
    <div data-depth="4" className="figure absolute z-1 left-1/2 -translate-x-1/2 bottom-37 h-[46%] min-[801px]:bottom-0 min-[801px]:h-[78%] aspect-[1/2]"><img src={portrait} alt="Illustrated developer portrait"/></div>
    {orbs.map((n,i)=><span key={n} className={'orb o'+i} data-depth={i%2?9:-7} aria-hidden="true"><span><BrandIcon name={n} size={48}/></span></span>)}
    <div className="dock"><div className="switch" role="group" aria-label="Bahasa / Language" data-lang={lang}>{['id','en'].map(k=><button key={k} lang={k} aria-pressed={lang===k} onClick={e=>swap(k,e)}>{k.toUpperCase()}</button>)}</div></div>
    <div className="burst" aria-hidden="true"/>
    <div className="hero-meta [&>p]:absolute [&>p]:z-3 [&>p]:max-w-65 [&>p]:bottom-[5vh] [&>p:first-child]:left-[4vw] [&>p:nth-child(2)]:right-[4vw] max-[800px]:[&>p:nth-child(2)]:hidden"><p><b>{t(me.role)}</b><br/>{me.full}</p><p>{t(me.intro)}</p></div>
   </section>
   <div className="checker"/>
   <section id="about" className="pad about bg-paper"><Title>{t('About me')}</Title>
    <div className="intro grid grid-cols-1 min-[801px]:grid-cols-[1fr_2fr] gap-[5vw] items-center"><img src={portrait} alt=""/><div>{["I am Muhammad Arya Ramadhan, an Informatics Engineering student at Universitas Indraprasta PGRI and a developer focused on web, application and software development.", "What I enjoy most is building from zero: understanding the problem, shaping the idea, designing the flow, and turning it into something people can use.", "For me, technology is a tool. What matters is a product that is easy to use and truly solves a problem."].map(l=><p key={l} className="mask"><span className="line">{t(l)}</span></p>)}<ul className="traits" data-stagger>{['Curious','Creative','Explorative','Problem solver','Adaptable','Collaborative','Independent learner'].map(n=><li key={n}>{t(n)}</li>)}</ul></div></div></section>
   <section className="kinetic" aria-label="Understand it, design it, build it"><div aria-hidden="true">{['Understand it','Design it','Build it'].map(l=><p key={l}>{Array(5).fill(t(l)).join(' ✦ ')}</p>)}</div></section>
   <Projects open={setPicked}/>
   <Achievements/>
   <section id="skills" className="pad"><Title>{t('Skills and tools')}</Title>
    <Skills/></section>
   <Band word="Journey"/>
   <Journey/>
   <section id="playground" className="pad play bg-paper"><Board/></section>
   <Contact/>
  </main>
  <footer className="end" key={'end-'+lang}><p>{t('That’s the last page. Thanks for scrolling.')}</p>
   <div className="sign" aria-label={me.name}>{me.name.split(' ').map(w=><span key={w} aria-hidden="true">{[...w].map((c,i)=><b key={i}>{c}</b>)}</span>)}</div>
   <a href="#top" className="up"><ArrowUp size={40}/>{t('Back to top')}</a><small>© {new Date().getFullYear()} {me.name} · {me.full}</small></footer>
 </div></LangContext.Provider>;
}
