import {
  FaReact,
  FaNodeJs,
  FaServer,
  FaStore,
  FaMobileAlt,
  FaLanguage,
} from "react-icons/fa";
import {
  SiPostgresql,
  SiTypescript,
  SiDocker,
  SiGit,
  SiLinux,
} from "react-icons/si";
import { MdUpdate } from "react-icons/md";
import { useTranslation } from "react-i18next";
import CompetenceCard from "./SoftSkillCard";

const About = () => {
  const { t } = useTranslation();

  const softSkills = [
    {
      title: t("about.skills.production.title"),
      description: t("about.skills.production.description"),
      icon: <FaStore className="text-blue-500" />,
    },
    {
      title: t("about.skills.updates.title"),
      description: t("about.skills.updates.description"),
      icon: <FaMobileAlt className="text-green-600" />,
    },
    {
      title: t("about.skills.followup.title"),
      description: t("about.skills.followup.description"),
      icon: <MdUpdate className="text-sky-600" />,
    },
    {
      title: t("about.skills.languages.title"),
      description: t("about.skills.languages.description"),
      icon: <FaLanguage className="text-purple-500" />,
    },
  ];

  return (
    <div className="flex flex-col justify-center items-center my-20" id="about">
      <h2 className="text-3xl font-bold text-gray-900">{t("about.title")}</h2>
      <p className="my-6 max-w-4xl text-center text-gray-500">
        {t("about.description")}
      </p>

      <h3 className="text-2xl font-bold text-blue-700 mt-4">
        {t("about.technicalSkills")}
      </h3>
      <div className="flex flex-col md:flex-row justify-between items-center gap-5  md:gap-15 my-5">
        <div className="flex flex-col justify-center items-center">
          <h3 className="text-xl text-gray-500 my-3">{t("about.systems")}</h3>
          <div className="flex gap-5">
            <SiLinux className="text-gray-800 text-4xl" title="Linux" />
            <SiDocker className="text-sky-600 text-4xl" title="Docker" />
            <SiGit className="text-orange-600 text-4xl" title="Git" />
            <FaServer className="text-slate-600 text-4xl" title="Serveur" />
          </div>
        </div>
        <div className="flex flex-col justify-center items-center">
          <h3 className="text-xl text-gray-500 my-3">{t("about.data")}</h3>
          <div className="flex gap-5">
            <SiPostgresql
              className="text-sky-700 text-4xl"
              title="PostgreSQL"
            />
          </div>
        </div>
        <div className="flex flex-col justify-center items-center">
          <h3 className="text-xl text-gray-500 my-3">{t("about.apps")}</h3>
          <div className="flex gap-5">
            <FaReact className="text-blue-400 text-4xl" title="React" />
            <SiTypescript
              className="text-[#3178C6] text-4xl"
              title="TypeScript"
            />
            <FaNodeJs className="text-green-600 text-4xl" title="Node.js" />
          </div>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-blue-700 mt-8">
        {t("about.softSkills")}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 max-w-6xl mx-12">
        {softSkills.map((skill, index) => (
          <CompetenceCard
            key={index}
            title={skill.title}
            description={skill.description}
            icon={skill.icon}
          />
        ))}
      </div>
    </div>
  );
};

export default About;
