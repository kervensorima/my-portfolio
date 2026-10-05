const Logo = () => {
  return (
    <a href="#home" className="group flex items-center gap-2.5" aria-label="Kervens Orima">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-gold to-orange-500 font-mono text-sm font-bold text-ink shadow-[0_8px_24px_-8px_rgba(244,181,38,0.7)] transition-transform duration-300 group-hover:rotate-6">
        KO
      </span>
      <span className="text-[1.05rem] font-bold tracking-tight text-white">
        Kervens<span className="text-gold">.</span>
      </span>
    </a>
  );
};

export default Logo;
