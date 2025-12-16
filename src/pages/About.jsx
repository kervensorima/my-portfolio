import { t } from "i18next";
import kervenscv from "../assets/kervenscv.pdf"; // Your CV file

const About = () => {
  const LINKS = t('header.links', { returnObjects: true });

  return (
    <section
      className="pt-20 pb-8 w-full bg-[#0A101E]"
      id={LINKS[1]}
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <h1 className="text-center text-4xl md:text-5xl font-bold uppercase text-[#F4B526] tracking-wide">
          {t('about.title')}
        </h1>
        <div className="w-24 mx-auto h-1 bg-gradient-to-r from-transparent via-[#F4B526] to-transparent mt-4 mb-16"></div>

        {/* Content */}
        <div className="flex justify-center items-start gap-8 flex-wrap lg:flex-nowrap">
          {/* Profile Card - Optional, uncomment if you want to use it */}
          
          <div
            data-aos="fade-left"
            data-aos-duration="1000"
            className="w-full  bg-[#0F1729] border border-[#1E293B] rounded-2xl p-8 hover:border-[#F4B526] transition-all duration-300 hover:shadow-2xl hover:shadow-[#F4B526]/10"
          >
            <div className="mb-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                {t('about.introduction')}
              </h2>
              <div className="inline-block px-4 py-2 bg-[#F4B526]/10 rounded-lg border border-[#F4B526]/30">
                <span className="text-[#F4B526] text-lg font-semibold">
                  {t('about.position')}
                </span>
              </div>
            </div>

            <p className="text-[#a9adb8] leading-relaxed text-justify mb-6 text-base">
              {t('about.aboutMe')}
            </p>

            {/* Info Grid */}
            <div className="space-y-3 mb-8">
              <InfoItem icon="📱" text={t('about.phones')} />
              <InfoItem icon="✉️" text={t('about.emails')} />
              <InfoItem icon="🌍" text={t('about.languages')} />
              
              <div className="flex flex-wrap gap-3 pt-2">
                <StatusBadge text={t('about.freelance')} />
                <StatusBadge text={t('about.enterprise')} />
              </div>
            </div>

            {/* Download Button */}
            <a
              href={kervenscv}
              className="group inline-flex items-center gap-3 bg-[#F4B526] hover:bg-[#fec544] font-semibold text-[#0a101e] px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#F4B526]/50"
              download={true}
            >
              <svg 
                className="w-5 h-5 transition-transform group-hover:translate-y-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                />
              </svg>
              {t('about.buttonTitle')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper Components
const InfoItem = ({ icon, text }) => (
  <div className="flex items-center gap-3 text-[#a9adb8] hover:text-white transition-colors group">
    <span className="text-2xl group-hover:scale-110 transition-transform">{icon}</span>
    <span className="text-sm">{text}</span>
  </div>
);

const StatusBadge = ({ text }) => (
  <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E293B] border border-[#F4B526]/20 rounded-lg text-[#F4B526] text-sm hover:bg-[#F4B526]/10 transition-colors">
    <span className="w-2 h-2 bg-[#F4B526] rounded-full animate-pulse"></span>
    {text}
  </span>
);

export default About;




















// import { useTranslation } from "react-i18next";
// import kervenscv from "../assets/kervenscv.pdf";
// import { UNSPLASH } from "../constants/constant";

// const About = () => {
//   const { t } = useTranslation();
//   const LINKS = t('header.links', { returnObjects: true });

//   return (
//     <>
//       <section
//         className="pt-20 pb-8 w-full mt-4 bg-[#0A101E]"
//         id={LINKS[1]}
//       >
//         <div className="max-w-7xl mx-auto px-4">
//           {/* Header */}
//           <h1 className="text-center text-4xl md:text-5xl font-bold uppercase text-[#F4B526] tracking-wide">
//             {t('about.title')}
//           </h1>
//           <div className="w-24 mx-auto h-1 bg-gradient-to-r from-transparent via-[#F4B526] to-transparent mt-4 mb-16"></div>

//           {/* Content */}
//           <div className="flex justify-center items-start gap-8 xl:px-18 lg:px-14 md:px-6 px-2 mt-5 xl:flex-nowrap lg:flex-nowrap md:flex-wrap flex-wrap">
//             {/* Profile Image Card - Optional */}
//             <div
//               data-aos="flip-left"
//               data-aos-duration="2000"
//               style={{
//                 backgroundImage: `url(${UNSPLASH})`,
//                 backgroundSize: 'cover',
//                 backgroundPosition: 'center',
//               }}
//               className="relative group h-[460px] xl:w-[50%] lg:w-[50%] md:w-full w-full rounded-2xl overflow-hidden border border-[#1E293B] hover:border-[#F4B526] transition-all duration-300 bg-fixed"
//             >
//               <div className="absolute inset-0 bg-gradient-to-t from-[#0A101E] via-[#0A101E]/30 to-transparent"></div>
//               <div className="absolute inset-0 bg-[#F4B526]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//             </div>

//             {/* Info Section */}
//             <div
//               data-aos-duration="2000"
//               data-aos="flip-right"
//               className="px-3 xl:w-[50%] lg:w-[50%] md:w-full w-full bg-[#0F1729] border border-[#1E293B] rounded-2xl p-8 hover:border-[#F4B526] transition-all duration-300 hover:shadow-2xl hover:shadow-[#F4B526]/10"
//             >
//               <div className="mb-6">
//                 <h1 className="text-3xl md:text-4xl pb-2 font-bold text-white">
//                   {t('about.introduction')}
//                 </h1>
//                 <div className="inline-block mt-2 px-4 py-2 bg-[#F4B526]/10 rounded-lg border border-[#F4B526]/30">
//                   <div className="text-[#fec544] text-lg font-semibold">
//                     {t('about.position')}
//                   </div>
//                 </div>
//               </div>

//               <div className="leading-7 my-4 text-[#a9adb8] text-justify mb-6 text-base">
//                 {t('about.aboutMe')}
//               </div>

//               {/* Contact Info */}
//               <div className="space-y-3 mb-6 text-[#a9adb8] text-sm">
//                 <div className="flex items-center gap-3 hover:text-white transition-colors group">
//                   <span className="text-xl group-hover:scale-110 transition-transform">📱</span>
//                   <p>{t('about.phones')}</p>
//                 </div>
                
//                 <div className="flex items-center gap-3 hover:text-white transition-colors group">
//                   <span className="text-xl group-hover:scale-110 transition-transform">✉️</span>
//                   <p>{t('about.emails')}</p>
//                 </div>
                
//                 <div className="flex items-center gap-3 hover:text-white transition-colors group">
//                   <span className="text-xl group-hover:scale-110 transition-transform">🌍</span>
//                   <p>{t('about.languages')}</p>
//                 </div>
                
//                 <div className="flex flex-wrap gap-3 pt-3">
//                   <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E293B] border border-[#F4B526]/20 rounded-lg text-[#F4B526] text-sm hover:bg-[#F4B526]/10 transition-colors">
//                     <span className="w-2 h-2 bg-[#F4B526] rounded-full animate-pulse"></span>
//                     {t('about.freelance')}
//                   </span>
//                   <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E293B] border border-[#F4B526]/20 rounded-lg text-[#F4B526] text-sm hover:bg-[#F4B526]/10 transition-colors">
//                     <span className="w-2 h-2 bg-[#F4B526] rounded-full animate-pulse"></span>
//                     {t('about.enterprise')}
//                   </span>
//                 </div>
//               </div>

//               {/* Download Button */}
//               <div className="my-3 py-3">
//                 <a
//                   href={kervenscv}
//                   className="group inline-flex items-center gap-3 bg-[#fec544] hover:bg-[#F4B526] font-semibold text-[#0a101e] px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#F4B526]/50"
//                   download={true}
//                 >
//                   <svg 
//                     className="w-5 h-5 transition-transform group-hover:translate-y-1" 
//                     fill="none" 
//                     stroke="currentColor" 
//                     viewBox="0 0 24 24"
//                   >
//                     <path 
//                       strokeLinecap="round" 
//                       strokeLinejoin="round" 
//                       strokeWidth={2} 
//                       d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
//                     />
//                   </svg>
//                   {t('about.buttonTitle')}
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default About;