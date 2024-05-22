import edu1 from "../assets/edu1.png"
import edu2 from "../assets/edu2.png"
import on1 from "../assets/on1.png"
import on2 from "../assets/on2.png"
import kon1 from "../assets/kon1.png"
import kon2 from "../assets/kon2.png"
import kon3 from "../assets/kon3.png"
import kon4 from "../assets/kon4.png"
import kraf1 from "../assets/kraf1.png"
import kraf2 from "../assets/kraf2.png"
import kraf3 from "../assets/kraf3.png"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"




// import { ImageDrawer } from "../components/ImageDrawer";
import { t } from "i18next"
import { ESSA1_FLAG, ESSA2_FLAG } from "../constants/constant"

const PROJECTS = [
  {
    img: edu1, title: "Group eduqua", detail: "Une plaforme education haitien",
    projectPictures: [edu1, edu2]
  },
  {
    img: on1, title: "Onfej", detail: "Website pour une organisation a but non lucratif",
    projectPictures: [on1, on2]
  },
  {
    img: kon2, title: "Plateforme Kontak Ayiti", detail: "Plaforme de echange de contact pour des professionels Haitiens en Haiti et dans la disporat",
    projectPictures: [kon1, kon2, kon3, kon4]
  },
  {
    img: kraf3, title: "Code Craft website", detail: "Website prof d'une q'equipe de developpement de projet informatique",
    projectPictures: [kraf1, kraf2, kraf3]
  },
  // {
  //   img: kraf3, title: "ESSA Plaforme de fomation", detail: "Plateforme de formation pour des professionels Haitiens",
  //   projectPictures: [ESSA1_FLAG.src, ESSA2_FLAG.src]
  // },
];


const Projects = () => {
  const LINKS = t('header.links', { returnObjects: true })

  return (
    <>
      <section
        style={{ borderBottom: "1px solid #101624" }}
        id={LINKS[4]}
        className="bg-[#0A101E] m-0 py-6"
      >
        <div>
          <h1 className="text-center text-[30px] uppercase text-[rgb(244,181,38)]">
            Projects
          </h1>
          <div className="w-[15%] m-auto px-1 h-0.5 bg-[#3f4551] mt-3 mb-10">
            <div className="bg-[rgb(244,181,38)] h-0.5 w-[50%] m-auto"></div>
          </div>
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent>
              {PROJECTS.map((item, index) => (
                <CarouselItem key={index} className="md:basis-1/3 lg:basis-1/3">
                  <div
                    data-aos="zoom-in-down"
                    data-aos-delay="50"
                    data-aos-duration="1000"
                    key={index}
                    className="customAnimation bg-white ml-2 flex-shrink-0 mb-2 h-[350px] xl:min-w-[360px] lg:min-w-[340px] min-w-[100%] rounded-[8px] px-1 py-1"
                  >
                    <header className="relative container-img">
                      <img
                        src={item.img}
                        className="h-[250px] w-full object-cover rounded-[8px]  cursor-pointer"
                        alt={item.detail}
                        loading="lazy"
                      />
                      <div
                        className="absolute top-[120px] cursor-pointer left-[45%] rounded-[50%] bg-white px-1 py-1">
                        {/* <FaPlus size={30} className=" text-[#040C16] font-normal" /> */}
                        {/* <ImageDrawer project={item} /> */}
                      </div>

                    </header>

                    <div className="text-[#0A101E] py-4 px-2">
                      <h1 className="text-[17px] font-semibold ">
                        {item?.title}
                      </h1>
                      <p className="text-[14px] mb-4">
                        {item?.detail}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious className={`text-orange-500`} />
            <CarouselNext className={`text-orange-500`} />

          </Carousel>

        </div>
      </section>
    </>
  );
};

export default Projects;
