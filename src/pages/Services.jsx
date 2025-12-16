import { useTranslation } from "react-i18next";
import { useState } from "react";
import { SERVICES_IMG } from "../constants/constant";

const Services = () => {
  const { t } = useTranslation();
  const LINKS = t('header.links', { returnObjects: true });
  const SERVICES = t("services.servicesArray", { returnObjects: true });
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <>
      <section className="py-20 w-full bg-[#0A101E]" id={LINKS[2]}>
        <div className="max-w-full mx-auto px-4">
          {/* Header */}
          <h1 className="text-center text-4xl md:text-5xl font-bold uppercase text-[#F4B526] tracking-wide">
            {t('services.title')}
          </h1>
          <div className="w-24 mx-auto h-1 bg-gradient-to-r from-transparent via-[#F4B526] to-transparent mt-4 mb-16"></div>

          {/* Services Grid */}
          <div className="xl:px-16 lg:px-12 md:px-6 px-2 gap-6 flex justify-center items-stretch flex-wrap">
            {SERVICES.map((item, i) => (
              <div
                data-aos="zoom-in-up"
                data-aos-duration="2000"
                key={i}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative w-[320px] min-h-[380px] bg-[#0F1729] border border-[#1E293B] hover:border-[#F4B526] rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-[#F4B526]/20 hover:-translate-y-2 overflow-hidden"
              >
                {/* Background Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#F4B526]/0 via-[#F4B526]/0 to-[#F4B526]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-[#F4B526]/5 rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon Container */}
                <div className="relative z-10 flex justify-center mb-6 mt-4">
                  <div className="relative">
                    {/* Icon Background Circle */}
                    <div className={`absolute inset-0 bg-[#F4B526]/10 rounded-full blur-xl transition-all duration-300 ${
                      hoveredCard === i ? 'scale-150 opacity-100' : 'scale-100 opacity-0'
                    }`} />
                    
                    {/* Icon Wrapper */}
                    <div className="relative w-20 h-20 bg-[#1E293B] group-hover:bg-[#F4B526]/20 border-2 border-[#F4B526]/30 group-hover:border-[#F4B526] rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <img
                        alt={item.name}
                        src={`${SERVICES_IMG[i]}`}
                        className="h-10 w-10 object-contain filter brightness-90 group-hover:brightness-110 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10 text-center">
                  <h2 className="text-xl font-bold text-white group-hover:text-[#F4B526] transition-colors duration-300 mb-4 min-h-[60px] flex items-center justify-center">
                    {item.name}
                  </h2>
                  
                  <p className="text-[#a9adb8] group-hover:text-[#c5c9d3] text-sm leading-relaxed text-justify transition-colors duration-300">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom Accent Line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#F4B526] to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                {/* Hover Indicator */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-2 h-2 bg-[#F4B526] rounded-full animate-pulse" />
                </div>
              </div>
            ))}
          </div>

          {/* Optional: Call to Action */}
          <div className="text-center mt-16">
            <p className="text-gray-400 text-lg mb-4">
              Interested in working together?
            </p>
            <button className="group inline-flex items-center gap-2 bg-[#F4B526] hover:bg-[#fec544] text-[#0a101e] font-semibold px-8 py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#F4B526]/50">
              Get In Touch
              <svg 
                className="w-5 h-5 transition-transform group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;