import { useTranslation } from "react-i18next";
import SectionHeading from "../components/SectionHeading";
import { TECH_STACK } from "../constants/constant";

const Skills = () => {
  const { t } = useTranslation();
  const skills = t("skills.skillsArray", { returnObjects: true });

  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("skills.eyebrow")}
          title={t("skills.title")}
          subtitle={t("skills.subtitle")}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <div data-aos="fade-right" className="card p-7 md:p-8">
            <h3 className="text-lg font-bold text-white">{t("skills.levelsTitle")}</h3>
            <ul className="mt-6 space-y-5">
              {skills.map(({ skill, percentage }) => {
                const value = percentage.trim();
                return (
                  <li key={skill}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-200">{skill}</span>
                      <span className="font-mono text-xs text-gold">{value}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-gold to-orange-400"
                        style={{ width: value }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div data-aos="fade-left" className="card p-7 md:p-8">
            <h3 className="text-lg font-bold text-white">{t("skills.toolboxTitle")}</h3>
            <p className="mt-2 text-sm text-slate-400">{t("skills.toolboxText")}</p>
            <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {TECH_STACK.map(({ name, Icon, color }) => (
                <div
                  key={name}
                  className="group flex flex-col items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-4 text-center transition-all hover:-translate-y-0.5 hover:border-white/20"
                >
                  <Icon
                    size={24}
                    style={{ color }}
                    className="opacity-80 transition-opacity group-hover:opacity-100"
                  />
                  <span className="text-[11px] font-medium text-slate-400">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
