interface LinkProps {
  label: string;
  href: string;
  size?: "sm" | "md" | "lg" | string;
}

const Link = ({ label, href, size = "md" }: LinkProps) => {
  const sizeClass =
    size === "sm"
      ? "py-2 px-3 text-sm rounded-md"
      : size === "lg"
      ? "py-4 px-6 text-2xl rounded-2xl"
      : "py-3 px-5 text-xl rounded-xl";

  return (
    <a
      href={href}
      className={`inline-flex items-center bg-blue-700 text-white ${sizeClass} transition-transform duration-300 ease-out bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 hover:translate-x-1 hover:-translate-y-1`}
    >
      {label}
    </a>
  );
};

export default Link;
