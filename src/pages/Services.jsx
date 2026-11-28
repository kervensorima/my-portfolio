import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FaArrowRight,
  FaChartLine,
  FaChevronDown,
  FaCode,
  FaDownload,
  FaLanguage,
  FaMobileScreen,
  FaPenNib,
} from "react-icons/fa6";
import SectionHeading from "../components/SectionHeading";

const ICONS = [FaCode, FaMobileScreen, FaChartLine, FaPenNib, FaLanguage];

const PACKAGE_PDF_LOCALES = ["en", "fr", "es", "ht"];

const Services = () => {
  const { t, i18n } = useTranslation();
  const services = t("services.servicesArray", { returnObjects: true });
  const packages = t("services.packages", { returnObjects: true });
  const [openId, setOpenId] = useState(null);

  const locale = PACKAGE_PDF_LOCALES.includes(i18n.language)
    ? i18n.language
    : "en";
  const packagesPdf = `${import.meta.env.BASE_URL}packages/kervens-packages-${locale}.pdf`;

  const toggle = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="services" className="section bg-white/[0.015]">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("services.eyebrow")}
          title={t("services.title")}
          subtitle={t("services.subtitle")}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:[&>*]:col-span-2 lg:[&>*:nth-child(4)]:col-start-2">
          {services.map((item, i) => {
            const Icon = ICONS[i] ?? FaCode;
            return (
              <article
                key={item.name}
                data-aos="fade-up"
                data-aos-delay={i * 80}
                className="card card-hover group relative overflow-hidden p-6"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon size={20} />
                </span>
                <h3 className="mt-6 text-lg font-bold text-white">{item.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.desc}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-16" data-aos="fade-up">
          <div className="mb-8 max-w-2xl">
            <h3 className="text-2xl font-bold text-white md:text-3xl">
              {t("services.packagesTitle")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 md:text-base">
              {t("services.packagesIntro")}
            </p>
          </div>

          <div className="space-y-3">
            {Array.isArray(packages) &&
              packages.map((pkg) => {
                const isOpen = openId === pkg.id;
                return (
                  <div
                    key={pkg.id}
                    className="card overflow-hidden border-white/[0.07]"
                  >
                    <button
                      type="button"
                      onClick={() => toggle(pkg.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.02] md:px-6"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-lg font-bold text-white">
                            {pkg.name}
                          </span>
                          {pkg.badge && (
                            <span className="rounded-md border border-gold/30 bg-gold/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-gold">
                              {pkg.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-slate-400">{pkg.pages}</p>
                        <p className="mt-1 text-sm text-slate-500">{pkg.bestFor}</p>
                      </div>
                      <FaChevronDown
                        size={14}
                        className={`shrink-0 text-gold transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-white/[0.06] px-5 pb-5 pt-4 md:px-6">
                          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                            {t("services.includesLabel")}
                          </p>
                          <ul className="space-y-2">
                            {pkg.includes.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2 text-sm leading-relaxed text-slate-300"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-slate-400">{t("services.ctaText")}</p>
          <p className="max-w-xl text-sm text-slate-500">{t("services.packagesHint")}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={packagesPdf}
              download={`kervens-packages-${locale}.pdf`}
              className="btn-primary"
            >
              <FaDownload size={13} />
              {t("services.downloadPackages")}
            </a>
            <a href="#contact" className="btn-ghost">
              {t("services.ctaButton")}
              <FaArrowRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
