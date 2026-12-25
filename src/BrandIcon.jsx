// SVG paths from Simple Icons (CC0). Logos remain trademarks of their owners.
const files=import.meta.glob('./assets/brands/*.svg',{eager:true,query:'?url',import:'default'});
// Names whose file name differs from the lowercased label
const alias={'c++':'cpp','tailwind css':'tailwind','react js':'react','vue js':'vue','next.js':'nextjs','node.js':'nodejs','android studio':'androidstudio'};
const slug=name=>alias[name.toLowerCase()]??name.toLowerCase();
const path=name=>`./assets/brands/${slug(name)}.svg`;
export const hasBrand=name=>path(name) in files;
export default function BrandIcon({name,size=24,label=''}){
 return <img className="brand" data-brand={slug(name)} src={files[path(name)]} width={size} height={size} alt={label}/>;
}
