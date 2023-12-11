import { FaFacebook, FaGithub, FaInstagram, FaLinkedinIn, FaTiktok, FaTwitter } from "react-icons/fa";
import picture from "../assets/kervensbanner.png";

const SOCIALMEDIAS = [
  { link: "htpps://", icon: <FaFacebook className="text-[#0788FF] hover:text-[]" size={25} /> },
  { link: "https://www.linkedin.com/in/kervens-orima-a9b463227/", icon: <FaLinkedinIn className="text-[#348de1] hover:text-[]" size={25} /> },
  { link: "https://github.com/keke-ocodeur", icon: <FaGithub className="text-[#0A101E] hover:text-[]" size={25} /> },
  { link: "htpps://", icon: <FaInstagram className="text-[#D72F49] hover:text-[]" size={25} /> },
  { link: "htpps://", icon: <FaTiktok className="text-[#0A101E] hover:text-[]" size={25} /> },
  { link: "htpps://", icon: <FaTwitter className="text-[#0788FF] hover:text-[]" size={25} /> },
];


const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(e);
  };

  return (
    <>
      <section
        data-aos="zoom-in"
        data-aos-duration="2000"
        className="py-[4.5rem] w-full"
        id="contact"
        // style={{border:"1px solid blue"}}
      >
        <div
        
          className="xl:w-[85%] px-5  lg:w-[90%] md:w-[100%] m-auto w-full rounded-[10px] mb-5"
        >
          <header
            style={{
              border: "1px solid #053C6E",
            }}
            className="bg-[#05223D] px-3 py-6  rounded-tl-[10px] rounded-tr-[10px] text-center"
          >
            <h1 className="text-[28px] xl:pl-[7.7rem] md:pl-0 md:text-center font-semibold capitalize py-1">
              Let’s Discuss Your Project
            </h1>
            <div className="py-1 text-[16px]  text-[#CFD5DA] text-right">
              Always available for freelancing if the right project comes along,
              Feel free to contact me.
            </div>
          </header>

          <img
            src={picture}
            style={{
              border: "1px solid #052E55",
            }}
            alt="kervens portfolio contact"
            className="absolute h-[280px] my-8 z-10 p-2 mt-[-80px] mx-8 w-[260px] object-cover rounded-[15%]"
          />

          <section
            style={{
              border: "1px solid #053C6E",
            }}
            className="bg-[#052E55] flex justify-center gap-4 items-center xl:flex-nowrap lg:flex-nowrap flex-wrap rounded-bl-[10px] rounded-br-[10px]"
          >
            <div className="xl:w-[40%] lg:w-[40%] md:w-full pt-52  xl:px-8 lg:px-8 px-2 sm:w-full">
              <div className="text-[14px] text-[#7C95AA] uppercase">
                WRITE AN E-MAIL
              </div>
              <a
                href="mailto:orimakervens21@gmail.com"
                className="py-1  lowercase text-[16px] block"
              >
                orimakervens21@gmail.com
              </a>
              <a
                href="mailto:orimakervens375@gmail.com"
                className="py-1  lowercase text-[16px] block"
              >
                orimakervens375@gmail.com
              </a>

              <div className="text-[14px] text-[#7C95AA] uppercase mt-4 mb-2">
                Call Me
              </div>
              <a
                href="tel: +(509)4087 2241"
                className="py-1  lowercase text-[16px] block"
              >
                +(509)4087 2241
              </a>
              <a
                href="tel:+(509)3734 7727"
                className="py-1  lowercase text-[16px] block"
              >
                +(509)3734 7727
              </a>

              <div className="my-3">
                <div className="text-[14px] text-[#7C95AA] uppercase mt-4 mb-2">
                  My social medias
                </div>

                <div className="flex justify-start align-middle gap-3 my-4">
                  {SOCIALMEDIAS.map((m) => (
                    <a
                      href={m.link}
                      key={m.link}
                      className=" rounded-[50%]"
                    >
                      {m.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <form
              id="form"
              noValidate
              onSubmit={handleSubmit}
              className="xl:w-[60%] lg:w-[60%] md:w-full w-full w px-4 mb-5 mt-5"
            >
              <div className="grid xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-1 gap-2">
                <div className="my-2">
                  <label className="block my-1 text-[#B7C4D0]">Your name</label>
                  <input
                    style={{
                      border: "1.5px solid #123C63",
                    }}
                    className="block w-full bg-[#123556] px-4 py-3 rounded-sm outline-none border-none"
                    name="name"
                    id=""
                    type="text"
                    placeholder="Name*"
                  />
                </div>

                <div className="my-2">
                  <label className="block my-1 text-[#B7C4D0]">
                    Your email
                  </label>
                  <input
                    style={{
                      border: "1.5px solid #123C63",
                    }}
                    className="block w-full bg-[#123556] px-4 py-3 rounded-sm outline-none border-none"
                    name="email"
                    id=""
                    type="email"
                    placeholder="Email*"
                  />
                </div>
              </div>

              <div className="my-2">
                <label className="block my-1 text-[#B7C4D0]">Your email</label>
                <input
                  style={{
                    border: "1.5px solid #123C63",
                  }}
                  className="block w-full bg-[#123556] px-4 py-3 rounded-sm outline-none border-none"
                  name="email"
                  id=""
                  type="email"
                  placeholder="Email*"
                />
              </div>

              <div className="my-2">
                <label className="block my-1 text-[#B7C4D0]">
                  Your message
                </label>
                <textarea
                  style={{
                    border: "1.5px solid #123C63",
                  }}
                  rows={4}
                  cols={12}
                  name=""
                  value=""
                  placeholder="Your message*"
                  className="w-full my-5 bg-[#123556] px-4 py-3 rounded-sm outline-none border-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="block w-full text-center font-semibold uppercase hover:bg-[#000000] hover:text-white transition-all ease-in-out duration-1000 my-3 bg-[#0788FF] py-3 px-10 rounded-[20px] border-none outline-none"
              >
                Send message
              </button>
            </form>
          </section>
        </div>
      </section>
    </>
  );
};

export default Contact;
