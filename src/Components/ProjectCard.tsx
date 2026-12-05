import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { useTranslation } from "react-i18next";

interface ProjectCardProps {
  title: string;
  description: string;
  image?: string;
  technologies: string[];
  github?: string;
  demo?: string;
  live?: boolean;
}

const ProjectCard = ({
  title,
  description,
  image,
  technologies,
  github,
  demo,
  live,
}: ProjectCardProps) => {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full">
      <div className="relative overflow-hidden bg-gray-100">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex h-48 w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-600 px-6 text-center text-lg font-semibold text-white">
            {title}
          </div>
        )}

        {live && (
          <span className="absolute top-3 left-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-medium text-white">
            {t("projects.live")}
          </span>
        )}

        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-3 right-3 bg-white/90 text-gray-800 rounded-full p-2 shadow hover:bg-white transition-colors"
            aria-label={`Open ${title} on GitHub`}
          >
            <FaGithub className="w-4 h-4" />
          </a>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-bold text-xl text-gray-900 mb-3">
          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:underline"
            >
              <span>{title}</span>
              <FaGithub className="text-gray-700" />
            </a>
          ) : (
            <span>{title}</span>
          )}
        </h3>

        <p className="mb-4 text-sm leading-relaxed text-gray-600">{description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* boutons alignés en bas */}
        <div className="mt-auto flex gap-3 justify-center">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              <FaExternalLinkAlt size={14} />
              {t("projects.demo")}
            </a>
          )}

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium"
            >
              <FaGithub size={14} />
              {t("projects.code")}
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
