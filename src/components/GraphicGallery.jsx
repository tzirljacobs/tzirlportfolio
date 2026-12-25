import React, {useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Maximize2, X} from 'lucide-react';

const designs = [
  ['music','Music for the Jewish Soul','Cover design · Photoshop','A musical note and sheet music behind warm brown lettering.','#f0e4cb'],
  ['fitness','Personal training','Promotional flyer · Detail','White condensed lettering on black brushstrokes with orange accents.','#eedcd2'],
  ['artist','Judaica paintings','Artist flyer · Detail','Script lettering, delicate foliage and a row of paintings.','#e1ece4'],
  ['invitation','Save the date','Invitation · Detail','A blue floral wash frames staggered black serif type.','#dde7f2'],
];
export default function GraphicGallery(){
  const dialog=useRef(null);
  const [index,select]=useState(0);
  const [file,title,type,alt]=designs[index];
  const move=step=>select(i=>(i+step+designs.length)%designs.length);
  return <section id="graphic-design" className="mt-12">
    <p className="eyebrow">Selected print work</p>
    <h2 className="text-3xl font-semibold mt-2 mb-6">Graphic design gallery</h2>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {designs.map(([src,name,category,description,color],i)=>
        <button key={src} className="group text-left flex flex-col" onClick={()=>{select(i);dialog.current.showModal();}}>
          <span style={{backgroundColor:color}} className="relative w-full aspect-[4/5] rounded-xl flex items-center justify-center">
            <img loading="lazy" className="w-4/5 max-h-[84%] shadow-md motion-safe:transition-transform motion-safe:group-hover:scale-105" alt={description} src={'/design/'+src+'.jpg'}/>
            <Maximize2 aria-hidden="true" size={16} className="absolute right-2 bottom-2"/>
          </span>
          <strong className="mt-3">{name}</strong>
          <span className="text-sm text-slate-600">{category}</span>
        </button>)}
    </div>
    <dialog ref={dialog} aria-label="Graphic design gallery" className="m-auto rounded-xl w-[94vw] max-w-3xl bg-white p-4 text-navy backdrop:bg-black/75"
      onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1); if(e.key==='ArrowRight')move(1);}}>
      <div className="flex justify-between items-center mb-2">
        <p aria-live="polite"><strong>{title}</strong><br/>{type}</p>
        <button className="p-3" aria-label="Close gallery" onClick={()=>dialog.current.close()}><X/></button>
      </div>
      <img className="max-h-[65vh] mx-auto" src={'/design/'+file+'.jpg'} alt={alt}/>
      <div className="flex justify-between items-center mt-2">
        <button className="p-3" aria-label="Previous design" onClick={()=>move(-1)}><ArrowLeft/></button>
        {index+1} / {designs.length}
        <button className="p-3" aria-label="Next design" onClick={()=>move(1)}><ArrowRight/></button>
      </div>
    </dialog>
  </section>;
}
