import { useTranslation } from "react-i18next";
import {
  FaArrowRight,
  FaChartLine,
  FaCode,
  FaDownload,
  FaLanguage,
  FaMobileScreen,
  FaPenNib,
} from "react-icons/fa6";
import packagesPdf from "../assets/kervens-packages.pdf";
import SectionHeading from "../components/SectionHeading";

const ICONS = [FaCode, FaMobileScreen, FaChartLine, FaPenNib, FaLanguage];

const Services = () => {
  const { t } = useTranslation();
  const services = t("services.servicesArray", { returnObjects: true });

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

        <div className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-slate-400">{t("services.ctaText")}</p>
          <p className="max-w-xl text-sm text-slate-500">{t("services.packagesHint")}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={packagesPdf} download className="btn-primary">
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
