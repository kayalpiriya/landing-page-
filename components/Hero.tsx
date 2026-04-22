// import Image from "next/image";

// const Hero = () => {
//   return (
//     <section className="flex flex-col items-center pt-16 lg:pt-20 px-6 text-center w-full max-w-[1900px]">
      
//       {/* 1. Main Title - primary-500 variable use aaguthu */}
//       <h1 className="font-urbanist font-bold text-[36px] lg:text-[60px] leading-[50px] lg:leading-[68px] tracking-[0.6px] text-black max-w-[844px]">
//         Transform Your Conversations with Smart <span className="text-primary-500">AI Chatbots!</span>
//       </h1>

//       {/* 2. Sub-text - text-gray-text (CSS-la irukkura variable) */}
//       <p className="mt-6 font-urbanist font-normal text-[16px] lg:text-[20px] leading-[28px] tracking-[0.2px] text-gray-text max-w-[750px] self-stretch mx-auto">
//         Discover the power of ChatBuddy AI - your ultimate personal AI companion designed to enhance communication and supercharge your productivity.
//       </p>

//       {/* 3. CTA Button - bg-primary-500 and shadow-btn-shadow */}
//       <button className="mt-3 w-[200px] py-[10px] px-[4px] bg-primary-500 rounded-[300px] shadow-btn-shadow flex items-center justify-center gap-[10px] border-none cursor-pointer hover:opacity-90 transition-all">
//         <span className="text-white font-urbanist font-normal text-[12px] leading-[16px] tracking-[0.16px]">
//           Try 7-Days Free Trial
//         </span>
//       </button>

//       {/* 4. Trust Badges */}
//       <div className="mt-6 flex flex-wrap justify-center gap-[20px] lg:gap-[100px]">
        
//         {/* Chrome Store Badge */}
//         <div className="flex items-center gap-4">
//           <div className="w-16 h-16 p-3 bg-white border border-black/10 rounded-[16px] flex items-center justify-center shadow-sm">
//             {/* Forward slash mathiyachu */}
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
//             <span className="text-gray-text font-urbanist font-normal text-[15.8px] leading-[24px]">On Chrome Store</span>
//           </div>
//         </div>

//         {/* Product Badge */}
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
//             <span className="text-gray-text font-urbanist font-normal text-[15.8px] leading-[24px]">On Chrome Store</span>
//           </div>
//         </div>

//       </div>

//       {/* 5. Hero Dashboard Image - shadow-hero-shadow (Blue shadow) */}
//       <div className=" lg:mt-16 relative w-full mx-auto rounded-[20px] 
//              max-w-[377.843px] h-[246px] aspect-[192/125] 
//              lg:max-w-[1113.562px] lg:h-[725px] lg:aspect-[235/153] "
//    >
//         <Image 
//           src="/Hero-image 1.png" 
//           alt="Dashboard Preview" 
//           fill
//           sizes="(max-width: 768px) 100vw, 1113px"
//           className="object-contain rounded-[20px]"
//           priority
//         />
//       </div>

//     </section>
//   );
// };

// export default Hero;


// import Image from "next/image";

// const Hero = () => {
//   return (
//     /* 1. Added bg-hero-gradient here */
//     <section className="bg-hero-gradient flex flex-col items-center pt-16 lg:pt-20 px-6 text-center w-full max-w-[1900px] overflow-hidden">
      
//       {/* 1. Main Title */}
//       {/* <h1 className="font-urbanist font-bold text-[36px] lg:text-[60px] leading-[50px] lg:leading-[68px] tracking-[0.6px] text-black max-w-[844px]">
//         Transform Your Conversations with Smart <span className="text-primary-500">AI Chatbots!</span>
//       </h1> */}
//             {/* 1. Main Title - iPhone & Desktop specific styles applied */}
//       <h1 className="font-urbanist font-bold text-center self-stretch mx-auto text-black
//                    /* iPhone Typography Styles */
//                    text-[36px] leading-[40px] tracking-[0.36px]
//                    /* Desktop Typography Styles (lg prefix) */
//                    lg:text-[60px] lg:leading-[68px] lg:tracking-[0.6px] lg:max-w-[844px]">
//         Transform Your Conversations with Smart <span className="text-primary-500">AI Chatbots!</span>
//       </h1>

//       {/* 2. Sub-text */}
//            {/* 2. Sub-text - 3 lines on iPhone fix */}
//       <p className="mt-3 font-urbanist font-normal text-center mx-auto text-[#545C66]
//                    /* iPhone Typography & 3-line constraint */
//                    text-[16px] leading-[24px] tracking-[0.16px] self-stretch
//                    w-full max-w-[327px] 
//                    /* Desktop: max-width resets to 750px for wider look */
//                    lg:text-[20px] lg:leading-[28px] lg:tracking-[0.2px] lg:max-w-[750px]">
//         Discover the power of ChatBuddy AI - your ultimate personal AI companion designed to enhance communication and supercharge your productivity.
//       </p>

