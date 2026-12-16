"use client";
import Image from 'next/image';
import { useState } from 'react';
export default function Gallery({ images, alt }: {images:string[];alt:string}) {
 const [index,setIndex]=useState(0);
 const [zoom,setZoom]=useState(false);
 return <div><button type="button" aria-label={zoom?'Zoom out':'Zoom in'} onClick={()=>setZoom(!zoom)} className="relative block aspect-[3/2] w-full overflow-hidden bg-panel"><Image src={images[index]} alt={alt} fill sizes="(min-width:1024px) 55vw,100vw" className={`object-contain transition-transform motion-reduce:transition-none ${zoom?'scale-150':'scale-100'}`} preload={index===0}/></button><p className="mt-2 text-xs text-muted">Select image to zoom.</p>{images.length>1 && <div className="mt-3 flex gap-2 overflow-x-auto">{images.map((image,i)=><button key={image} type="button" aria-label={`View image ${i+1}`} aria-pressed={i===index} onClick={()=>{setIndex(i);setZoom(false)}} className={`relative aspect-[3/2] w-24 shrink-0 border ${i===index?'border-gold':'border-white/15'}`}><Image src={image} alt="" fill sizes="96px" className="object-contain"/></button>)}</div>}</div>;
}
