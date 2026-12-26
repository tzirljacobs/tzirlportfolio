import React, {useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Maximize2, X} from 'lucide-react';

const designs = [
  ['mountain','Atnachta','Hospitality branding','Navy rooflines above a Hebrew wordmark with gold accents.','#e0e8ed'],
  ['navcar','Navcar','Commercial advertising','White truck illustration against a dark workshop photograph.','#e6e1dd'],
  ['wellness','Emotional health','Event flyer','Food photography and soft organic shapes frame a wellness workshop invitation.','#ebe6d9'],
  ['training','Personal training','Promotional flyer','White condensed lettering on black brushstrokes with orange accents.','#f6e3d8'],
  ['monogram','HZ monogram','Visual identity','Gold initials joined by a sweeping flourish.','#f0e9db'],
  ['blue','Save the date','Bilingual invitation','Blue watercolour flowers frame English and Hebrew type.','#dde7f2'],
];
export default function GraphicGallery(){
  const dialog=useRef(null);
  const [index,select]=useState(0);
  const [file,title,type,alt]=designs[index];
  const move=step=>select(i=>(i+step+designs.length)%designs.length);
  return <section id="graphic-design" className="mt-12 scroll-mt-24">
    <p className="eyebrow">Branding &amp; print</p>
    <h2 className="text-3xl font-semibold mt-2 mb-6">Graphic design gallery</h2>
    <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
      {designs.map(([src,name,category,description,color],i)=>
        <button key={src} className="group text-left flex flex-col" onClick={()=>{select(i);dialog.current.showModal();}}>
          <span style={{backgroundColor:color}} className="relative w-full aspect-square rounded-xl flex items-center justify-center">
            <img loading="lazy" className="max-w-[82%] max-h-[84%] object-contain shadow-md motion-safe:transition-transform motion-safe:group-hover:scale-105" alt={description} src={'/design/'+src+'.jpg'}/>
            <Maximize2 aria-hidden="true" size={13} className="absolute right-1 bottom-1"/>
          </span>
          <strong className="mt-2 text-xs md:text-sm">{name}</strong>
          <span className="sr-only">{category}</span>
        </button>)}
    </div>
    <dialog ref={dialog} aria-label="Graphic design gallery" className="m-auto rounded-xl w-[94vw] max-w-3xl bg-white p-4 text-navy backdrop:bg-black/75"
      onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1); if(e.key==='ArrowRight')move(1);}}>
      <div className="flex justify-between items-center mb-2">
        <p aria-live="polite"><strong>{title}</strong><br/>{type}</p>
        <button className="p-3" aria-label="Close gallery" onClick={()=>dialog.current.close()}><X/></button>
      </div>
      <img className="max-h-[65dvh] object-contain mx-auto" src={'/design/'+file+'.jpg'} alt={alt}/>
      <div className="flex justify-between items-center mt-2">
        <button className="p-3" aria-label="Previous design" onClick={()=>move(-1)}><ArrowLeft/></button>
        {index+1} / {designs.length}
        <button className="p-3" aria-label="Next design" onClick={()=>move(1)}><ArrowRight/></button>
      </div>
    </dialog>
  </section>;
}
