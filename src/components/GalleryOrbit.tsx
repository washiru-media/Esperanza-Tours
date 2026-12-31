"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

type GalleryItem = { id:string; title:string|null; caption:string|null; image_url:string };

export default function GalleryOrbit({ items }: { items: GalleryItem[] }) {
  const [active,setActive]=useState(0);
  const [outgoing,setOutgoing]=useState<number|null>(null);
  const [paused,setPaused]=useState(false);
  const [direction,setDirection]=useState(1);

  function go(next:number,dir=1) {
    if(items.length<2)return;
    const normalized=(next+items.length)%items.length;
    if(normalized===active)return;
    setOutgoing(active);
    setDirection(dir);
    setActive(normalized);
    window.setTimeout(()=>setOutgoing(null),850);
  }

  useEffect(()=>{
    if(paused||items.length<2)return;
    const timer=window.setInterval(()=>go(active+1,1),5200);
    return ()=>window.clearInterval(timer);
  },[active,paused,items.length]);

  if(!items.length)return null;
  const current=items[active];
  const orbitItems=items.map((item,index)=>({item,index})).filter(x=>x.index!==active);
  const count=Math.max(orbitItems.length,1);

  return <section className="overflow-hidden bg-[#fffaf5] py-16 sm:py-24">
    <div className="container">
      <div className="mb-9 text-center sm:mb-12">
        <p className="eyebrow">Moments worth remembering</p>
        <h2 className="serif mt-3 text-4xl text-[#24201d] sm:text-5xl">A glimpse of the journey</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#75685e]">A moving collection of places, people and experiences from the Esperanza world.</p>
      </div>
      <div className="gallery-orbit-stage">
        <div className="gallery-orbit-halo" aria-hidden="true"/>
        <div className="gallery-orbit-track" aria-hidden="true">
          {orbitItems.map(({item,index},position)=><button
            key={item.id}
            type="button"
            aria-label={`View ${item.title||"gallery photo"}`}
            onClick={()=>go(index,index>active?1:-1)}
            className="gallery-orbit-thumb"
            style={{"--orbit-index":position,"--orbit-count":count} as React.CSSProperties}
          >
            <img src={item.image_url} alt="" loading="lazy"/>
          </button>)}
        </div>
        <div className="gallery-orbit-center">
          {outgoing!==null&&<div key={`out-${items[outgoing].id}`} className={`gallery-center-image gallery-center-out gallery-center-out-${direction}`}><img src={items[outgoing].image_url} alt=""/></div>}
          <div key={current.id} className="gallery-center-image gallery-center-in">
            <img src={current.image_url} alt={current.title||"Esperanza Tourism gallery photograph"}/>
            <div className="gallery-center-shade"/>
            <div className="gallery-center-caption">
              {current.title&&<h3 className="serif text-xl text-white sm:text-2xl">{current.title}</h3>}
              {current.caption&&<p className="mt-1 max-w-xs text-xs leading-5 text-white/85">{current.caption}</p>}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-9 flex items-center justify-center gap-5">
        <button type="button" aria-label="Previous photo" onClick={()=>go(active-1,-1)} className="gallery-control"><ChevronLeft size={21}/></button>
        <span className="min-w-16 text-center text-xs font-semibold tracking-[.18em] text-[#75685e]">{String(active+1).padStart(2,"0")} <span className="text-[#f26a00]">/</span> {String(items.length).padStart(2,"0")}</span>
        <button type="button" aria-label="Next photo" onClick={()=>go(active+1,1)} className="gallery-control"><ChevronRight size={21}/></button>
        <button type="button" aria-label={paused?"Play gallery":"Pause gallery"} onClick={()=>setPaused(!paused)} className="gallery-control ml-1">{paused?<Play size={16}/>:<Pause size={16}/>}</button>
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {items.map((item,index)=><button key={item.id} type="button" aria-label={`Show photo ${index+1}`} onClick={()=>go(index,index>active?1:-1)} className={`h-1.5 rounded-full transition-all duration-300 ${index===active?"w-8 bg-[#f26a00]":"w-1.5 bg-[#d8c7b8] hover:bg-[#f26a00]"}`}/>)}
      </div>
    </div>
  </section>;
}
