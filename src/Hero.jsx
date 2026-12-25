import {useLayoutEffect,useRef} from 'react';
import {ArrowRight} from 'lucide-react';
import {me} from './data';
import {useT} from './i18n';
import BrandIcon from './BrandIcon';

const [first,...rest]=me.name.split(' ');
const chars=word=>[...word].map((c,i)=><span className="ch" key={i}>{c}</span>);

// Size the name so the longer line spans the column, whatever font actually loaded
function useFitName(){
 const ref=useRef(null);
 useLayoutEffect(()=>{
  const h=ref.current;let alive=true;
  const fit=()=>{if(!alive)return;const stretch=h.style.fontStretch;h.style.fontStretch='';h.style.fontSize='100px';
   const widest=Math.max(...[...h.querySelectorAll('.nw')].map(w=>w.offsetWidth));
   const cap=innerHeight*(innerWidth>800?(innerHeight<750?.19:.23):.2);
   h.style.fontSize=Math.min(100*h.clientWidth/widest,cap)+'px';h.style.fontStretch=stretch};
  let width=innerWidth;const resize=()=>{if(innerWidth!==width){width=innerWidth;fit()}};
  fit();document.fonts.ready.then(fit);addEventListener('resize',resize);
  return()=>{alive=false;removeEventListener('resize',resize)};
 },[]);
 return ref;
}

export default function Hero({lang,onLang}){
 const t=useT();const name=useFitName();
 return <section className="hero bg-paper" id="top">
  <div className="hero-top">
   <p className="hero-fade">{t('Hello, I’m')}</p>
   <div className="switch hero-fade" role="group" aria-label="Bahasa / Language" data-lang={lang}>{['id','en'].map(k=><button key={k} lang={k} aria-pressed={lang===k} onClick={e=>onLang(k,e)}>{k.toUpperCase()}</button>)}</div>
  </div>
  <h1 ref={name} className="hero-name" aria-label={me.name}>
   <span className="nl" aria-hidden="true"><span className="nw">{chars(first)}</span><i className="bar-lime"/></span>
   <span className="nl end-line" aria-hidden="true"><span className="nw">{chars(rest.join(' '))}</span></span>
  </h1>
  <div className="hero-body">
   <p className="hero-head"><span className="hero-mask"><span>{t('I design interfaces,')}</span></span><span className="hero-mask"><span>{t('then make them move.')}</span></span></p>
   <div className="hero-side hero-fade">
    <p>{t(me.intro)}</p>
    <div className="hero-cta"><a className="cta solid" href="#projects">{t('Explore my work')}<ArrowRight size={18}/></a><a className="cta" href="#contact">{t('Get in touch')}</a></div>
   </div>
  </div>
  <div className="hero-foot hero-fade">
   <p><i className="live" aria-hidden="true"/>{t('Open to work')}, {me.place}</p>
   <ul>{['React','TypeScript','GSAP'].map(n=><li key={n}><BrandIcon name={n} size={18}/>{n}</li>)}</ul>
  </div>
 </section>;
}
