import { useTranslation } from "react-i18next";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    id: "felicita",
    image: "/images/felicita-suggestions.png",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    github: "https://github.com/HamidBersi/Felicita-suggestion",
    demo: "https://felicita-suggestion.vercel.app",
    live: true,
  },
  {
    id: "grappa",
    image: "/images/la-grappa.png",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    github: "https://github.com/HamidBersi/La-Grappa-menu",
    demo: "https://la-grappa-menu.vercel.app",
    live: true,
  },
  {
    id: "site",
    image: "/images/felicita-site.jpg",
    technologies: ["Next.js", "TypeScript", "next-intl"],
    github: "https://github.com/HamidBersi/Feliccita-Site",
    demo: "https://feliccita-site.vercel.app",
    live: true,
  },
  {
    id: "restogest",
    image: "/images/RestoGestio-photo.jpg",
    technologies: ["React", "Express", "PostgreSQL", "Docker"],
    github: "https://github.com/HamidBersi/RestoGest",
  },
  {
    id: "supply",
    technologies: ["Next.js", "TypeScript", "Auth.js"],
    github: "https://github.com/HamidBersi/SupplyTable",
    demo: "https://supply-table.vercel.app",
  },
  {
    id: "alentours",
    technologies: ["React", "TypeScript", "Google Maps"],
    github: "https://github.com/HamidBersi/Entreprise-alentours",
    demo: "https://entreprise-alentours-5qa1.vercel.app",
  },
] as const;

const Projects = () => {
  const { t } = useTranslation();

  return (
    <div className="py-20 bg-gray-50" id="projects">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          {t("projects.title")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={t(`projects.items.${project.id}.title`)}
              description={t(`projects.items.${project.id}.description`)}
              image={"image" in project ? project.image : undefined}
              technologies={[...project.technologies]}
              github={project.github}
              demo={"demo" in project ? project.demo : undefined}
              live={"live" in project ? project.live : false}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
