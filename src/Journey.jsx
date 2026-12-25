import {useEffect,useRef,useState} from 'react';
import {Monitor,Code2,GraduationCap,Rocket,Trophy,Handshake} from 'lucide-react';
import {journey} from './data';
import {useT} from './i18n';
import {scrollToY} from './animations';
import Title from './Title';
const look=[[Monitor,'#FFD43B'],[Code2,'#8FB0FF'],[GraduationCap,'#FF8FB1'],[Rocket,'#C6FF00'],[Trophy,'#FF8A57'],[Handshake,'#F5F5F0']];
const stick=el=>parseFloat(getComputedStyle(el).top);

export default function Journey(){
 const t=useT();const list=useRef(null);const [at,setAt]=useState(0);
 useEffect(()=>{
  const items=[...list.current.children],calm=matchMedia('(prefers-reduced-motion: reduce)');let frame=0;
  const update=()=>{frame=0;const top=stick(items[0]);let now=0;
   items.forEach((el,i)=>{const gap=el.getBoundingClientRect().top-top;
    // Map yang datang agak miring, lalu lurus saat mendarat.
    el.style.setProperty('--tilt',calm.matches?'0deg':Math.min(Math.max(gap/(innerHeight-top),0),1)*(i%2?-5:5)+'deg');
    if(gap<innerHeight*.35){now=i;el.classList.add('seen')}});
   setAt(now)};
  const ask=()=>{frame||=requestAnimationFrame(update)};
  update();addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
  return()=>{cancelAnimationFrame(frame);removeEventListener('scroll',ask);removeEventListener('resize',ask)};
 },[]);
 const jump=i=>{const ol=list.current,el=ol.children[0];
  scrollToY(ol.getBoundingClientRect().top+scrollY+i*(el.offsetHeight+parseFloat(getComputedStyle(el).marginBottom))-stick(el)+2)};
 return <section id="journey" className="pad"><Title>{t('My journey')}</Title>
  <ol className="folders-stack" ref={list}>{journey.map(([y,h,d,sample],i)=>{const [Icon,color]=look[i%look.length];return <li key={h} className={at===i?'now':undefined} style={{'--c':color,'--i':i,'--n':journey.length}}>
   <button className="fd-tab" onClick={()=>jump(i)} onFocus={e=>e.currentTarget.matches(':focus-visible')&&jump(i)} aria-current={at===i?'step':undefined} aria-label={t(y)+': '+t(h)}><Icon size={18} aria-hidden="true"/><span>{t(y)}</span></button>
   <article className="fd">
    <p className="fd-stage" aria-hidden="true">{t(y)}</p>
    <div className="fd-text"><h3>{t(h)}</h3><p>{t(d)}</p>{sample&&<small className="sample">{t('Sample')}</small>}</div>
    <span className="fd-sticker" aria-hidden="true"><Icon strokeWidth={1.8}/></span>
    <p className="fd-count" aria-hidden="true">{journey.map((_,k)=><i key={k} data-done={k<=i||undefined}/>)}</p>
   </article></li>})}</ol>
 </section>;
}
