const SKILLS = [
  { skill: "Git/Github", percentage: "70%" },
  { skill: "Html/Css", percentage: "80%" },
  { skill: "Express Js (Prisma, mongoose, sequelize)", percentage: "70%" },
  { skill: "Figma", percentage: "50%" },
  { skill: "Microsoft office", percentage: "80%" },
  { skill: "Marketing service", percentage: "50%" },
  { skill: "Python, Django", percentage: " 70%" },
  { skill: "React js/ React Native", percentage: "75%" },
  { skill: "Oracle, My sql, PostgreSql", percentage: "80%" },
  { skill: "Tailwind css/ Bootstrap 5", percentage: "80%" },
];

const Skills = () => {
  return (
    <>
      <section
        style={{ background: "rgb(16, 22, 36)" }}
        id="skills"
        className="py-[4.5rem] w-[95%] m-auto"
      >
        <h1 className="text-center text-[30px] uppercase text-[rgb(244,181,38)]">
          SKILLS
        </h1>
        <div className="w-[15%] m-auto px-1 h-0.5 bg-[#3f4551] mt-3 mb-10">
          <div className="bg-[rgb(244,181,38)] h-0.5 w-[50%] m-auto "></div>
        </div>

        <div className="flex justify-center py-4 align-middle gap-2 xl:px-20 lg:px-20 px-3 md:px-10 sm:px-2  w-full m-auto mt-5  md:m-0 sm:m-0 xl:flex-nowrap lg:flex-nowrap md:flex-wrap flex-wrap">
          <div
            data-aos="zoom-out-left"
            data-aos-duration="2000"
            className="xl:w-[50%] lg:w-[50%] md:w-full w-full px-4"
          >
            <h1 className="text-white text-[30px] font-semibold py-3">
              All the skills that I have in that field of work are mentioned.
            </h1>

            <div className="text-[#acb0b8]">
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
              nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
              erat, sed diam voluptua. At vero eos et accusam et justo duo
              dolores. Stet clita kasd gubergren, no sea takimata sanctus est
              Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur
              sadipscing elitr, sed diam nonumy eirmod tempor invidunt.
            </div>
          </div>

          <div
            data-aos="zoom-out-right"
            data-aos-duration="2000"
            className="xl:w-[50%] lg:w-[50%] md:w-full w-full px-4 mb-2"
          >
            {SKILLS.map((v, k) => (
              <div key={k} className="mb-3">
                <div className="flex justify-between py-1">
                  <span>{v.skill}</span>
                  <span>{v.percentage}</span>
                </div>
                <div className="w-[100%] m-auto  h-0.5 bg-[#3f4551] mt-1 mb-1">
                  <div
                    className={`bg-[rgb(244,181,38)] h-0.5 w-[${v.percentage}] `}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Skills;
