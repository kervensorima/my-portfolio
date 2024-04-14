// import banner from "../assets/about-banner.png";
import kervenscv from "../assets/kervenscv.pdf";

const About = () => {
  return (
    <>
      <section
        // style={{border:"1px solid red"}}
        className="pt-[4.5rem] pb-2 w-full mt-4 h-auto"
        id="about"
      >
        <h1 className="text-center text-[30px] uppercase text-[rgb(244,181,38)]">
          ABOUT ME
        </h1>
        <div className="w-[15%] m-auto px-1 h-0.5 bg-[#3f4551] mt-3 mb-10">
          <div className="bg-[rgb(244,181,38)] h-0.5 w-[50%] m-auto"></div>
        </div>

        <div className="flex justify-center py-4 align-middle gap-3 xl:px-20 lg:px-15 md:px-10 px-2 w-full m-auto md:m-0 sm:m-0 mt-5 xl:flex-nowrap lg:flex-nowrap md:flex-wrap flex-wrap">
          <div
            data-aos="flip-left"
            data-aos-duration="2000"
            style={{
              background: "linear-gradient(14, 20, 34)",
              // backgroundImage: `url(${banner})`,
              backgroundImage:
                "url(https://bairesdev.mo.cloudinary.net/blog/2022/08/portrait-of-a-man-using-a-computer-in-a-modern-office-picture-id1344688156-1.jpg)",
              backgroundAttachment: "fixed",
              backgroundSize: "cover",
              border: "1px solid #3f4551",
            }}
            className="h-[460px] xl:w-[50%] lg:w-[50%] md:w-full w-full bg-no-repeat"
          ></div>

          <div
            data-aos-duration="2000"
            data-aos="flip-right"
            className="px-3 xl:w-[50%] lg:w-[50%] md:w-full w-full"
          >
            <h1 className="text-[30px] pb-2 font-semibold">
              Hi There! I'm Kervens ORIMA
            </h1>
            <div className="text-[#fec544] text-[18px] py-2">
              Fullstack developper
            </div>

            <div className=" leading-7 my-3 text-[#a9adb8]">
              I am committed to staying constantly up to date on the latest
              technologies, languages programming and best practices, in order
              to improve my skills and offer high quality solutions. I firmly
              believe that collaboration and effective communication are
              essential to accomplish large projects. In summary, my goal as a
              young person programmer is to be part of something beneficial to
              society by creating innovative technological solutions.
            </div>

            <div className="leading-7 text-[#a9adb8] text-[14px]">
              <p>Birthday : May 01, 2000</p>
              <p>Phone : +(509) 4087 2241 / 3734 7727</p>
              <p>Email : kervensorima0@gmail.com, orimakervens21@gmail.com</p>
              <p>Originally From : Bainet sud-est, Haiti</p>
              <p>Language : Kreyol, Francais, Enlgish</p>
              <p>Freelance : Available</p>
              <p>Enterprise : Available</p>
            </div>
            <div className="my-3 py-3">
              <a
                href={kervenscv}
                className="bg-[#fec544] font-semibold cursor-pointer text-[#0a101e] px-4 py-3 my-3 rounded-[10px]"
                download={true}
              >
                Download my cv
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
