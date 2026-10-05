import { useTranslation } from "react-i18next";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa6";
import SectionHeading from "../components/SectionHeading";

const Timeline = ({ icon: Icon, title, items, heading, subheading }) => (
  <div>
    <h3 className="mb-8 flex items-center gap-3 text-xl font-bold text-white">
      <span className="grid h-10 w-10 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
        <Icon size={16} />
      </span>
      {title}
    </h3>
    <ol className="relative space-y-6 border-l border-white/10 pl-8">
      {items.map((item, i) => (
        <li key={`${item[heading]}-${i}`} data-aos="fade-up" className="relative">
          <span className="absolute -left-[38px] top-6 h-3 w-3 rounded-full border-2 border-ink bg-gold ring-4 ring-gold/15" />
          <div className="card card-hover p-5">
            <span className="font-mono text-xs text-gold">{item.year}</span>
            <h4 className="mt-2 font-bold text-white">{item[heading]}</h4>
            <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {item[subheading]}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  </div>
);

const Resume = () => {
  const { t } = useTranslation();

  return (
    <section id="resume" className="section">
      <div className="container-x">
        <SectionHeading eyebrow={t("resume.eyebrow")} title={t("resume.title")} />
        <div className="grid gap-12 lg:grid-cols-2">
          <Timeline
            icon={FaBriefcase}
            title={t("resume.experienceTitle")}
            items={t("resume.experiences", { returnObjects: true })}
            heading="post"
            subheading="company"
          />
          <Timeline
            icon={FaGraduationCap}
            title={t("resume.educationTitle")}
            items={t("resume.educations", { returnObjects: true })}
            heading="profession"
            subheading="institute"
          />
        </div>
      </div>
    </section>
  );
};

export default Resume;
