import Tags from "./Tags.tsx";

export type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  image?: { src: string; alt: string; width: number; height: number };
  /** Classes de placement dans la grille */
  className?: string;
  /** Classes de cadrage de l'image, par défaut recadrée par le bas */
  imageFit?: string;
  /** Image à côté du texte sur grand écran */
  horizontal?: boolean;
};

function ProjectCard({
  title,
  category,
  description,
  tags,
  image,
  imageFit = "object-cover",
  className = "",
  horizontal,
}: Project) {
  return (
    <article
      className={`card flex flex-col gap-4 px-5 py-3 ${horizontal ? "lg:flex-row lg:gap-6" : ""} ${className}`}
    >
      {image && (
        <img
          {...image}
          loading="lazy"
          className={`h-auto w-full rounded-md border border-line object-top ${horizontal ? "lg:w-3/5 lg:self-center" : `aspect-video ${imageFit}`}`}
        />
      )}

      <div
        className={`flex flex-1 flex-col gap-4 ${horizontal ? "lg:justify-center" : ""}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-subhead font-semibold">{title}</h3>
          <p className="rounded-md bg-accent px-1.5 font-display text-label">
            {category}
          </p>
        </div>
        <p className="font-display text-label">{description}</p>
        <Tags items={tags} className={horizontal ? "" : "mt-auto"} />
      </div>
    </article>
  );
}

export default ProjectCard;
