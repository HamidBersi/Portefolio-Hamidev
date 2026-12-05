import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="w-full py-6 bg-gray-800 text-white text-center">
      <p>
        &copy; {new Date().getFullYear()} Hamid BERSI. {t("footer.rights")}
      </p>
    </footer>
  );
};

export default Footer;
