import {
  FaArrowRight,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

import profile from "../assets/kervensbanner.png";

const Home = () => {
  return (
    <>
      <section
        style={{ background: "rgb(16, 22, 36)", 
      }
      }
        className="pt-[4.5rem] pb-2  px-2 w-full"
        id="home"
      >
        <div className="xl:px-24 lg:px-20 md:px-14 px-5 w-full m-auto py-2 flex justify-center align-middle gap-2 xl:flex-nowrap lg:flex-nowrap md:flex-wrap flex-wrap">
          <div
            data-aos="fade-left"
            data-aos-offset="200"
            data-aos-delay="50"
            data-aos-duration="2000"
            data-aos-easing="ease-in-out"
            data-aos-mirror="true"
            data-aos-once="false"
            data-aos-anchor-placement="top-center"
            className="py-2"
          >
            <h1 className="text-[rgb(244,181,38)] text-[18px] pt-3">
              KERVENS ORIMA
            </h1>
            <p className="text-[50px] py-2 uppercase font-bold">
              HEY! I’M Kervens
            </p>
            <p className="text-[30px] text-[#0788ff] font-extrabold">
              I'M A DEVELOPER
            </p>
            <p className="py-2 text-[17px]">
              Yet bed any for travelling assistance indulgence unpleasing. Not
              thoughts all exercise blessing. Indulgence way everything joy
              alteration boisterous
            </p>

            <div className="py-5 flex justify-start align-middle items-center">
              <a
                href="#contact"
                style={{ border: "1.2px solid white", outline: "none" }}
                className="bg-[#0788ff] px-6 py-3 rounded-[10px] mr-2.5 text-white hover:bg-[#0a101e] transition-all duration-75 ease-in-out"
              >
                <span className="inline">Get in touch</span>
                <FaArrowRight className="inline ml-1" />
              </a>

              <a target="_blank" href="">
                <FaFacebook
                  size={25}
                  className="text-[#0788ff] mr-1.5 cursor-pointer"
                />
              </a>
              <a
                target="_blank"
                href="https://www.linkedin.com/in/kervens-orima-a9b463227/"
              >
                <FaLinkedin
                  size={25}
                  className="text-[#1275b1] mr-1.5 cursor-pointer"
                />
              </a>

              <a target="_blank" href="">
                <FaTwitter
                  size={25}
                  className="text-[#0788ff] mr-1.5 cursor-pointer"
                />
              </a>

              <a target="_blank" href="">
                <FaInstagram
                  size={25}
                  className="text-red-500 mr-1.5 cursor-pointer"
                />
              </a>
            </div>
          </div>

          <div
            data-aos="fade-right"
            data-aos-offset="200"
            data-aos-delay="50"
            data-aos-duration="2000"
            data-aos-easing="ease-in-out"
            data-aos-mirror="true"
            data-aos-once="false"
            data-aos-anchor-placement="top-center"
            className="text-center px-2"
          >
            <img
              src={profile}
              alt="kervens orima portfolio"
              lang="en"
              loading="eager"
              className="h-[80%] w-[100%] block object-cover "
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
