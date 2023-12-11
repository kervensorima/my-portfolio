import img1 from "../assets/icon1.png";
import img2 from "../assets/icon2.png";
import img3 from "../assets/icon3.png";
import img4 from "../assets/icon4.png";
import img5 from "../assets/icon5.png";
import img6 from "../assets/icon6.png";

const ICONS = [img1, img2, img3, img4, img5, img6];

const SERVICES = ["", "", "", "", "", ""];

const Services = () => {
  return (
    <>
      <section 
      className="pt-[4.5rem] pb-2 w-full" id="services">
        <h1 className="text-center text-[30px] uppercase text-[rgb(244,181,38)]">
          Services
        </h1>
        <div className="w-[15%] m-auto px-1 h-0.5 bg-[#3f4551] mt-3 mb-10">
          <div className="bg-[rgb(244,181,38)] h-0.5 w-[50%] m-auto"></div>
        </div>

        <div className="xl:px-20 lg:px-20 md:px-10 px-2 gap-5 flex justify-center align-middle items-center  flex-wrap">
          {SERVICES.map((s, i) => (
            <div
              data-aos="zoom-in-up"
              data-aos-duration="2000"
              key={i}
              style={{ border: "1px solid #3f4551" }}
              className="h-[300px] w-[300px] py-3 px-3 rounded-md mb-3 bg-[#101624]"
            >
              <img
                alt="une icone"
                src={`${ICONS[i]}`}
                className="m-auto mt-8 text-center h-[60px] w-[60px] object-cover text-[#3f4551] hover:text-[rgb(244,181,38)] transition-all ease-in-out duration-100"
              />
              <h1 className="text-[25px] py-2 font-semibold text-center text-white  hover:text-[rgb(244,181,38)] transition-all ease-in-out duration-100">
                UI/UX Design
              </h1>
              <div className="text-center text-[#616772] ">
                Lorem ipsum dolor sittem ametamn elit, per sed do eiusmoad
                teimpor sittem elit inuning utsed sittem.
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Services;
