"use client";

import Image from "next/image";
import { useState } from "react";

type Slide = { src: string; width: number; height: number; caption: string; alt: string };
type Props = {
  id: string;
  title: string;
  description?: string;
  photos: Slide[];
};

export function ProjectStage({ id, title, description, photos }: Props) {
  const [index, setIndex] = useState(0);
  const selected = photos[index];

  return <section id={id} aria-labelledby={id + "-title"}
    className="mt-10 grid min-w-0 gap-5 border-t border-ink/15 pt-7 lg:grid-cols-[1.7fr_1fr] lg:gap-x-10 lg:gap-y-6">
    <div className="min-w-0 self-end lg:col-start-2 lg:row-start-1">
      <h2 id={id + "-title"} className="font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
      <p className="mt-3 max-w-2xl leading-7 text-ink/75">{description}</p>
    </div>
    <figure className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
      <a href={selected.src} target="_blank" rel="noopener" className="group relative block bg-smoke/20">
        <Image src={selected.src} width={selected.width} height={selected.height} alt={selected.alt}
          className="h-auto w-full" unoptimized />
        <span aria-hidden="true" className="absolute bottom-3 end-3 bg-porcelain/95 px-3 py-1 text-lg transition group-hover:bg-white"><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 16 16 4 M5 4h11v11" /></svg></span>
      </a>
      <figcaption aria-live="polite" aria-atomic="true" className="mt-3 flex items-baseline gap-4 text-sm leading-6 text-ink/75">
        <bdi dir="ltr" className="shrink-0 tabular-nums text-bronze">{index + 1} / {photos.length}</bdi>
        {selected.caption}
      </figcaption>
    </figure>
    <div role="group" aria-label={title}
      className={`grid min-w-0 gap-2 self-start sm:gap-3 lg:col-start-2 lg:row-start-2 ${photos.length > 6 ? "grid-cols-4" : "grid-cols-3"}`}
      onKeyDown={event => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const forward = (event.key === "ArrowRight") !== (document.documentElement.dir === "rtl");
        const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
        const from = buttons.indexOf(event.target as HTMLButtonElement);
        const next = (from + (forward ? 1 : -1) + photos.length) % photos.length;
        setIndex(next);
        buttons[next].focus();
      }}>
      {photos.map((item, i) => (
        <button type="button" aria-label={item.caption} aria-pressed={index === i} key={item.src}
          onClick={() => setIndex(i)}
          className="relative flex min-h-11 items-center bg-smoke/20 transition hover:opacity-90 aria-pressed:ring-2 aria-pressed:ring-bronze aria-pressed:ring-offset-2 aria-pressed:ring-offset-porcelain">
          <Image src={item.src} alt="" width={item.width} height={item.height}
            sizes="(min-width: 1024px) 140px, (min-width: 640px) 30vw, 32vw" className="h-auto w-full" />
        </button>
      ))}
    </div>
  </section>;
}
