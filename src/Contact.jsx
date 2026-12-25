import {useRef,useState} from 'react';
import gsap from 'gsap';import {useGSAP} from '@gsap/react';
import {Send,Copy,Check,ArrowUpRight,Globe,Smartphone,LayoutDashboard,PanelsTopLeft} from 'lucide-react';
import {me} from './data';
import {useT} from './i18n';
import Title from './Title';
import BrandIcon from './BrandIcon';
import mascot from './assets/mascot.svg';
gsap.registerPlugin(useGSAP);
const needs=[['website',Globe],['mobile app',Smartphone],['web app',LayoutDashboard],['landing page',PanelsTopLeft]];
const uses=['my business','campus needs','my community','a personal idea'];

export default function Contact(){
 const t=useT();const root=useRef(null);
 const [need,setNeed]=useState(0);const [use,setUse]=useState(0);const [name,setName]=useState('');const [state,setState]=useState('');
 const who=name.trim();
 const message=`${t('Hi Arya!')} ${who?`${t('I am')} ${who}. `:''}${t('I want to build a')} ${t(needs[need][0])} ${t('for')} ${t(uses[use])}. ${t('Can we talk about it?')}`;
 const {contextSafe}=useGSAP(()=>{},{scope:root});
 const hop=contextSafe(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.fromTo('.ct-mascot',{y:0},{y:-26,rotate:gsap.utils.random(-16,16),duration:.22,yoyo:true,repeat:1,overwrite:true});
  gsap.fromTo('.ct-bubble',{scale:.96},{scale:1,duration:.5,ease:'elastic.out(1,.4)',overwrite:true})});
 const fly=contextSafe(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.timeline().set('.ct-plane',{x:0,y:0,opacity:1,rotate:0,scale:1}).to('.ct-plane',{x:260,y:-220,rotate:20,scale:2,duration:.8,ease:'power2.in'}).to('.ct-plane',{opacity:0,duration:.2},'-=.2')});
 const pick=fn=>{fn();setState('');hop()};
 const send=async()=>{fly();
  if(me.email){location.href=`mailto:${me.email}?subject=${encodeURIComponent(t(needs[need][0]))}&body=${encodeURIComponent(message)}`;return}
  try{await navigator.clipboard.writeText(message);setState('copied')}catch{setState('failed')}};
 return <section id="contact" className="pad lime bg-lime" ref={root}><Title>{t('Let’s work together')}</Title>
  <div className="ct">
   <div className="ct-form">
    <fieldset><legend>{t('What do you need?')}</legend><div className="ct-needs">{needs.map(([n,Icon],i)=><button key={n} aria-pressed={need===i} onClick={()=>pick(()=>setNeed(i))}><Icon size={28}/>{t(n)}</button>)}</div></fieldset>
    <fieldset><legend>{t('What is it for?')}</legend><div className="ct-uses">{uses.map((u,i)=><button key={u} aria-pressed={use===i} onClick={()=>pick(()=>setUse(i))}>{t(u)}</button>)}</div></fieldset>
    <label className="ct-name">{t('Your name (optional)')}<input value={name} maxLength={40} autoComplete="name" onChange={e=>{setName(e.target.value);setState('')}}/></label>
   </div>
   <div className="ct-preview">
    <img className="ct-mascot" src={mascot} alt=""/>
    <p className="ct-bubble">{message}</p>
    <div className="ct-send">
     <button className="btn" onClick={send}>{me.email?<><Send size={19}/>{t('Send by email')}</>:state==='copied'?<><Check size={19}/>{t('Message copied')}</>:<><Copy size={19}/>{t('Copy message')}</>}</button>
     <span className="ct-plane" aria-hidden="true"><Send size={30}/></span>
    </div>
    <p className="ct-note" role="status">{state==='failed'?t('Could not copy. Select the message and copy it manually.'):!me.email&&t('Email is not added yet.')}</p>
   </div>
  </div>
  <ul className="ct-socials">{me.socials.map(([n,u,note])=><li key={n}><a href={u||undefined} target="_blank" rel="noreferrer"><BrandIcon name={n} size={34}/><b>{n}</b><small>{t(u?note:'Coming soon')}</small>{u&&<ArrowUpRight className="go" size={36} aria-hidden="true"/>}</a></li>)}</ul>
 </section>;
}
