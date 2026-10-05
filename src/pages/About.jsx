import { useTranslation } from "react-i18next";
import { FaDownload, FaEnvelope, FaGlobe, FaPhone } from "react-icons/fa6";
import kervenscv from "../assets/kervenscv.pdf";
import SectionHeading from "../components/SectionHeading";
import { ABOUT_PHOTO, CONTACT } from "../constants/constant";

const About = () => {
  const { t } = useTranslation();
  const highlights = t("about.highlights", { returnObjects: true });

  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading eyebrow={t("about.eyebrow")} title={t("about.title")} />

        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-aos="fade-right" className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold/20 to-transparent blur-2xl" />
            <img
              src={ABOUT_PHOTO}
              alt="Kervens Orima working on a laptop"
              loading="lazy"
              className="relative aspect-[4/5] w-full rounded-[2rem] border border-white/10 object-cover"
            />
            <div className="card absolute -bottom-6 left-6 right-6 flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-sm font-bold text-white">Kervens Orima</p>
                <p className="text-xs text-slate-400">{t("about.position")}</p>
              </div>
              <span className="chip !text-emerald-300">{t("about.freelance")}</span>
            </div>
          </div>

          <div data-aos="fade-left" className="flex flex-col gap-8 pt-6 lg:pt-0">
            <div>
              <h3 className="text-2xl font-bold text-white md:text-3xl">
                {t("about.introduction")}
              </h3>
              <p className="mt-4 leading-relaxed text-slate-400">{t("about.aboutMe")}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((h) => (
                <div key={h.title} className="card card-hover p-5">
                  <p className="text-sm font-bold text-white">{h.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{h.text}</p>
                </div>
              ))}
            </div>

            <ul className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-gold" />
                <a href={`mailto:${CONTACT.emails[0]}`} className="hover:text-gold">
                  {CONTACT.emails[0]}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-gold" />
                <a href={CONTACT.phones[0].href} className="hover:text-gold">
                  {CONTACT.phones[0].label}
                </a>
              </li>
              <li className="flex items-center gap-3 sm:col-span-2">
                <FaGlobe className="text-gold" />
                {t("about.languages")}
              </li>
            </ul>

            <div>
              <a href={kervenscv} download className="btn-primary">
                <FaDownload size={13} />
                {t("about.buttonTitle")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
