import profile from "../assets/kervensbanner.png";

import { FaArrowRight, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Home = () => {
  const { t } = useTranslation()
  const LINKS = t('header.links', { returnObjects: true })


  return (
    <>
      <section
        style={{ background: "rgb(16, 22, 36)" }}
        className="pt-[4.5rem] pb-2  px-2 md:px-10 w-full h-auto mb-4"
        id={LINKS[0]}
      >
        <div className="xl:px-16 lg:px-14 md:px-10 px-2 w-full m-auto  md:m-0 sm:m-0 py-2 flex justify-center align-middle gap-2 xl:flex-nowrap lg:flex-nowrap md:flex-wrap flex-wrap">
          <div
            data-aos="flip-left"
            className="py-2 xl:w-[60%] lg:w-[60%] md:w-ful w-full"
          >
            <p className="xl:text-[50px] lg:text-[40px] text-[25px] py-2 uppercase font-bold">
              {t('home.title')} Kervens
            </p>
            <p className="xl:text-[20px] lg:text-[18px]  text-[15px] text-[#0788ff] font-extrabold">
              {t('home.subtitle')}
            </p>
            <p className="py-2 text-[14px]">
              {t('home.description')}
            </p>

            <div className="py-5 gap-1 flex justify-start align-middle items-center flex-wrap">
              <a
                href="#contact"
                style={{ border: "1.2px solid white", outline: "none" }}
                className="bg-[#0788ff] w-auto px-4 py-3 rounded-[10px] text-[14px] mr-2.5 text-white hover:bg-[#0a101e] transition-all duration-75 ease-in-out"
              >
                <span className="inline">
                  {t('home.buttonTitle')}
                </span>
                <FaArrowRight className="inline ml-1" />
              </a>

              <a
                target="_blank"
                href="https://www.linkedin.com/in/kervens-orima-a9b463227/"
                rel="noreferrer"
              >
                <FaLinkedin
                  size={25}
                  className="text-[#1275b1] mr-1.5 cursor-pointer"
                />
              </a>

              <a target="_blank" href="https://x.com/ocodeur" rel="noreferrer" >
                <FaTwitter
                  size={25}
                  className="text-[#0788ff] mr-1.5 cursor-pointer"
                />
              </a>

              <a target="_blank" href="https://github.com/keke-ocodeur"
                rel="noreferrer"
              >
                <FaGithub className="text-[#1e2c4e] hover:text-[]" size={25} />
              </a>
            </div>
          </div>

          <div
            data-aos="flip-right"
            className="text-center px-2 py-2 xl:w-[50%] lg:w-[50%] h-[auto] md:w-ful w-full"
          >
            <img
              src={profile}
              alt="kervens orima portfolio"
              lang="en"
              loading="eager"
              className="h-[75vh] w-[100%] md:block object-contain hidden absolute -top-8"
              onLoad={() => {
                console.log("picture loading...");
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
