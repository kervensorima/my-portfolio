import { FaArrowRight, FaLinkedin, FaTwitter } from "react-icons/fa";
import profile from "../assets/kervensbanner.png";

const Home = () => {
  return (
    <>
      <section
        style={{ background: "rgb(16, 22, 36)" }}
        className="pt-[4.5rem] pb-2  px-2 w-full h-auto mb-4"
        id="home"
      >
        <div className="xl:px-24 lg:px-20 md:px-14 px-5 w-full m-auto  md:m-0 sm:m-0 py-2 flex justify-center align-middle gap-2 xl:flex-nowrap lg:flex-nowrap md:flex-wrap flex-wrap">
          <div
            data-aos="flip-left"
            className="py-2 xl:w-[50%] lg:w-[50%] md:w-ful w-full"
          >
            <h1 className="text-[rgb(244,181,38)] text-[18px] pt-3">
              KERVENS ORIMA
            </h1>
            <p className="xl:text-[50px] lg:text-[40px] text-[25px] py-2 uppercase font-bold">
              HEY! I’M Kervens
            </p>
            <p className="xl:text-[25px] lg:text-[20px]  text-[16px] text-[#0788ff] font-extrabold">
              I&rsquo;M A DEVELOPER
            </p>
            <p className="py-2 text-[14px]">
              I am Kervens ORIMA, a young Haitian programmer. My main goal is to
              contribute significantly to society through my programming skills.
              I am motivated by the idea of creating technological solutions
              that meet the needs of users and improve their daily lives. I am
              aware of the need for continuous learning.
            </p>

            <div className="py-5 gap-1 flex justify-start align-middle items-center flex-wrap">
              <a
                href="#contact"
                style={{ border: "1.2px solid white", outline: "none" }}
                className="bg-[#0788ff] w-auto px-4 py-3 rounded-[10px] text-[14px] mr-2.5 text-white hover:bg-[#0a101e] transition-all duration-75 ease-in-out"
              >
                <span className="inline">Get in touch</span>
                <FaArrowRight className="inline ml-1" />
              </a>

              {/* <a target="_blank" href="">
                <FaFacebook
                  size={25}
                  className="text-[#0788ff] mr-1.5 cursor-pointer"
                />
              </a> */}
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

              <a target="_blank" href="">
                <FaTwitter
                  size={25}
                  className="text-[#0788ff] mr-1.5 cursor-pointer"
                />
              </a>

              {/* <a target="_blank" href="">
                <FaInstagram
                  size={25}
                  className="text-red-500 mr-1.5 cursor-pointer"
                />
              </a> */}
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
              className="h-[60vh] w-[100%] block object-cover"
              // onLoad={() => {
              //   console.log("picture loading...");
              // }}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
