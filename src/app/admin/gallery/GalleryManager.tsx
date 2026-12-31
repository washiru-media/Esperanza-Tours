"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type GalleryImage = { id:string; title:string|null; caption:string|null; image_url:string; is_published:boolean; display_order:number };
export default function GalleryManager({initialImages}:{initialImages:GalleryImage[]}) {
 const [items,setItems]=useState(initialImages);
 const [title,setTitle]=useState(""); const [caption,setCaption]=useState(""); const [file,setFile]=useState<File|null>(null);
 const [busy,setBusy]=useState(false); const [message,setMessage]=useState("");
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
   setMessage("Image uploaded. Publish it when ready.");
  } catch(err) {setMessage(err instanceof Error?err.message:"Upload failed. Please try again.");}
  finally{setBusy(false);}
 }
 async function update(id:string,patch:Partial<GalleryImage>){
  const db=createClient();const {error}=await db.from("gallery_images").update(patch).eq("id",id);
  if(error){setMessage(error.message);return;}setItems(prev=>prev.map(x=>x.id===id?{...x,...patch}:x));setMessage("Gallery updated.");
 }
 async function remove(id:string){
  if(!window.confirm("Delete this gallery entry?"))return;
  const db=createClient();const {error}=await db.from("gallery_images").delete().eq("id",id);
  if(error){setMessage(error.message);return;}setItems(prev=>prev.filter(x=>x.id!==id));setMessage("Gallery entry deleted. The stored image file remains in storage.");
 }
 return <div><form onSubmit={addImage} className="mb-10 grid gap-4 border border-[#ead9ca] bg-white p-6 sm:grid-cols-2">
  <div className="sm:col-span-2"><h2 className="serif text-2xl text-[#24201d]">Add gallery photo</h2><p className="mt-1 text-xs text-[#75685e]">Images are stored in your Supabase esperanza-media bucket.</p></div>
  <label className="grid gap-2 text-xs font-semibold text-[#4b4038]">Photo title<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Sunrise over the Maasai Mara" className="border border-[#ead9ca] bg-[#fffaf5] p-3"/></label>
  <label className="grid gap-2 text-xs font-semibold text-[#4b4038]">Caption<input value={caption} onChange={e=>setCaption(e.target.value)} placeholder="A short description (optional)" className="border border-[#ead9ca] bg-[#fffaf5] p-3"/></label>
  <label className="grid gap-2 text-xs font-semibold text-[#4b4038] sm:col-span-2">Choose image<input id="gallery-file" type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={e=>setFile(e.target.files?.[0]??null)} className="border border-[#ead9ca] bg-[#fffaf5] p-3"/></label>
  <div className="flex flex-wrap items-center gap-4 sm:col-span-2"><button disabled={busy} className="btn-primary disabled:opacity-50">{busy?"Uploading…":"Upload photo"}</button><span role="status" className="text-xs text-[#75685e]">{message}</span></div>
 </form>
 <div className="mb-4 flex items-end justify-between"><h2 className="serif text-2xl text-[#24201d]">Gallery library</h2><span className="text-xs text-[#75685e]">{items.length} photos</span></div>
 {items.length===0?<p className="border border-dashed border-[#ead9ca] p-10 text-center text-sm text-[#75685e]">No gallery photos yet. Upload your first photo above.</p>:<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map(item=><article key={item.id} className="overflow-hidden border border-[#ead9ca] bg-white"><img src={item.image_url} alt={item.title||"Esperanza Tourism gallery"} className="h-52 w-full object-cover"/><div className="grid gap-3 p-4"><p className="font-semibold text-[#24201d]">{item.title||"Untitled photo"}</p>{item.caption&&<p className="text-xs text-[#75685e]">{item.caption}</p>}<label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={item.is_published} onChange={e=>update(item.id,{is_published:e.target.checked})}/> Published on website</label><label className="grid gap-1 text-xs">Display order<input type="number" value={item.display_order} onChange={e=>update(item.id,{display_order:Number(e.target.value)})} className="w-24 border border-[#ead9ca] p-2"/></label><button type="button" onClick={()=>remove(item.id)} className="justify-self-start text-xs font-semibold text-red-700 underline">Delete entry</button></div></article>)}</div>}
 </div>;
}
