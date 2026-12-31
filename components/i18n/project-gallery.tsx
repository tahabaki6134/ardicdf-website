import Image from "next/image";
import type { Project } from "@/lib/projects";
import type { ProjectCopy } from "@/lib/i18n/content";
import { ProjectStage } from "./project-stage";

export function ProjectOpening({ project, copy, children }: { project: Project; copy: ProjectCopy; children: React.ReactNode }) {
  return <div className="project-opening grid min-w-0 items-center gap-x-10 md:grid-cols-[0.88fr_1.12fr]">
    <h1 className="max-w-lg self-end text-balance font-display text-4xl leading-tight tracking-tight lg:text-5xl xl:text-6xl">
      {copy.title}
    </h1>
    <a className="mt-5 block md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0" href="#final">
      <Image className="h-auto w-full" width={1536} height={1152} priority unoptimized src={project.image} alt={copy.gallery?.[0]?.alt || copy.title} />
    </a>
    <div className="min-w-0 self-start">
      <p className="mt-5 max-w-xl leading-7 text-ink/75 lg:text-lg lg:leading-8">{copy.description}</p>
      {children}
      <nav className="mt-4 flex flex-wrap gap-x-6" aria-label={copy.title}>
        {copy.galleryGroups?.map(group => (
          <a href={"#" + group.id} key={group.id} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-bronze underline underline-offset-4 hover:text-ink">
            {group.title} <span aria-hidden="true">↓</span>
          </a>
        ))}
      </nav>
    </div>
  </div>;
}

export function ProjectGallery({ project, copy }: { project: Project; copy: ProjectCopy }) {
  if (!project.gallery?.length) return null;
  if (copy.galleryGroups?.length && copy.gallery) {
    const captions = copy.gallery;
    const slides = project.gallery.map((image, index) => ({ ...image, ...captions[index] }));
    return <>
      {copy.galleryGroups.map((group, index) => (
        <ProjectStage key={group.id} id={group.id} title={group.title} description={copy.details?.[index]}
          photos={slides.slice(group.start, group.start + group.count)} />
      ))}
      {copy.note && <p className="mt-7 max-w-3xl text-sm leading-7 text-ink/65">{copy.note}</p>}
    </>;
  }
  const [cover, ...details] = project.gallery;
  function figure(item: typeof cover, index: number) {
    const caption = copy.gallery?.[index];
    return <figure key={item.src}>
      <a href={item.src} target="_blank" rel="noopener" className="group block" aria-label={caption?.alt || copy.title}>
        <Image src={item.src} alt={caption?.alt || copy.title} width={item.width} height={item.height}
          priority={index === 0} sizes={index === 0 ? "(min-width:1024px) 900px, 90vw" : "(min-width:640px) 45vw, 90vw"}
          className="h-auto max-h-[78vh] w-full bg-smoke/20 object-contain transition group-hover:opacity-90" />
      </a>
      {caption && <figcaption className="mt-3 border-b border-ink/15 pb-4 text-sm leading-7 text-ink/70">{caption.caption} <span aria-hidden="true">↗</span></figcaption>}
    </figure>;
  }
  if (project.id === "astronaut-monkey-mascot") {
    return <div className="mt-8 grid max-w-5xl items-start gap-7 sm:grid-cols-2">{project.gallery.map(figure)}</div>;
  }
  return <div className="mt-8 max-w-5xl">
    {figure(cover, 0)}
    <div className="mt-7 grid items-start gap-7 sm:grid-cols-2">{details.map((item, index) => figure(item, index + 1))}</div>
    {copy.note && <p className="mt-6 max-w-3xl text-sm leading-7 text-ink/65">{copy.note}</p>}
  </div>;
}
