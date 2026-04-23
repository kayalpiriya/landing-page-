// import Image from "next/image";

// const Hero = () => {
//   return (
//     <section 
//       style={{
//         background: "linear-gradient(180deg, #FFFFFF 34.08%, #EEF7FF 56.94%, #BCE3FF 89.79%)",
//       }}
//       className="w-full flex flex-col items-center pt-16 md:pt-24 px-6 text-center overflow-x-hidden relative min-h-[850px] md:min-h-[1000px]"
//     >
//       {/* 1. Main Title */}
//       <h1 className="font-urbanist font-bold text-center self-stretch mx-auto text-black
//                    text-[36px] leading-[40px] tracking-[0.36px]
//                    md:text-[60px] md:leading-[60px] md:tracking-[0.6px] md:max-w-[844px]">
//         Transform Your Conversations with Smart <span className="text-primary-500">AI Chatbots!</span>
//       </h1>

//       {/* 2. Sub-text */}
//       <p className="mt-3 md:mt-6 font-urbanist font-normal text-center mx-auto text-[#545C66]
//                    text-[16px] leading-[24px] tracking-[0.16px] self-stretch
//                    w-full max-w-[327px] 
//                    md:text-[20px] md:leading-[28px] md:tracking-[0.2px] md:max-w-[750px]">
//         Discover the power of ChatBuddy AI - your ultimate personal AI companion designed to enhance communication and supercharge your productivity.
//       </p>

//       {/* 3. CTA Button */}
//       <button className="mt-3 flex flex-col items-center justify-center bg-primary-500 rounded-[300px] shadow-btn-shadow border-none cursor-pointer hover:opacity-90 transition-all
//                        w-[202px] py-[10px] px-[20px] gap-[10px]
//                        md:w-[200px] md:flex-row md:px-[4px]">
        
//         <span className="text-white font-urbanist font-normal text-center
//                          text-[12px] leading-[16px] tracking-[0.12px]
//                          md:text-[16px] md:leading-[24px] md:tracking-[0.16px]">
//           Try 7-Days Free Trial
//         </span>
//       </button>

//       {/* 4. Trust Badges */}
//       <div className="mt-6 md:mt-5 flex flex-wrap justify-center gap-[20px] md:gap-[100px] lg:gap-[100px]">
//         {/* Chrome Store Badge */}
//         <div className="flex items-center gap-4">
//           <div className="w-16 h-16 p-3 bg-white border border-black/10 rounded-[16px] flex items-center justify-center shadow-sm">
//             <Image src="/SVG.svg" alt="Chrome" width={40} height={40} />
//           </div>
//           <div className="flex flex-col items-start text-left">
//             <div className="flex items-center gap-1">
//               <span className="font-bold text-black font-urbanist text-[16px]">4.9 / 5.0</span>
//               <div className="flex">
//                 {[...Array(5)].map((_, i) => (
//                   <Image key={i} src="/SVG (2).svg" alt="star" width={20} height={20} />
//                 ))}
//               </div>
//             </div>
//             <span className="text-gray-text font-urbanist font-normal text-[15.8px]">On Chrome Store</span>
//           </div>
//         </div>

//         {/* Product Hunt Badge */}
//         <div className="flex items-center gap-4">
//           <div className="w-16 h-16 p-3 bg-white border border-black/10 rounded-[16px] flex items-center justify-center shadow-sm">
//             <Image src="/SVG (1).svg" alt="Icon" width={40} height={40} />
//           </div>
//           <div className="flex flex-col items-start text-left">
//             <div className="flex items-center gap-1">
//               <span className="font-bold text-black font-urbanist text-[16px]">4.9 / 5.0</span>
//               <div className="flex">
//                 {[...Array(5)].map((_, i) => (
//                   <Image key={i} src="/SVG (2).svg" alt="star" width={20} height={20} />
//                 ))}
//               </div>
//             </div>
//             <span className="text-gray-text font-urbanist font-normal text-[15.8px]">On Product Hunt</span>
//           </div>
//         </div>
//       </div>

