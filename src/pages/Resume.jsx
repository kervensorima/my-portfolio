import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

const EDUCATIONS = [
  {
    id: 1,
    year: "2018-2022",
    profession: "Master of Computer Science",
    institute: "INUKA University",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ligula nulla, tincidunt id faucibus sed, suscipit feugiat turpis.",
  },
  {
    id: 2,
    year: "2018-2022",
    profession: "Master of Computer Science",
    institute: "INUKA University",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ligula nulla, tincidunt id faucibus sed, suscipit feugiat turpis.",
  },
  {
    id: 3,
    year: "2018-2022",
    profession: "Master of Computer Science",
    institute: "INUKA University",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ligula nulla, tincidunt id faucibus sed, suscipit feugiat turpis.",
  },
  {
    id: 3,
    year: "2018-2022",
    profession: "Master of Computer Science",
    institute: "INUKA University",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ligula nulla, tincidunt id faucibus sed, suscipit feugiat turpis.",
  },
];

const EXPRIENCES = [
  {
    id: 1,
    year: "2018-2022",
    post: "Master of Computer Science",
    company: "INUKA University",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ligula nulla, tincidunt id faucibus sed, suscipit feugiat turpis.",
  },
  {
    id: 1,
    year: "2018-2022",
    post: "Master of Computer Science",
    company: "INUKA University",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ligula nulla, tincidunt id faucibus sed, suscipit feugiat turpis.",
  },
];

const Resume = () => {
  return (
    <>
      <section className="py-[4.5rem] w-full" id="resume">
        <h1 className="text-center text-[30px] uppercase text-[rgb(244,181,38)]">
          Resume
        </h1>
        <div className="w-[15%] m-auto px-1 h-0.5 bg-[#3f4551] mt-3 mb-10">
          <div className="bg-[rgb(244,181,38)] h-0.5 w-[50%] m-auto"></div>
        </div>

        <div className="flex justify-center py-4 align-middle gap-3 xl:px-20 lg:px-20 md:px-14 px-5 w-full m-auto  md:m-0 sm:m-0 mt-5 xl:flex-nowrap lg:flex-nowrap md:flex-wrap flex-wrap">
          <div
            data-aos="fade-left"
            data-aos-duration="2000"
            className="xl:w-[50%] lg:w-[50%] md:w-full w-full px-2 mb-2"
          >
            <h1 className="text-white text-[28px] font-semibold py-3 flex gap-2 justify-start align-middle items-center">
              <FaGraduationCap
                className="text-[#3f4551] mx-2 transition-all duration-100 ease-in-out hover:text-[rgb(244,181,38)] "
                size={30}
              />
              <span>Education</span>
            </h1>

            <div
              style={{
                borderLeft: "2px solid #3f4551",
              }}
              className="mt-3 mb-2"
            >
              {EDUCATIONS.map((e,i) => (
                <div
                  style={
                    {
                      // borderLeft:"2px solid #3f4551"
                    }
                  }
                  key={e.id+i}
                  className="pl-10 pr-3 mb-5"
                >
                  <h1 className="text-[22px] capitalize text-[rgb(244,181,38)] font-semibold py-3">
                    {e.profession}
                  </h1>
                  <p className="py-1 text-[#9195a1] text-[15px]">{e.year}</p>
                  <div className="py-2 text-[18px] uppercase text-white">
                    {e.institute}
                  </div>
                  <div className="py-3 text-[#9195a1]">{e.description}</div>
                </div>
              ))}
            </div>
          </div>

          <div
            data-aos="fade-right"
            data-aos-duration="2000"
            className="xl:w-[50%] lg:w-[50%] md:w-full w-full px-4 mb-2"
          >
            <h1 className="text-white text-[28px] font-semibold py-3 flex gap-2 justify-start align-middle items-center">
              <FaBriefcase
                className="text-[#3f4551] mx-2 transition-all duration-100 ease-in-out hover:text-[rgb(244,181,38)] "
                size={30}
              />
              <span>Experience</span>
            </h1>

            <div
              style={{
                borderLeft: "2px solid #3f4551",
              }}
              className="mt-3 mb-2"
            >
              {EXPRIENCES.map((e, i) => (
                <div
                  style={
                    {
                      // borderLeft:"2px solid #3f4551"
                    }
                  }
                  key={e.id + i}
                  className="pl-10 pr-3 mb-5"
                >
                  <h1 className="text-[22px] capitalize text-[rgb(244,181,38)] font-semibold py-3">
                    {e.post}
                  </h1>
                  <p className="py-1 text-[#9195a1] text-[15px]">{e.year}</p>
                  <div className="py-2 text-[18px] uppercase text-white">
                    {e.company}
                  </div>
                  <div className="py-3 text-[#9195a1]">{e.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Resume;
