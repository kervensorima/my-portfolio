import { FaPlus } from "react-icons/fa";
import project6 from "../assets/popup-project-6.jpg";

const PROJECTS = [
  { img: project6, title: "", detail: "" },
  { img: project6, title: "", detail: "" },
  { img: project6, title: "", detail: "" },
  { img: project6, title: "", detail: "" },
  { img: project6, title: "", detail: "" },
  { img: project6, title: "", detail: "" },
];


const Projects = () => {
  // const [start, setStart] = useState(0);
  // const [end, setEnd] = useState(4);

  // const changeImage = (currentIndex) => {
  //   setEnd(currentIndex === 0 ? 6 : 3);
  // };

  return (
    <>
      <section
        style={{ borderBottom: "1px solid #101624" }}
        id="projects"
        className="bg-[#0A101E] m-0 py-6"
      >
        <div>
          <h1 className="text-center text-[30px] uppercase text-[rgb(244,181,38)]">
            Projects
          </h1>
          <div className="w-[15%] m-auto px-1 h-0.5 bg-[#3f4551] mt-3 mb-10">
            <div className="bg-[rgb(244,181,38)] h-0.5 w-[50%] m-auto"></div>
          </div>

          <div className="container-scroll   overflow-x-scroll flex justify-start align-middle items-center  py-4 gap-3 xl:flex-nowrap lg:flex-nowrap md:flex-wrap flex-wrap">
            {PROJECTS.map((v, k) => (
              <div
                data-aos="zoom-in-down"
                data-aos-delay="50"
                data-aos-duration="1000"
                key={k + v}
                className="customAnimation bg-white ml-2 flex-shrink-0 mb-2 h-[340px] xl:min-w-[350px] lg:min-w-[330px] min-w-[100%] rounded-[8px] px-1.5 py-2"
              >
                <header className="relative container-img">
                  <img
                    src={v.img}
                    className="h-[250px] w-full object-cover rounded-[8px]  cursor-pointer"
                    alt={v.detail}
                    loading="lazy"
                  />
                  <span className="absolute top-[120px] cursor-pointer left-[45%] rounded-[50%] bg-white px-1 py-1">
                    <FaPlus size={30} className=" text-[#040C16] font-normal" />
                  </span>
                </header>

                <div className="text-[#0A101E] py-2 px-2">
                  <h1 className="text-[20px] font-semibold "> Web Design</h1>
                  <p className="text-[14px] ">Web Design, App Design</p>
                </div>
              </div>
            ))}
          </div>

          {/* <div className="flex justify-center align-middle items-center py-3 gap-2">
            {Array.from({ length: 2 }, (v, k) => (
              <div
                key={k + v}
                onClick={() => {
                  changeImage(k);
                }}
                className="bg-[#0788FF] w-3.5 h-3.5  rounded-[50%] cursor-pointer"
              ></div>
            ))}
          </div> */}
        </div>
      </section>
    </>
  );
};

export default Projects;