//       {/* 3. CTA Button */}
//       {/* <button className="mt-6 w-[200px] py-[12px] px-[4px] bg-primary-500 rounded-[300px] shadow-btn-shadow flex items-center justify-center gap-[10px] border-none cursor-pointer hover:opacity-90 transition-all">
//         <span className="text-white font-urbanist font-semibold text-[14px] leading-[16px] tracking-[0.16px]">
//           Try 7-Days Free Trial
//         </span>
//       </button> */}
//             {/* 3. CTA Button - Final Figma Updated Code */}
//       <button className="mt-4 flex flex-col items-center justify-center bg-primary-500 rounded-[300px] shadow-btn-shadow border-none cursor-pointer hover:opacity-90 transition-all
//                        /* iPhone: Width 202px, Padding 10px 20px, Gap 10px */
//                        w-[202px] py-[10px] px-[20px] gap-[10px]
//                        /* Desktop: Width 200px, Padding 10px 4px, Flex-row */
//                        lg:w-[200px] lg:flex-row lg:px-[4px]">
        
//         <span className="text-white font-urbanist font-normal text-center
//                          /* iPhone Text: 12px, Line 16px, Tracking 0.12px */
//                          text-[12px] leading-[16px] tracking-[0.12px]
//                          /* Desktop Text: 16px, Line 24px, Tracking 0.16px */
//                          lg:text-[16px] lg:leading-[24px] lg:tracking-[0.16px]">
//           Try 7-Days Free Trial
//         </span>
//       </button>

//       {/* 4. Trust Badges */}
//       <div className="mt-8 flex flex-wrap justify-center gap-[20px] lg:gap-[100px]">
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

//       {/* 5. Hero Dashboard Image - Shadow mattum apply pannirukkaen, border-ah remove pannittaen */}
//       <div className="mt-6 lg:mt-10 relative w-full flex justify-center  pb-20">
//         <div className="relative mx-auto 
//              w-[340px] h-[220px] 
//              lg:w-[1113px] lg:h-[725px] 
//              shadow-hero-glow rounded-[20px]"
//         >
//           <Image 
//             src="/Hero-image 1.png" 
//             alt="Dashboard Preview" 
//             fill
//             sizes="(max-width: 768px) 100vw, 1113px"
//             className="object-contain rounded-[20px]"
//             priority
//           />
//         </div>
//       </div>

//     </section>
//   );
// };

// export default Hero;


// import Image from "next/image";

// const Hero = () => {
//   return (
//     /* Changed lg: to md: to include iPad in the desktop-style gradient/padding */
//     // <section className="bg-hero-gradient flex flex-col items-center pt-16 md:pt-20 px-6 text-center w-full max-w-[1900px] overflow-hidden mx-auto">
//       <section 
//   style={{
//     background: "linear-gradient(180deg, #FFFFFF 34.08%, #EEF7FF 56.94%, #BCE3FF 89.79%)",
//   }}
//   className="w-full flex flex-col items-center pt-16 md:pt-24 px-6 text-center overflow-x-hidden relative min-h-[850px] md:min-h-[1000px]"
// >
//       {/* 1. Main Title - Switches to Desktop size at md (iPad) */}
//       <h1 className="font-urbanist font-bold text-center self-stretch mx-auto text-black
//                    /* iPhone Typography */
//                    text-[36px] leading-[40px] tracking-[0.36px]
//                    /* iPad & Desktop Typography (md: 768px+) */
//                    md:text-[60px] md:leading-[60px] md:tracking-[0.6px] md:max-w-[844px]">
//         Transform Your Conversations with Smart <span className="text-primary-500">AI Chatbots!</span>
//       </h1>

//       {/* 2. Sub-text - Switches to Desktop size at md (iPad) */}
//       <p className="mt-3 md:mt-6 font-urbanist font-normal text-center mx-auto text-[#545C66]
//                    /* iPhone Styles */
//                    text-[16px] leading-[24px] tracking-[0.16px] self-stretch
//                    w-full max-w-[327px] 
//                    /* iPad & Desktop Styles (md: 768px+) */
//                    md:text-[20px] md:leading-[28px] md:tracking-[0.2px] md:max-w-[750px]">
//         Discover the power of ChatBuddy AI - your ultimate personal AI companion designed to enhance communication and supercharge your productivity.
//       </p>

//       {/* 3. CTA Button - Switches to Desktop layout at md (iPad) */}
//       <button className="mt-6  flex flex-col items-center justify-center bg-primary-500 rounded-[300px] shadow-btn-shadow border-none cursor-pointer hover:opacity-90 transition-all
//                        /* iPhone: Width 202px */
//                        w-[202px] py-[10px] px-[20px] gap-[10px]
//                        /* iPad & Desktop: Width 200px, Flex-row (md: 768px+) */
//                        md:w-[200px] md:flex-row md:px-[4px]">
        
