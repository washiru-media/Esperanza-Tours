"use client";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Props = { value: string; onChange: (url: string) => void; folder: "destinations" | "packages" };

export default function ImageUploadField({ value, onChange, folder }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [localPreview, setLocalPreview] = useState("");

  useEffect(() => {
    return () => {
      if (localPreview) URL.revokeObjectURL(localPreview);
    };
  }, [localPreview]);

  async function upload(file?: File) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) {
      setMessage("Choose a JPG, PNG, WEBP or AVIF image.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setMessage("Image must be 8 MB or smaller.");
      return;
    }

    setLocalPreview(URL.createObjectURL(file));
    setBusy(true);
    setMessage("Preview ready. Uploading image to Supabase…");

    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const path = folder + "/" + crypto.randomUUID() + "." + ext;
      const db = createClient();
      const { error } = await db.storage
        .from("esperanza-media")
        .upload(path, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type,
        });

      if (error) {
        setMessage("Preview is shown, but upload failed: " + error.message);
        return;
      }

      const { data } = db.storage.from("esperanza-media").getPublicUrl(path);
      onChange(data.publicUrl);
      setMessage("Image uploaded and stored in Supabase.");
    } catch (error) {
      setMessage(
        "Preview is shown, but upload failed: " +
          (error instanceof Error ? error.message : "Please try again.")
      );
    } finally {
      setBusy(false);
    }
  }

  function removeImage() {
    onChange("");
    setLocalPreview("");
    if (input.current) input.current.value = "";
    setMessage("Image removed from this record. The stored file remains in Supabase Storage.");
  }

  const previewSource = value || localPreview;

  return (
    <div className="grid gap-2">
      <span className="text-xs font-semibold text-[#48564e]">Upload image from your device</span>
      {previewSource ? (
        <img
          src={previewSource}
          alt="Selected destination or package preview"
          className="h-36 w-full rounded object-cover"
          onError={() => setMessage("The image preview could not be displayed. Please choose another image.")}
        />
      ) : (
        <div className="flex h-36 w-full items-center justify-center rounded border border-dashed border-[#ded7ca] bg-[#faf8f3] text-xs text-[#778078]">
          Image preview will appear here
        </div>
      )}
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        onChange={e => upload(e.target.files?.[0])}
        className="w-full border border-[#ded7ca] bg-white px-3 py-3 text-xs"
      />
      {busy && <p className="text-xs text-[#9b7c48]">Uploading image to Supabase…</p>}
      {message && <p role="status" className="text-xs text-[#52665a]">{message}</p>}
      {previewSource && (
        <button
          type="button"
          onClick={removeImage}
          className="justify-self-start text-xs text-red-700 underline"
        >
          Remove image from record
        </button>
      )}
      <p className="text-[11px] text-[#778078]">
        JPG, PNG, WEBP or AVIF · Maximum 8 MB. Files are stored in Supabase Storage.
      </p>
    </div>
  );
}
