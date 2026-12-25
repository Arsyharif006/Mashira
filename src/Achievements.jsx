import {useRef,useState} from 'react';
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {useGSAP} from '@gsap/react';
import {Maximize2,X,Award} from 'lucide-react';
import {wins} from './data';
import {useT} from './i18n';
import Title from './Title';
gsap.registerPlugin(useGSAP,ScrollTrigger);
const certs=import.meta.glob('./assets/certificates/*',{eager:true,query:'?url',import:'default'});
const src=img=>certs[`./assets/certificates/${img}.svg`];

export default function Achievements(){
 const t=useT();const root=useRef(null);const zoom=useRef(null);
 const [at,setAt]=useState(0);const [name,text,sample,img]=wins[at];
 useGSAP(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.from('.aw-row',{xPercent:-12,opacity:0,stagger:.07,duration:.7,ease:'power3.out',scrollTrigger:{trigger:'.aw-list',start:'top 80%'}});
  gsap.from('.aw-stage',{y:120,rotate:12,opacity:0,duration:.9,ease:'back.out(1.5)',scrollTrigger:{trigger:'.aw',start:'top 75%'}});
 })},{scope:root});
 // Lembar sertifikat baru "dilempar" ke atas tumpukan setiap ganti pilihan.
 useGSAP(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.fromTo('.aw-sheet',{x:70,y:-30,rotate:11,scale:1.06,opacity:0},{x:0,y:0,rotate:-2,scale:1,opacity:1,duration:.55,ease:'back.out(1.6)'});
  gsap.fromTo('.aw-seal',{scale:0,rotate:-160},{scale:1,rotate:0,duration:.7,delay:.15,ease:'back.out(2)'});
 },{scope:root,dependencies:[at]});
 const keys=(e,i)=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const n=(i+d+wins.length)%wins.length;setAt(n);root.current.querySelectorAll('.aw-row>button')[n].focus()};
 const move=e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*14+'deg');e.currentTarget.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*14+'deg')};
 return <section id="achievements" className="pad" ref={root}><Title>{t('Achievements')}</Title>
  <p className="aw-lead">{t('Pick an achievement to see its certificate.')}</p>
  <div className="aw">
   <ul className="aw-list">{wins.map(([n,w,s,image],i)=><li className="aw-row" key={w} data-on={at===i||undefined}>
    <button aria-expanded={at===i} onClick={()=>setAt(i)} onPointerEnter={e=>e.pointerType==='mouse'&&setAt(i)} onKeyDown={e=>keys(e,i)}>
     <b>{t(n)}</b><span>{t(w)}{s&&<small className="sample">{t('Sample')}</small>}</span>
    </button>
    {/* Di layar sempit sertifikat terbuka tepat di bawah barisnya. */}
    <div className="aw-inline"><div><button onClick={()=>{setAt(i);zoom.current.showModal()}} tabIndex={at===i?0:-1} aria-label={t('Enlarge')+': '+t(w)}><img src={src(image)} alt={t(w)} loading="lazy"/></button></div></div>
   </li>)}</ul>
   <div className="aw-side"><div className="aw-stage" onPointerMove={move} onPointerLeave={e=>{e.currentTarget.style.setProperty('--rx','0deg');e.currentTarget.style.setProperty('--ry','0deg')}}>
    <button className="aw-paper" onClick={()=>zoom.current.showModal()} aria-label={t('Enlarge')+': '+t(text)}>
     <span className="aw-sheet"><img src={src(img)} alt={t(text)}/></span>
     <span className="aw-seal" aria-hidden="true"><Award size={38}/></span>
     <span className="aw-hint"><Maximize2 size={15}/>{t('Enlarge')}</span>
    </button>
    <p aria-live="polite"><b>{t(name)}</b>{t(text)}{sample&&<small className="sample">{t('Sample')}</small>}</p>
   </div></div>
  </div>
  <dialog ref={zoom} data-lenis-prevent className="aw-zoom" aria-label={t(text)} onClick={e=>e.target===zoom.current&&zoom.current.close()}>
   <img src={src(img)} alt={t(text)}/><button className="btn sm" onClick={()=>zoom.current.close()}><X size={15}/>{t('Close')}</button>
  </dialog>
 </section>;
}