//       {/* 5. Hero Dashboard Image - CHANGED mt-6 to mt-12 AND md:mt-8 to md:mt-20 */}
//       <div className="mt-10 md:mt-6 relative w-full flex justify-center pb-6">
//         <div className="relative mx-auto 
//              /* Mobile: 340px width */
//              w-full max-w-[340px] h-[220px] 
//              /* iPad & Desktop: Max-width 1113px (md: 768px+) */
//              md:max-w-[1113px] md:h-auto md:aspect-[235/153]
//              shadow-hero-glow rounded-[20px]"
//         >
//           <Image 
//             src="/Hero-image 1.png" 
//             alt="Dashboard Preview" 
//             fill
//             sizes="(max-width: 768px) 340px, 1113px"
//             className="object-contain rounded-[20px]"
//             priority
//           />
//         </div>
//       </div>

//     </section>
//   );
// };

// export default Hero;


import Image from "next/image";
import siteData from "@/data/siteData.json"; // JSON-ஐ அழைக்கிறோம்

const Hero = () => {
  // JSON-இல் இருந்து hero தரவுகளை மட்டும் பிரிக்கிறோம்
  const { hero } = siteData;

  return (
    <section 
      style={{
        background: "linear-gradient(180deg, #FFFFFF 34.08%, #EEF7FF 56.94%, #BCE3FF 89.79%)",
      }}
      className="w-full flex flex-col items-center pt-16 md:pt-24 px-6 text-center overflow-x-hidden relative min-h-[850px] md:min-h-[1000px]"
    >
      {/* 1. Main Title - JSON-இல் இருந்து */}
      <h1 className="font-urbanist font-bold text-center self-stretch mx-auto text-black
                   text-[36px] leading-[40px] tracking-[0.36px]
                   md:text-[60px] md:leading-[60px] md:tracking-[0.6px] md:max-w-[844px]">
        {hero.titlePrefix} <span className="text-primary-500">{hero.titleHighlight}</span>
      </h1>

      {/* 2. Sub-text - JSON-இல் இருந்து */}
      <p className="mt-3 md:mt-6 font-urbanist font-normal text-center mx-auto text-[#545C66]
                   text-[16px] leading-[24px] tracking-[0.16px] self-stretch
                   w-full max-w-[327px] 
                   md:text-[20px] md:leading-[28px] md:tracking-[0.2px] md:max-w-[750px]">
        {hero.description}
      </p>

      {/* 3. CTA Button - JSON-இல் இருந்து */}
      <button className="mt-3 flex flex-col items-center justify-center bg-primary-500 rounded-[300px] shadow-btn-shadow border-none cursor-pointer hover:opacity-90 transition-all
                       w-[202px] py-[10px] px-[20px] gap-[10px]
                       md:w-[200px] md:flex-row md:px-[4px]">
        
        <span className="text-white font-urbanist font-normal text-center
                         text-[12px] leading-[16px] tracking-[0.12px]
                         md:text-[16px] md:leading-[24px] md:tracking-[0.16px]">
          {hero.ctaLabel}
        </span>
      </button>

      {/* 4. Trust Badges - Loop மூலம் JSON-இல் இருந்து */}
      <div className="mt-6 md:mt-5 flex flex-wrap justify-center gap-[20px] md:gap-[100px] lg:gap-[100px]">
        {hero.trustBadges.map((badge, index) => (
          <div key={index} className="flex items-center gap-4">
            <div className="w-16 h-16 p-3 bg-white border border-black/10 rounded-[16px] flex items-center justify-center shadow-sm">
              <Image src={badge.icon} alt={badge.platform} width={40} height={40} />
            </div>
            <div className="flex flex-col items-start text-left">
              <div className="flex items-center gap-1">
                <span className="font-bold text-black font-urbanist text-[16px]">{badge.rating}</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Image key={i} src={hero.starIcon} alt="star" width={20} height={20} />
                  ))}
                </div>
              </div>
              <span className="text-gray-text font-urbanist font-normal text-[15.8px]">On {badge.platform}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 5. Hero Dashboard Image - JSON-இல் இருந்து Image path */}
      <div className="mt-10 md:mt-6 relative w-full flex justify-center pb-6">
        <div className="relative mx-auto 
             w-full max-w-[340px] h-[220px] 
             md:max-w-[1113px] md:h-auto md:aspect-[235/153]
             shadow-hero-glow rounded-[20px]"
        >
          <Image 
            src={hero.dashboardImage} 
            alt="Dashboard Preview" 
            fill
            sizes="(max-width: 768px) 340px, 1113px"
            className="object-contain rounded-[20px]"
            priority
          />
        </div>
      </div>

    </section>
  );
};

export default Hero;