import { useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Your original imports - replace with actual paths
import land1 from "../assets/land1.png";
import land2 from "../assets/land2.png";
import land3 from "../assets/land3.png";
import land4 from "../assets/land4.png";
import land5 from "../assets/land5.png";
import land6 from "../assets/land6.png";

import edu1 from "../assets/edu1.png";
import edu2 from "../assets/edu2.png";
import on1 from "../assets/on1.png";
import on2 from "../assets/on2.png";
import kon1 from "../assets/dahsp-client.png";
import kon2 from "../assets/dash-admin.png";
import kon3 from "../assets/login.png";
import kon4 from "../assets/kon4.png";
import kraf1 from "../assets/kraf1.png";
import kraf2 from "../assets/kraf2.png";
import kraf3 from "../assets/kraf3.png";
import { t } from "i18next";

const PROJECTS = [
  {
    img: land6,
    title: "KarayibGo",
    detail: "KarayibGo est un organisme de développement touristique haïtien.",
    projectPictures: [land1, land2, land3, land4, land5],
    link: "https://dev.karayibgo.com/",
  },
  {
    img: kraf3,
    title: "Code Craft website",
    detail:
      "Website prof d'une q'equipe de developpement de projet informatique",
    projectPictures: [kraf1, kraf2, kraf3],
    link: "",
  },
  {
    img: on1,
    title: "Onfej",
    detail: "Website pour une organisation a but non lucratif",
    projectPictures: [on1, on2],
    link: "https://dev.karayibgo.com/",
  },
  {
    img: edu1,
    title: "Group eduqua",
    detail: "Une plaforme education haitien",
    projectPictures: [edu1, edu2],
    link: "https://educa-groupe.netlify.app/",
  },
  {
    img: kon2,
    title: "Plateforme Kontak Ayiti",
    detail:
      "Plaforme de echange de contact pour des professionels Haitiens en Haiti et dans la disporat",
    projectPictures: [kon1, kon2, kon3, kon4],
    link: "https://kontakayiti.com/",
  },
];

const ImageModal = ({ isOpen, onClose, project }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!isOpen) return null;

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === project.projectPictures.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? project.projectPictures.length - 1 : prev - 1
    );
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-90 z-[11111111] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white text-4xl hover:text-[#F4B526] transition-colors"
        >
          ×
        </button>

        <div className="relative">
          <img
            src={project.projectPictures[currentIndex]}
            alt={project.title}
            className="w-full h-[70vh] object-contain rounded-lg"
          />

          {project.projectPictures.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#0A101E] bg-opacity-80 hover:bg-[#F4B526] text-white p-3 rounded-full transition-all"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#0A101E] bg-opacity-80 hover:bg-[#F4B526] text-white p-3 rounded-full transition-all"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {project.projectPictures.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      idx === currentIndex ? "bg-[#F4B526] w-8" : "bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="mt-4 text-center">
          <h3 className="text-2xl font-bold text-[#F4B526]">{project.title}</h3>
          <p className="text-gray-300 mt-2">{project.detail}</p>

          {project?.link && (
            <a
              target="_blank"
              href={`${project.link}`}
              className="py-4 text-[#F4B526]"
            >
              Click to see
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const LINKS = t("header.links", { returnObjects: true });

  const openModal = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  return (
    <>
      <section
        style={{ borderBottom: "1px solid #101624" }}
        id={LINKS[4]}
        className="bg-[#0A101E] m-0 py-12 px-4"
      >
        <div className="max-w-7xl mx-auto">
          <h1 className="text-center text-4xl md:text-5xl font-bold uppercase text-[#F4B526] tracking-wide">
            {t("projects.title")}
          </h1>
          <div className="w-24 mx-auto h-1 bg-gradient-to-r from-transparent via-[#F4B526] to-transparent mt-4 mb-12"></div>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {PROJECTS.map((item, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="group relative border border-[#1E293B] hover:border-[#F4B526] ml-2 mb-4 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-[#F4B526]/20 bg-[#0F1729]">
                    <div className="relative overflow-hidden h-64">
                      <img
                        src={item.img}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        alt={item.detail}
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F1729] via-transparent to-transparent opacity-60" />

                      <button
                        onClick={() => openModal(item)}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#F4B526] text-[#0A101E] p-4 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 transform shadow-lg"
                      >
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                          />
                        </svg>
                      </button>
                    </div>

                    <div className="p-5 bg-[#0F1729]">
                      <h2 className="text-xl font-bold text-white group-hover:text-[#F4B526] transition-colors mb-2">
                        {item?.title}
                      </h2>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {item?.detail}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-xs text-gray-500">
                          {item.projectPictures.length} images
                        </span>
                        <button
                          onClick={() => openModal(item)}
                          className="text-[#F4B526] text-sm font-medium hover:underline flex items-center gap-1"
                        >
                          View Gallery
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious className="bg-[#0F1729] hover:bg-[#F4B526] text-white border-[#1E293B] hover:border-[#F4B526] font-bold -left-4 transition-all" />
            <CarouselNext className="bg-[#0F1729] hover:bg-[#F4B526] text-white border-[#1E293B] hover:border-[#F4B526] font-bold -right-4 transition-all" />
          </Carousel>
        </div>
      </section>

      {selectedProject && (
        <ImageModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          project={selectedProject}
        />
      )}
    </>
  );
};

export default Projects;
