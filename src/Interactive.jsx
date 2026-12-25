import {useRef,useState} from 'react';
import gsap from 'gsap';import {Draggable} from 'gsap/Draggable';import {useGSAP} from '@gsap/react';
import {X,ExternalLink,Shuffle} from 'lucide-react';
import {me,skills,about} from './data';
import {useT} from './i18n';
import BrandIcon,{hasBrand} from './BrandIcon';
import mascot from './assets/mascot.svg';
gsap.registerPlugin(useGSAP,Draggable);
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Modal({project,close}){
 const t=useT();
 const ref=useRef(null);
 const {contextSafe}=useGSAP(()=>{ref.current.showModal();if(!still())gsap.from('.sheet',{y:80,scale:.92,opacity:0,duration:.45,ease:'power3.out'})},{scope:ref});
 const leave=contextSafe(()=>still()?close():gsap.to('.sheet',{y:60,opacity:0,duration:.25,onComplete:close}));
 return <dialog data-lenis-prevent ref={ref} aria-labelledby="case-title" onCancel={e=>{e.preventDefault();leave()}} onClick={e=>e.target===ref.current&&leave()}>
  <article className="sheet win" style={{'--c':project.color}}>
   <div className="bar"><span className="dots" aria-hidden="true"><i/><i/><i/></span><span>case-study</span><button className="btn sm" onClick={leave}><X size={15}/>{t('Close')}</button></div>
   <div className="case">
    <img src={project.image} alt={project.title+' preview'}/>
    <h3 id="case-title">{project.title}</h3><p>{t(project.text)}</p>
    <ul className="chips">{project.tech.map(n=><li key={n}>{hasBrand(n)&&<BrandIcon name={n} size={16}/>}{n}</li>)}</ul>
    <h4>{t('Background')}</h4><p>{t(project.challenge)}</p>
    <h4>{t('Features')}</h4><ul className="features">{project.features.map(s=><li key={s}>{t(s)}</li>)}</ul>
    {project.link&&<a className="btn" href={project.link} target="_blank" rel="noreferrer">{t('Visit project')}<ExternalLink size={18}/></a>}
   </div></article></dialog>;
}
export function Skills(){
 const t=useT();
 return <div className="stack" data-stagger>{skills.map(([title,color,names])=><section className="stack-row" key={title} style={{'--c':color}}>
  <h3>{t(title)}</h3>
  <ul>{names.map(n=><li key={n} tabIndex={0}><BrandIcon name={n} size={30}/>{n}<span className="tip">{t(about[n])}</span></li>)}</ul>
 </section>)}</div>;
}
const steps=[['learn','Learn','Exploring new technology and AI tools.','#4285F4'],['build','Build','Turning an idea into a product people can use.','#EA4335'],['share','Share','Discussing ideas and feedback with clients and teammates.','#34A853']];
// text, kind, group, left %, top %, rotation
const stickers=[['React','pill blue','learn',5,13,-3],['UI/UX','tag sky','learn',48,9,1],['Kotlin','pill white','learn',32,30,2],['Problem first','note','share',90,30,5],['Real projects','pill red','build',7,50,4],['PRD','tag rose','build',47,56,-8],['Freelance','stamp','share',96,2,12],['Laravel','pill black','build',80,66,-3],['Debugging','pill green','share',11,80,-4],['AI tools','tag mint','build',45,87,5],['Say hello','pill white','share',86,88,-6]];
export function Board(){
 const [theme,setTheme]=useState('paper');
 const t=useT();
 const ref=useRef(null);const [focus,setFocus]=useState(null);const [pinned,setPinned]=useState(null);const shown=focus||pinned;
 const {contextSafe}=useGSAP(()=>{
  const to=(t,v)=>!still()&&gsap.to(t,{duration:.25,overwrite:'auto',...v});
  const items=Draggable.create('.sticker',{bounds:ref.current,zIndexBoost:true,
   onPress(){to(this.target,{scale:1.12,filter:'drop-shadow(0 14px 10px rgba(16,16,16,.3))'})},
   onDrag(){to(this.target,{rotation:gsap.utils.clamp(-14,14,this.deltaX*1.2)})},
   onRelease(){to(this.target,{scale:1,rotation:0,filter:'drop-shadow(0 0 0 rgba(16,16,16,0))',duration:.7,ease:'elastic.out(1,.45)'})}});
  let w=innerWidth;const reset=()=>{if(w!==innerWidth){w=innerWidth;gsap.set('.sticker',{x:0,y:0})}};addEventListener('resize',reset);
  return()=>{removeEventListener('resize',reset);items.forEach(d=>d.kill())};
 },{scope:ref});
 const shuffle=contextSafe(()=>{const b=ref.current.getBoundingClientRect();gsap.utils.toArray('.sticker',ref.current).forEach(el=>{const r=el.getBoundingClientRect();
  gsap.to(el,{x:gsap.getProperty(el,'x')+gsap.utils.random(b.left+8,Math.max(b.left+8,b.right-r.width-8))-r.left,y:gsap.getProperty(el,'y')+gsap.utils.random(b.top+8,b.bottom-r.height-34)-r.top,duration:still()?0:.7,ease:'back.out(1.4)',overwrite:true})})});
 return <div className="meet">
  <div>
   <p className="eyebrow">{t('Playground')}</p><h2>{t('Play with how I work.')}</h2>
   <p className="lead">{t('A small desk of the things I do. Move them around, shuffle them, or pick a step below.')}</p>
   <ol>{steps.map(([k,h,d,c],i)=><li key={k}><button className="step" style={{'--c':c}} aria-pressed={pinned===k} onClick={()=>setPinned(p=>p===k?null:k)} onPointerEnter={e=>e.pointerType==='mouse'&&setFocus(k)} onPointerLeave={()=>setFocus(null)}><b>0{i+1}</b><span><strong>{t(h)}</strong>{t(d)}</span></button></li>)}</ol>
  </div>
  <div className="win"><div className="bar"><span className="dots" aria-hidden="true"><i/><i/><i/></span><span>{me.name.toLowerCase().replace(/\s+/g,'-')}.board</span><button className="btn sm" onClick={shuffle}><Shuffle size={15}/>{t('Shuffle')}</button></div>
   <div className="tools">{['paper','night','lime'].map(n=><button key={n} className={'swatch '+n} aria-label={n} aria-pressed={theme===n} onClick={()=>setTheme(n)}/>)}</div>
   <div className={'board '+theme} ref={ref}>
    {stickers.map(([n,kind,group,x,y,turn])=><div className="slot" key={n} style={{left:x+'%',top:y+'%',translate:`-${x}% -${y}%`}}><div className="sticker" data-group={group}><span className={`${kind} ${shown?(shown===group?'lit':'dim'):''}`} style={{rotate:turn+'deg'}}>{t(n)}</span></div></div>)}
    <div className="slot" style={{left:'60%',top:'42%',translate:'-60% -42%'}}><div className="sticker"><img src={mascot} alt="Mascot sticker" draggable="false"/></div></div>
    <p className="hint">{t('Drag the stickers. Hover or tap Learn, Build, or Share.')}</p>
   </div></div></div>;
}
export function Cursor(){
 const ref=useRef(null);
 useGSAP(()=>{const mm=gsap.matchMedia();mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)',()=>{
  const x=gsap.quickTo(ref.current,'x',{duration:.25}),y=gsap.quickTo(ref.current,'y',{duration:.25});
  const move=e=>{x(e.clientX);y(e.clientY);ref.current.classList.add('seen');ref.current.classList.toggle('hot',!!e.target.closest('a,button,.sticker'))};
  addEventListener('pointermove',move);return()=>removeEventListener('pointermove',move);});});
 return <div className="cursor" ref={ref} aria-hidden="true"/>;
}
