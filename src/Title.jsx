export default function Title({children}){
 return <h2 className="title mb-10 text-[2.5rem] min-[601px]:text-[clamp(3rem,9vw,8rem)] font-black uppercase leading-[.95] [font-stretch:75%]">{children.split(' ').map((w,i)=><span className="wm" key={i}><span>{w}</span></span>)}</h2>;
}
