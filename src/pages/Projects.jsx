import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FaArrowUpRightFromSquare,
  FaChevronLeft,
  FaChevronRight,
  FaImages,
  FaXmark,
} from "react-icons/fa6";
import SectionHeading from "../components/SectionHeading";
import { EARLIER_PROJECTS, FEATURED_PROJECTS, PROJECT_FILTERS } from "../constants/projects";

const BrowserFrame = ({ src, alt, domain }) => (
  <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b1120] shadow-2xl">
    <div className="flex items-center gap-2 border-b border-white/[0.06] px-3 py-2">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      <span className="ml-2 flex-1 truncate rounded-md bg-white/[0.05] px-3 py-0.5 text-center font-mono text-[10px] text-slate-500">
        {domain}
      </span>
    </div>
    <div className="aspect-[16/10] overflow-hidden">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
      />
    </div>
  </div>
);

const PhoneFrame = ({ src, logo, alt }) => (
  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#111a2e] to-[#0b1120]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,181,38,0.18),transparent_60%)]" />
    <div className="relative h-[88%] aspect-[9/19] rounded-[1.6rem] border-[5px] border-[#1f2937] bg-black shadow-2xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-2deg]">
      <div className="absolute left-1/2 top-1.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-[#1f2937]" />
      <div className="relative h-full w-full overflow-hidden rounded-[1.2rem]">
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        {logo && (
          <img
            src={logo}
            alt=""
            className="absolute bottom-4 left-1/2 h-8 w-auto max-w-[70%] -translate-x-1/2 rounded-md object-contain"
          />
        )}
      </div>
    </div>
  </div>
);

const GalleryModal = ({ project, title, onClose }) => {
  const [index, setIndex] = useState(0);
  const total = project.gallery.length;

  const go = useCallback((step) => setIndex((i) => (i + step + total) % total), [total]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        go(1);
      } else if (e.key === "ArrowLeft") {
        go(-1);
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [go, onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white hover:border-gold hover:text-gold"
          >
            <FaXmark />
          </button>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink">
          <img
            src={project.gallery[index]}
            alt={`${title} ${index + 1}`}
            className="max-h-[75vh] w-full object-contain"
          />
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white hover:bg-gold hover:text-ink"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white hover:bg-gold hover:text-ink"
              >
                <FaChevronRight />
              </button>
            </>
          )}
        </div>

        {total > 1 && (
          <div className="mt-4 flex justify-center gap-2">
            {project.gallery.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Image ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-8 bg-gold" : "w-2 bg-white/30"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const ProjectCard = ({ project, onOpen }) => {
  const { t } = useTranslation();
  const title = t(`projects.items.${project.id}.title`);

  return (
    <article data-aos="fade-up" className="card card-hover group flex flex-col p-4">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="block text-left"
        aria-label={`${t("projects.viewGallery")} — ${title}`}
      >
        {project.kind === "mobile" ? (
          <PhoneFrame src={project.cover} logo={project.logo} alt={title} />
        ) : (
          <BrowserFrame src={project.cover} alt={title} domain={project.domain ?? title} />
        )}
      </button>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
            {t(`projects.filters.${project.category}`)}
          </span>
        </div>
        <h3 className="mt-2 text-xl font-bold text-white">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
          {t(`projects.items.${project.id}.desc`)}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="chip !py-0.5 !text-[11px]">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-4 border-t border-white/[0.06] pt-4 text-sm">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-2 font-semibold text-slate-200 hover:text-gold"
          >
            <FaImages size={13} />
            {t("projects.viewGallery")}
            {project.gallery.length > 1 && (
              <span className="text-xs text-slate-500">({project.gallery.length})</span>
            )}
          </button>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="ml-auto inline-flex items-center gap-2 font-semibold text-gold hover:text-gold-light"
            >
              {t("projects.visit")}
              <FaArrowUpRightFromSquare size={11} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const visible =
    filter === "all" ? FEATURED_PROJECTS : FEATURED_PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section bg-white/[0.015]">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("projects.eyebrow")}
          title={t("projects.title")}
          subtitle={t("projects.subtitle")}
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all ${
                filter === f
                  ? "border-gold bg-gold text-ink"
                  : "border-white/10 text-slate-300 hover:border-gold/50 hover:text-gold"
              }`}
            >
              {t(`projects.filters.${f}`)}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelected} />
          ))}
        </div>

        <div className="mt-20">
          <h3 className="mb-6 text-center font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
            {t("projects.earlier")}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EARLIER_PROJECTS.map((project) => {
              const title = t(`projects.items.${project.id}.title`);
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelected(project)}
                  className="card card-hover group overflow-hidden text-left"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={project.cover}
                      alt={title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-white">{title}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                      {t(`projects.items.${project.id}.desc`)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {selected && (
        <GalleryModal
          project={selected}
          title={t(`projects.items.${selected.id}.title`)}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
};

export default Projects;
