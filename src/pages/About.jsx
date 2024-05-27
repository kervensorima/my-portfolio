// import banner from "../assets/about-banner.png";
import { useTranslation } from "react-i18next";
import kervenscv from "../assets/kervenscv.pdf";
import { UNSPLASH } from "../constants/constant";

const About = () => {

  const { t } = useTranslation();
  const LINKS = t('header.links', { returnObjects: true })


  return (
    <>
      <section
        // style={{border:"1px solid red"}}
        className="pt-[4.5rem] pb-2 w-full mt-4 h-auto"
        id={LINKS[1]}
      >
        <h1 className="text-center text-[30px] uppercase text-[rgb(244,181,38)]">
          {t('about.title')}
        </h1>
        <div className="w-[15%] m-auto px-1 h-0.5 bg-[#3f4551] mt-3 mb-10">
          <div className="bg-[rgb(244,181,38)] h-0.5 w-[50%] m-auto"></div>
        </div>

        <div className="flex justify-center py-4 align-middle gap-2 xl:px-18 lg:px-14 md:px-6 px-2 w-full m-auto md:m-0 sm:m-0 mt-5 xl:flex-nowrap lg:flex-nowrap md:flex-wrap flex-wrap">
          <div
            data-aos="flip-left"
            data-aos-duration="2000"
            style={{
              backgroundImage: `url(${UNSPLASH})`,
            }}
            className="h-[460px] xl:w-[50%] lg:w-[50%] md:w-full w-full blur-[4px] bg-no-repeat rounded-md bg-cover bg-fixed border border-[#3f4551] backdrop-blur-[32px]"
          ></div>
          <div
            data-aos-duration="2000"
            data-aos="flip-right"
            className="px-3 xl:w-[50%] lg:w-[50%] md:w-full w-full"
          >
            <h1 className="text-[30px] pb-2 font-semibold">
              {t('about.introduction')}
            </h1>
            <div className="text-[#fec544] text-[18px] pt-1">
              {t('about.position')}
            </div>

            <div className=" leading-7 my-2 text-[#a9adb8] text-justify mb-1">
              {t('about.aboutMe')}
            </div>

            <div className="leading-7 text-[#a9adb8] text-[14px]">
              {/* <p>Birthday : May 01, 2000</p> */}
              <p>{t('about.phones')}</p>
              <p>{t('about.emails')}</p>
              {/* <p>{t('about.nationality')}</p> */}
              <p>{t('about.languages')}</p>
              <div className="flex gap-2 items-start">
                <p>{t('about.freelance')}</p>
                <p>{t('about.enterprise')}</p>
              </div>
            </div>
            <div className="my-3 py-3">
              <a
                href={kervenscv}
                className="bg-[#fec544] font-semibold cursor-pointer text-[#0a101e] px-4 py-3 my-3 rounded-[10px]"
                download={true}
              >
                {t('about.buttonTitle')}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
