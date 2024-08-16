import { t } from "i18next";

const Logo = () => {
  const LINKS = t('header.links', { returnObjects: true })

  return (
    <>
    <a href={`/#${LINKS[0]}`} className="cursor-pointer uppercase text-[#FEC544] text-[1.2rem] font-bold">
        Kervens.
      </a>
    </>
  );
};

export default Logo;
