import { useTranslation } from "react-i18next";
import LanguageButton from "./LanguageButton";
import Link from "./Button";
import { useEffect, useState } from "react";

const Header = () => {
  const { t } = useTranslation();
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`flex flex-wrap gap-3 fixed top-0 z-50 w-full items-center justify-between px-4 md:px-8 py-3 bg-white shadow-md transition-transform duration-300 ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex flex-col justify-center">
        <h1 className="text-lg md:text-2xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          {t("header.title")}
        </h1>
        <h3 className="text-sm md:text-base font-light text-gray-600">
          {t("header.subtitle")}
        </h3>
      </div>

      <div className="flex justify-end">
        <nav>
          <ul className="flex flex-wrap justify-end items-center gap-4 md:gap-8 text-gray-400 font-medium">
            <li>
              <a
                className="relative text-gray-500 hover:text-blue-500 transition-colors after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-blue-500 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 text-sm"
                href="#main"
              >
                {t("nav.home")}
              </a>
            </li>
            <li>
              <a
                className="relative text-gray-500 hover:text-blue-500 transition-colors after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-blue-500 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 text-sm"
                href="#about"
              >
                {t("nav.about")}
              </a>
            </li>
            <li>
              <a
                className="relative text-gray-500 hover:text-blue-500 transition-colors after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-blue-500 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 text-sm"
                href="#projects"
              >
                {t("nav.projects")}
              </a>
            </li>
            <li>
              <LanguageButton />
            </li>
            <li>
              <Link label={t("buttons.contact")} href="#contact" size="sm" />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