//         <span className="text-white font-urbanist font-normal text-center
//                          /* iPhone Text: 12px */
//                          text-[12px] leading-[16px] tracking-[0.12px]
//                          /* iPad & Desktop Text: 16px (md: 768px+) */
//                          md:text-[16px] md:leading-[24px] md:tracking-[0.16px]">
//           Try 7-Days Free Trial
//         </span>
//       </button>

//       {/* 4. Trust Badges - Adjusted gap for iPad (md) and Desktop (lg) */}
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

//       {/* 5. Hero Dashboard Image - Large preview logic starts from iPad (md) */}
//       <div className="mt-6 md:mt-8 relative w-full flex justify-center pb-20">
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

const Hero = () => {
  return (
    <section 
      style={{
        background: "linear-gradient(180deg, #FFFFFF 34.08%, #EEF7FF 56.94%, #BCE3FF 89.79%)",
      }}
      className="w-full flex flex-col items-center pt-16 md:pt-24 px-6 text-center overflow-x-hidden relative min-h-[850px] md:min-h-[1000px]"
    >
      {/* 1. Main Title */}
      <h1 className="font-urbanist font-bold text-center self-stretch mx-auto text-black
                   text-[36px] leading-[40px] tracking-[0.36px]
                   md:text-[60px] md:leading-[60px] md:tracking-[0.6px] md:max-w-[844px]">
        Transform Your Conversations with Smart <span className="text-primary-500">AI Chatbots!</span>
      </h1>

      {/* 2. Sub-text */}
      <p className="mt-3 md:mt-6 font-urbanist font-normal text-center mx-auto text-[#545C66]
                   text-[16px] leading-[24px] tracking-[0.16px] self-stretch
                   w-full max-w-[327px] 
                   md:text-[20px] md:leading-[28px] md:tracking-[0.2px] md:max-w-[750px]">
        Discover the power of ChatBuddy AI - your ultimate personal AI companion designed to enhance communication and supercharge your productivity.
      </p>

      {/* 3. CTA Button */}
      <button className="mt-3 flex flex-col items-center justify-center bg-primary-500 rounded-[300px] shadow-btn-shadow border-none cursor-pointer hover:opacity-90 transition-all
                       w-[202px] py-[10px] px-[20px] gap-[10px]
                       md:w-[200px] md:flex-row md:px-[4px]">
        
        <span className="text-white font-urbanist font-normal text-center
                         text-[12px] leading-[16px] tracking-[0.12px]
                         md:text-[16px] md:leading-[24px] md:tracking-[0.16px]">
          Try 7-Days Free Trial
        </span>
      </button>

      {/* 4. Trust Badges */}
      <div className="mt-6 md:mt-5 flex flex-wrap justify-center gap-[20px] md:gap-[100px] lg:gap-[100px]">
        {/* Chrome Store Badge */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 p-3 bg-white border border-black/10 rounded-[16px] flex items-center justify-center shadow-sm">
            <Image src="/SVG.svg" alt="Chrome" width={40} height={40} />
          </div>
          <div className="flex flex-col items-start text-left">
            <div className="flex items-center gap-1">
              <span className="font-bold text-black font-urbanist text-[16px]">4.9 / 5.0</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Image key={i} src="/SVG (2).svg" alt="star" width={20} height={20} />
                ))}
              </div>
            </div>
            <span className="text-gray-text font-urbanist font-normal text-[15.8px]">On Chrome Store</span>
          </div>
        </div>

        {/* Product Hunt Badge */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 p-3 bg-white border border-black/10 rounded-[16px] flex items-center justify-center shadow-sm">
            <Image src="/SVG (1).svg" alt="Icon" width={40} height={40} />
          </div>
          <div className="flex flex-col items-start text-left">
            <div className="flex items-center gap-1">
              <span className="font-bold text-black font-urbanist text-[16px]">4.9 / 5.0</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Image key={i} src="/SVG (2).svg" alt="star" width={20} height={20} />
                ))}
              </div>
            </div>
            <span className="text-gray-text font-urbanist font-normal text-[15.8px]">On Product Hunt</span>
          </div>
        </div>
      </div>

      {/* 5. Hero Dashboard Image - CHANGED mt-6 to mt-12 AND md:mt-8 to md:mt-20 */}
      <div className="mt-10 md:mt-6 relative w-full flex justify-center pb-6">
        <div className="relative mx-auto 
             /* Mobile: 340px width */
             w-full max-w-[340px] h-[220px] 
             /* iPad & Desktop: Max-width 1113px (md: 768px+) */
             md:max-w-[1113px] md:h-auto md:aspect-[235/153]
             shadow-hero-glow rounded-[20px]"
        >
          <Image 
            src="/Hero-image 1.png" 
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