import { useTranslation } from "react-i18next";
import { useState } from "react";

const Skills = () => {
  const { t } = useTranslation();
  const SKILLS = t('skills.skillsArray', { returnObjects: true });
  const LINKS = t('header.links', { returnObjects: true });
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <>
      <section
        style={{ background: "rgb(16, 22, 36)" }}
        id={LINKS[3]}
        className="py-20 w-full"
      >
        <div className="max-w-full mx-auto px-4">
          {/* Header */}
          <h1 className="text-center text-4xl md:text-5xl font-bold uppercase text-[#F4B526] tracking-wide">
            {t('skills.title')}
          </h1>
          <div className="w-24 mx-auto h-1 bg-gradient-to-r from-transparent via-[#F4B526] to-transparent mt-4 mb-16"></div>

          {/* Content */}
          <div className="flex justify-center items-start gap-8 xl:px-20 lg:px-20 px-3 md:px-10 mt-5 xl:flex-nowrap lg:flex-nowrap md:flex-wrap flex-wrap">
            {/* Description Section */}
            <div
              data-aos="zoom-out-left"
              data-aos-duration="2000"
              className="xl:w-[50%] lg:w-[50%] md:w-full w-full"
            >
              <div className="bg-[#0F1729] border border-[#1E293B] rounded-2xl p-8 hover:border-[#F4B526] transition-all duration-300 hover:shadow-2xl hover:shadow-[#F4B526]/10 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-[#F4B526]/10 rounded-lg flex items-center justify-center border border-[#F4B526]/30">
                    <svg className="w-6 h-6 text-[#F4B526]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h2 className="text-white text-3xl font-bold">
                    {t('skills.section1.title')}
                  </h2>
                </div>

                <p className="text-[#acb0b8] text-justify text-base leading-relaxed">
                  {t('skills.section1.description')}
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="bg-[#1E293B]/50 rounded-xl p-4 border border-[#F4B526]/20 hover:border-[#F4B526]/50 transition-all">
                    <div className="text-3xl font-bold text-[#F4B526] mb-1">{SKILLS?.length || 0}+</div>
                    <div className="text-sm text-gray-400">Skills Mastered</div>
                  </div>
                  <div className="bg-[#1E293B]/50 rounded-xl p-4 border border-[#F4B526]/20 hover:border-[#F4B526]/50 transition-all">
                    <div className="text-3xl font-bold text-[#F4B526] mb-1">5+</div>
                    <div className="text-sm text-gray-400">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Skills Progress Section */}
            <div
              data-aos="zoom-out-right"
              data-aos-duration="2000"
              className="xl:w-[50%] lg:w-[50%] md:w-full w-full"
            >
              <div className="bg-[#0F1729] border border-[#1E293B] rounded-2xl p-8 hover:border-[#F4B526] transition-all duration-300 hover:shadow-2xl hover:shadow-[#F4B526]/10">
                <div className="space-y-6">
                  {SKILLS.map((v, k) => (
                    <div 
                      key={k} 
                      className="group"
                      onMouseEnter={() => setHoveredSkill(k)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white font-semibold text-base group-hover:text-[#F4B526] transition-colors">
                          {v.skill}
                        </span>
                        <span className="text-[#F4B526] font-bold text-sm px-3 py-1 bg-[#F4B526]/10 rounded-lg border border-[#F4B526]/30">
                          {v.percentage}
                        </span>
                      </div>
                      
                      {/* Progress Bar Container */}
                      <div className="relative w-full h-3 bg-[#1E293B] rounded-full overflow-hidden border border-[#F4B526]/20">
                        {/* Background Glow Effect */}
                        <div 
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{
                            background: `linear-gradient(90deg, transparent, rgba(244, 181, 38, 0.1) ${v.percentage}, transparent)`
                          }}
                        />
                        
                        {/* Animated Progress Bar */}
                        <div
                          style={{ 
                            width: hoveredSkill === k ? v.percentage : '0%',
                            transition: 'width 1s ease-out'
                          }}
                          className="h-full bg-gradient-to-r from-[#F4B526] to-[#fec544] rounded-full relative overflow-hidden"
                        >
                          {/* Shimmer Effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" 
                            style={{
                              backgroundSize: '200% 100%',
                              animation: 'shimmer 2s infinite'
                            }}
                          />
                        </div>
                      </div>

                      {/* Skill Level Indicator */}
                      <div className="mt-1 text-xs text-gray-500 group-hover:text-gray-400 transition-colors">
                        {parseInt(v.percentage) >= 90 ? '🔥 Expert' : 
                         parseInt(v.percentage) >= 75 ? '⭐ Advanced' :
                         parseInt(v.percentage) >= 60 ? '✓ Intermediate' : '📚 Learning'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
          .animate-shimmer {
            animation: shimmer 2s infinite;
          }
        `}</style>
      </section>
    </>
  );
};

export default Skills;