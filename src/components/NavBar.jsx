import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaBars, FaXmark } from "react-icons/fa6";
import { SECTION_IDS } from "../constants/constant";
import LanguagesCard from "./LanguagesCard";
import Logo from "./Logo";

const NavBar = () => {
  const { t } = useTranslation();
  const labels = t("header.links", { returnObjects: true });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/[0.06] bg-ink/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="container-x flex h-[72px] items-center justify-between">
        <Logo />

        <ul className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.02] p-1 lg:flex">
          {SECTION_IDS.map((id, i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`block rounded-full px-4 py-1.5 text-[13px] font-medium capitalize transition-colors ${
                  active === id
                    ? "bg-white/[0.08] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {labels[i]}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguagesCard />
          <a href="#contact" className="btn-primary !px-4 !py-2">
            {t("header.cta")}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-slate-200 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <FaXmark size={18} /> : <FaBars size={16} />}
        </button>
      </nav>

      {open && (
        <div className="container-x pb-6 lg:hidden">
          <ul className="flex flex-col gap-1 border-t border-white/[0.06] pt-4">
            {SECTION_IDS.map((id, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium capitalize ${
                    active === id ? "bg-white/[0.06] text-gold" : "text-slate-300"
                  }`}
                >
                  {labels[i]}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between gap-3">
            <LanguagesCard align="left" />
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary !py-2">
              {t("header.cta")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;
