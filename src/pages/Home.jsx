import { useTranslation } from "react-i18next";
import { FaArrowRight, FaLocationDot } from "react-icons/fa6";
import { PROFILE, SOCIALS, TECH_STACK } from "../constants/constant";

const Home = () => {
  const { t } = useTranslation();
  const stats = t("home.stats", { returnObjects: true });
  const roles = t("home.roles", { returnObjects: true });

  return (
    <section id="home" className="relative overflow-hidden pt-32 md:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div data-aos="fade-up">
          <span className="chip !border-emerald-400/20 !bg-emerald-400/[0.06] !text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t("home.available")}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[4.2rem]">
            {t("home.title")} <span className="text-gradient">Kervens Orima</span>
          </h1>

          <p className="mt-5 text-xl font-semibold text-slate-200 md:text-2xl">
            {t("home.subtitle")}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg">
            {t("home.description")}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {roles.map((role) => (
              <span key={role} className="chip">
                {role}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              {t("home.primaryButton")}
              <FaArrowRight size={12} />
            </a>
            <a href="#contact" className="btn-ghost">
              {t("home.buttonTitle")}
            </a>
            <div className="ml-1 flex items-center gap-2">
              {SOCIALS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-slate-300 transition-colors hover:border-gold/50 hover:text-gold"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/[0.06] pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-3xl font-extrabold text-white">{s.value}</dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-slate-500">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-aos="fade-left" className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-6 rounded-[2.5rem] bg-gradient-to-br from-gold/40 via-orange-500/20 to-transparent blur-3xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-surface to-ink">
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-gold/20 to-transparent" />
            <img
              src={PROFILE}
              alt="Kervens Orima"
              loading="eager"
              className="relative mx-auto h-[440px] w-full object-contain object-bottom pt-6"
            />
          </div>

          <div className="card absolute -left-4 top-10 hidden px-4 py-3 sm:block">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
              {t("home.badgeStackLabel")}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white">Laravel · React · Expo</p>
          </div>
          <div className="card absolute -right-3 bottom-10 hidden items-center gap-2 px-4 py-3 sm:flex">
            <FaLocationDot className="text-gold" />
            <span className="text-sm font-semibold text-white">{t("home.location")}</span>
          </div>
        </div>
      </div>

      <div className="marquee relative mt-24 overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-6">
        <div className="marquee-track flex w-max gap-12">
          {[...TECH_STACK, ...TECH_STACK].map(({ name, Icon, color }, i) => (
            <span
              key={`${name}-${i}`}
              className="flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold text-slate-400"
            >
              <Icon size={20} style={{ color }} />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;
