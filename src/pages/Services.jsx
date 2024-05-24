import { useTranslation } from "react-i18next";
import { SERVICES_IMG } from "../constants/constant";
// import { SERVICES } from "../constants/constant";


const Services = () => {
  const { t } = useTranslation()

  const LINKS = t('header.links', { returnObjects: true })
  const SERVICES = t("services.servicesArray", { returnObjects: true })


  return (
    <>
      <section className="pt-[4.5rem] pb-2 w-full" id={LINKS[2]}>
        <h1 className="text-center text-[30px] uppercase text-[rgb(244,181,38)]">
          {t('services.title')}
        </h1>
        <div className="w-[15%] m-auto px-1 h-0.5 bg-[#3f4551] mt-3 mb-10">
          <div className="bg-[rgb(244,181,38)] h-0.5 w-[50%] m-auto"></div>
        </div>

        <div className="xl:px-16 lg:px-12 md:px-6 px-2 gap-4 flex justify-center align-middle items-center flex-wrap">
          {SERVICES.map((item, i) => (
            <div
              data-aos="zoom-in-up"
              data-aos-duration="2000"
              key={i}
              style={{ border: "1px solid #3f4551" }}
              className="h-[350px] w-[300px] py-3 px-3 rounded-md mb-3 bg-[#101624]"
            >
              <img
                alt="une icone"
                src={`${SERVICES_IMG[i]}`}
                className="m-auto mt-6 text-center h-[60px] w-[60px] object-cover text-[#3f4551] hover:text-[rgb(244,181,38)] transition-all ease-in-out duration-100"
              />
              <h1 className="text-[22px] py-3 font-semibold text-center text-white  hover:text-[rgb(244,181,38)] transition-all ease-in-out duration-100">
                {item.name}
              </h1>
              <div className=" text-[#616772] text-justify ">
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Services;
