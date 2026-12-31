"use client";

import { useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type GalleryImage = { id:string; title:string|null; caption:string|null; image_url:string; is_published:boolean; display_order:number };
type Filter = "all" | "published" | "drafts";

export default function GalleryManager({initialImages}:{initialImages:GalleryImage[]}) {
 const [items,setItems]=useState(initialImages);
 const [title,setTitle]=useState(""); const [caption,setCaption]=useState(""); const [file,setFile]=useState<File|null>(null);
 const [busy,setBusy]=useState(false); const [message,setMessage]=useState("");
 const [search,setSearch]=useState(""); const [filter,setFilter]=useState<Filter>("all");
 const [uploadOpen,setUploadOpen]=useState(false);
 const published=items.filter(x=>x.is_published).length;
 const visible=useMemo(()=>items.filter(item=>{
  const matchesFilter=filter==="all"||(filter==="published"?item.is_published:!item.is_published);
  const q=search.trim().toLowerCase();
  return matchesFilter&&(!q||[item.title,item.caption].some(v=>v?.toLowerCase().includes(q)));
 }).sort((a,b)=>a.display_order-b.display_order),[items,filter,search]);

 async function addImage(e:React.FormEvent<HTMLFormElement>) {
  e.preventDefault(); if(!file){setMessage("Please choose an image.");return;}
  if(!["image/jpeg","image/png","image/webp","image/avif"].includes(file.type)||file.size>8*1024*1024){setMessage("Use JPG, PNG, WEBP or AVIF up to 8 MB.");return;}
  setBusy(true);setMessage("Uploading image…");
  try {
   const db=createClient(); const ext=file.name.split(".").pop()?.toLowerCase()||"jpg"; const path="gallery/"+crypto.randomUUID()+"."+ext;
   const uploaded=await db.storage.from("esperanza-media").upload(path,file,{cacheControl:"3600",upsert:false,contentType:file.type});
   if(uploaded.error) throw uploaded.error;
   const {data:{publicUrl}}=db.storage.from("esperanza-media").getPublicUrl(path);
   const {data,error}=await db.from("gallery_images").insert({title:title.trim()||null,caption:caption.trim()||null,image_url:publicUrl,is_published:false,display_order:items.length}).select("*").single();
   if(error) throw error;
   setItems(prev=>[data as GalleryImage,...prev]);setTitle("");setCaption("");setFile(null);
   const input=document.getElementById("gallery-file") as HTMLInputElement|null;if(input)input.value="";
   setMessage("Photo uploaded successfully. Publish it when ready.");
  } catch(err) {setMessage(err instanceof Error?err.message:"Upload failed. Please try again.");}
  finally{setBusy(false);}
 }
 async function update(id:string,patch:Partial<GalleryImage>){
  const db=createClient();const {error}=await db.from("gallery_images").update(patch).eq("id",id);
  if(error){setMessage(error.message);return;}setItems(prev=>prev.map(x=>x.id===id?{...x,...patch}:x));setMessage("Gallery updated.");
 }
 async function remove(id:string){
  if(!window.confirm("Delete this gallery entry? The image file itself will remain in Supabase Storage."))return;
  const db=createClient();const {error}=await db.from("gallery_images").delete().eq("id",id);
  if(error){setMessage(error.message);return;}setItems(prev=>prev.filter(x=>x.id!==id));setMessage("Gallery entry deleted.");
 }

 return <div className="space-y-7">
  <div className="grid grid-cols-3 gap-3">
   <div className="border border-[#ead9ca] bg-white p-4"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#8b6b56]">Total photos</p><p className="serif mt-1 text-3xl text-[#24201d]">{items.length}</p></div>
   <div className="border border-[#ead9ca] bg-white p-4"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#8b6b56]">Published</p><p className="serif mt-1 text-3xl text-[#f26a00]">{published}</p></div>
   <div className="border border-[#ead9ca] bg-white p-4"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#8b6b56]">Drafts</p><p className="serif mt-1 text-3xl text-[#24201d]">{items.length-published}</p></div>
  </div>

  <section className="overflow-hidden border border-[#ead9ca] bg-white">
   <button type="button" onClick={()=>setUploadOpen(!uploadOpen)} aria-expanded={uploadOpen} className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5">
    <span><span className="block text-sm font-bold text-[#24201d]">Add new photos</span><span className="mt-1 block text-xs text-[#75685e]">Upload images from your device to Supabase Storage.</span></span>
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fff0e5] text-xl font-semibold text-[#d65300]">{uploadOpen?"−":"+"}</span>
   </button>
   {uploadOpen&&<form onSubmit={addImage} className="grid gap-3 border-t border-[#ead9ca] bg-[#fffaf5] p-4 sm:grid-cols-2 sm:p-5">
    <label className="grid gap-1.5 text-xs font-semibold text-[#4b4038]">Photo title<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Sunrise over the Maasai Mara" className="min-w-0 border border-[#ead9ca] bg-white p-2.5"/></label>
    <label className="grid gap-1.5 text-xs font-semibold text-[#4b4038]">Caption<input value={caption} onChange={e=>setCaption(e.target.value)} placeholder="Short description (optional)" className="min-w-0 border border-[#ead9ca] bg-white p-2.5"/></label>
    <label className="grid gap-1.5 text-xs font-semibold text-[#4b4038] sm:col-span-2">Choose image (JPG, PNG, WEBP or AVIF · max 8 MB)<input id="gallery-file" type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={e=>setFile(e.target.files?.[0]??null)} className="min-w-0 border border-[#ead9ca] bg-white p-2 text-xs"/></label>
    <div className="flex flex-wrap items-center gap-3 sm:col-span-2"><button disabled={busy} className="btn-primary disabled:opacity-50">{busy?"Uploading…":"Upload photo"}</button><span role="status" className="text-xs text-[#75685e]">{message}</span></div>
   </form>}
  </section>

  <section>
   <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
    <div><h2 className="serif text-2xl text-[#24201d]">Gallery library</h2><p className="mt-1 text-xs text-[#75685e]">Compact view · Select a photo to publish or manage it.</p></div>
    <span className="text-xs text-[#75685e]">{visible.length} of {items.length} photos</span>
   </div>
   <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search photo titles or captions…" className="w-full border border-[#ead9ca] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#f26a00] sm:max-w-xs"/>
    <div className="flex flex-wrap gap-1 rounded-lg bg-[#f3e9df] p-1">
     {(["all","published","drafts"] as Filter[]).map(value=><button key={value} type="button" onClick={()=>setFilter(value)} className={`rounded-md px-3 py-2 text-[11px] font-bold capitalize transition ${filter===value?"bg-white text-[#d65300] shadow-sm":"text-[#75685e] hover:text-[#24201d]"}`}>{value}</button>)}
    </div>
   </div>

   {items.length===0?<p className="border border-dashed border-[#ead9ca] bg-white p-10 text-center text-sm text-[#75685e]">No gallery photos yet. Open Add new photos to upload your first image.</p>:visible.length===0?<p className="border border-dashed border-[#ead9ca] bg-white p-8 text-center text-sm text-[#75685e]">No photos match this search or filter.</p>:
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
     {visible.map(item=><article key={item.id} className="group min-w-0 overflow-hidden rounded-lg border border-[#ead9ca] bg-white transition hover:-translate-y-0.5 hover:border-[#f2a36c] hover:shadow-lg">
      <div className="relative h-24 overflow-hidden bg-[#f3e9df] sm:h-28">
       <img src={item.image_url} alt={item.title||"Esperanza Tourism gallery"} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
       <span className={`absolute left-2 top-2 rounded-full px-2 py-1 text-[9px] font-bold uppercase tracking-wide shadow-sm ${item.is_published?"bg-[#e7f4e9] text-[#24633a]":"bg-white/95 text-[#75685e]"}`}>{item.is_published?"Live":"Draft"}</span>
      </div>
      <div className="space-y-2 p-2.5">
       <p className="truncate text-xs font-bold text-[#24201d]" title={item.title||"Untitled photo"}>{item.title||"Untitled photo"}</p>
       {item.caption&&<p className="truncate text-[10px] text-[#75685e]" title={item.caption}>{item.caption}</p>}
       <div className="flex items-center justify-between gap-1 border-t border-[#f0e7df] pt-2">
        <label className="flex min-w-0 items-center gap-1.5 text-[10px] font-medium text-[#4b4038]"><input type="checkbox" checked={item.is_published} onChange={e=>update(item.id,{is_published:e.target.checked})} className="accent-[#f26a00]"/> Publish</label>
        <button type="button" onClick={()=>remove(item.id)} aria-label={`Delete ${item.title||"photo"}`} title="Delete photo" className="rounded px-2 py-1 text-[10px] font-semibold text-red-700 hover:bg-red-50">Delete</button>
       </div>
       <label className="flex items-center justify-between gap-2 text-[10px] text-[#75685e]">Order<input type="number" value={item.display_order} onChange={e=>update(item.id,{display_order:Number(e.target.value)})} className="w-14 border border-[#ead9ca] bg-[#fffaf5] px-1.5 py-1 text-xs text-[#24201d]"/></label>
      </div>
     </article>)}
    </div>}
  </section>
 </div>;
}
