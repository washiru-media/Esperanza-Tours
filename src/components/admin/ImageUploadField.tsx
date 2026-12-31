"use client";
import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Props = { value: string; onChange: (url: string) => void; folder: "destinations" | "packages" };
export default function ImageUploadField({ value, onChange, folder }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function upload(file?: File) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) {
      setMessage("Choose a JPG, PNG, WEBP or AVIF image."); return;
    }
    if (file.size > 8 * 1024 * 1024) { setMessage("Image must be 8 MB or smaller."); return; }
    setBusy(true); setMessage("");
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = folder + "/" + crypto.randomUUID() + "." + ext;
    const db = createClient();
    const { error } = await db.storage.from("esperanza-media").upload(path, file, { cacheControl: "3600", upsert: false, contentType: file.type });
    if (error) setMessage(error.message);
    else {
      const { data } = db.storage.from("esperanza-media").getPublicUrl(path);
      onChange(data.publicUrl);
      setMessage("Image uploaded and stored in Supabase.");
    }
    setBusy(false);
  }
  return <div className="grid gap-2">
    <span className="text-xs font-semibold text-[#48564e]">Upload image from your device</span>
    {value && <img src={value} alt="Selected upload preview" className="h-36 w-full rounded object-cover" />}
    <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={e => upload(e.target.files?.[0])} className="w-full border border-[#ded7ca] bg-white px-3 py-3 text-xs"/>
    {busy && <p className="text-xs text-[#9b7c48]">Uploading image to Supabase…</p>}
    {message && <p role="status" className="text-xs text-[#52665a]">{message}</p>}
    {value && <button type="button" onClick={() => { onChange(""); setMessage("Image removed from this record. The stored file remains in Supabase Storage."); }} className="justify-self-start text-xs text-red-700 underline">Remove image from record</button>}
    <p className="text-[11px] text-[#778078]">JPG, PNG, WEBP or AVIF · Maximum 8 MB. Files are stored in Supabase Storage.</p>
  </div>;
}
