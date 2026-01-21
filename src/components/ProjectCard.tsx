import type { Project } from "../types/project";

type ProjectCardProps = {
  project: Project;
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  const { title, description, tech, liveUrl, repoUrl, imageSrc, featured } =
    project;

  return (
    <article
      className="
        rounded-2xl bg-white/80 backdrop-blur
        shadow-sm ring-1 ring-black/5
        overflow-hidden
        hover:shadow-md hover:-translate-y-0.5 transition
      "
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={`${title} preview`}
          className="h-44 w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="h-44 w-full bg-gradient-to-br from-gray-100 to-gray-200" />
      )}

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>

          {featured && (
            <span className="shrink-0 rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
              Featured
            </span>
          )}
        </div>

        <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {tech.map((t) => (
            <span
              key={t}
              className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700"
            >
              {t}
            </span>
          ))}
        </div>

        {(liveUrl || repoUrl) && (
          <div className="mt-5 flex flex-wrap gap-2">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 transition"
              >
                Live
              </a>
            )}

            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 transition"
              >
                GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
