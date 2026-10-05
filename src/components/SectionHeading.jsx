const SectionHeading = ({ eyebrow, title, subtitle, align = "center" }) => {
  const alignment =
    align === "left" ? "items-start text-left" : "items-center text-center mx-auto";

  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignment} mb-14`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-gold">
          <span className="h-px w-6 bg-gold/60" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base leading-relaxed text-slate-400 md:text-lg">{subtitle}</p>
      )}
    </div>
  );
};

export default SectionHeading;
