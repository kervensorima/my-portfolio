import { useTranslation } from "react-i18next";
import { SOCIALS } from "../constants/constant";
import Logo from "./Logo";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-white/[0.06] bg-ink">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <Logo />
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Kervens Orima. {t("footer.rights")}
        </p>
        <div className="flex items-center gap-2">
          {SOCIALS.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-gold/50 hover:text-gold"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
