import { useTranslation } from "react-i18next";
import Link from "./Button";

const Main = () => {
  const { t } = useTranslation();

  return (
    <>
      <main
        className="flex flex-col lg:flex-row justify-center items-center px-6 pt-48 md:pt-32 pb-16 gap-10
          bg-gradient-to-br from-gray-100 via-white to-gray-50 border-b border-gray-200"
        id="main"
      >
        <div className="flex flex-col justify-center items-center max-w-lg">
          <h2 className="text-4xl font-bold text-gray-900 text-center md:text-left leading-tight">
            <span className="inline">{t("main.hello")}</span>
            <span className="block bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
              Hamid BERSI
            </span>
          </h2>
          <h3 className="text-2xl font-bold text-blue-700 mt-4">
            {t("header.subtitle")}
          </h3>
          <p className="my-6 text-center">{t("main.description")}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link label={t("buttons.projects")} href="#projects" />
            <a
              href="/CV-Hamid-Bersi.pdf"
              download="CV-Hamid-Bersi.pdf"
              className="inline-flex items-center py-3 px-5 text-xl rounded-xl border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white transition-colors"
            >
              {t("buttons.cv")}
            </a>
          </div>
        </div>
        <div>
          <img
            src="/images/photo de CV.jpg"
            alt="profil-image"
            className="w-60 h-60 md:w-80 md:h-80 rounded-full shadow-[0_14px_28px_rgba(0,0,0,0.45),_0_10px_10px_rgba(0,0,0,0.35)]
           hover:shadow-[0_24px_48px_rgba(0,0,0,0.55),_0_16px_16px_rgba(0,0,0,0.45)]
           transition-all ease-out hover:scale-105 duration-300"
          />
        </div>
      </main>
    </>
  );
};

export default Main;
