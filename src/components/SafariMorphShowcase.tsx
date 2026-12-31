"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

const scenes = [
  { group: "The African Big Five", title: "The kings of the wild", place: "Kenya's iconic safari country", image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1800&q=88", tag: "WILDLIFE" },
  { group: "African Cats", title: "Grace in every movement", place: "Meet Africa's most elusive hunters", image: "https://images.unsplash.com/photo-1534567110243-8875d64ca8ff?auto=format&fit=crop&w=1800&q=88", tag: "BIG CATS" },
  { group: "National Parks", title: "Landscapes without limits", place: "Explore Kenya's extraordinary parks", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=88", tag: "WILD PLACES" },
  { group: "National Reserves", title: "Into the heart of the reserve", place: "Discover untamed horizons", image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1800&q=88", tag: "THE RESERVES" },
  { group: "Heritage", title: "Stories carved by time", place: "Experience the cultures and heritage of Africa", image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1800&q=88", tag: "CULTURE" },
  { group: "Monuments & Statues", title: "Landmarks with a story", place: "A journey through history and place", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1800&q=88", tag: "LANDMARKS" },
  { group: "Elephant Country", title: "A giant presence", place: "Unforgettable encounters in the wild", image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&w=1800&q=88", tag: "WILDLIFE" },
  { group: "The Great Outdoors", title: "Follow the call of adventure", place: "Wide open spaces. Endless possibility.", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=88", tag: "ADVENTURE" },
];

export default function SafariMorphShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((current) => {
        const choices = scenes.map((_, index) => index).filter((index) => index !== current);
        return choices[Math.floor(Math.random() * choices.length)];
      });
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const scene = scenes[active];
  const move = (direction: number) => setActive((current) => (current + direction + scenes.length) % scenes.length);

  return (
    <div
      className="safari-showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
      aria-label="Discover African wildlife, parks and heritage"
    >
      <div className="safari-showcase-image" key={scene.image + active}>
        <img src={scene.image} alt={scene.group} />
        <div className="safari-showcase-vignette" />
      </div>
      <div className="safari-showcase-content">
        <div className="safari-showcase-copy" key={scene.title}>
          <span className="safari-showcase-tag"><Sparkles size={12} /> {scene.tag}</span>
          <p className="safari-showcase-category">{scene.group}</p>
          <h2>{scene.title}</h2>
          <p className="safari-showcase-place">{scene.place}</p>
        </div>
        <div className="safari-showcase-controls">
          <div className="safari-showcase-dots" aria-label="Choose a featured scene">
            {scenes.map((item, index) => (
              <button
                key={item.group}
                type="button"
                aria-label={`Show ${item.group}`}
                aria-current={index === active ? "true" : undefined}
                className={index === active ? "active" : ""}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" className="safari-showcase-arrow" aria-label="Previous scene" onClick={() => move(-1)}><ChevronLeft size={18} /></button>
            <button type="button" className="safari-showcase-arrow" aria-label="Next scene" onClick={() => move(1)}><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
      <div className="safari-showcase-index"><span>0{active + 1}</span><i />08</div>
    </div>
  );
}
