import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaChevronDown } from "react-icons/fa6";
import { LOCALES } from "../constants/constant";

export default function LanguagesCard({ align = "right" }) {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = LOCALES[i18n.resolvedLanguage] ?? LOCALES.en;

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold uppercase text-slate-200 transition-colors hover:border-gold/40 hover:text-gold"
      >
        <img src={current.flag} alt="" className="h-3.5 w-5 rounded-[3px] object-cover" />
        {i18n.resolvedLanguage}
        <FaChevronDown
          className={`h-2.5 w-2.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className={`absolute ${align === "right" ? "right-0" : "left-0"} z-50 mt-2 w-40 overflow-hidden rounded-xl border border-white/10 bg-surface p-1 shadow-2xl`}
        >
          {Object.entries(LOCALES).map(([code, { title, flag }]) => (
            <li key={code}>
              <button
                type="button"
                role="option"
                aria-selected={i18n.resolvedLanguage === code}
                onClick={() => {
                  i18n.changeLanguage(code);
                  document.documentElement.lang = code;
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-white/5 ${
                  i18n.resolvedLanguage === code ? "text-gold" : "text-slate-300"
                }`}
              >
                <img src={flag} alt="" className="h-3.5 w-5 rounded-[3px] object-cover" />
                {title}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
