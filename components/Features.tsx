// import Image from "next/image";

// const Features = () => {
//   const tabs = [
//     { name: "AI chat", icon: "/Frame (5).svg", active: true },
//     { name: "AI writer", icon: "/Frame (6).svg", active: false },
//     { name: "AI summary", icon: "/Group.svg", active: false },
//     { name: "AI search", icon: "/Frame (7).svg", active: false },
//     { name: "AI translator", icon: "/Frame (8).svg", active: false },
//     { name: "AI art creator", icon: "/Frame (9).svg", active: false },
//   ];

//   return (
//     /* bg-white kuduthurukkaala gradient mudiya features section white-ah theriyum */
//     <section className="w-full bg-white flex flex-col items-center pt-[43px]  px-6 lg:px-[264px] gap-[25px] self-stretch font-urbanist overflow-x-hidden">
      
//       {/* 1. Main Title */}
//       <div className="max-w-[839px] w-full text-center">
//         <h2 className="text-[24px] lg:text-[30px] font-bold leading-[36px] tracking-[0.3px] text-black">
//           Your All-in-One <span className="text-primary-500">AI-Powered Assistant</span> for Instant Support, Productivity & Automation!
//         </h2>
//       </div>

//       {/* 2. Feature Tabs */}
//       <div className="flex flex-wrap justify-center gap-[20px] lg:gap-[40px] lg:mt-6 ">
//         {tabs.map((tab) => (
//           <div key={tab.name} className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition">
//             <Image 
//               src={tab.icon} 
//               alt={tab.name} 
//               width={25} 
//               height={25} 
//               className="object-contain"
//             />
//             <span className={`text-[16px] lg:text-[18px] font-bold leading-[28px] ${tab.active ? 'text-primary-500' : 'text-gray-text'}`}>
//               {tab.name}
//             </span>
//           </div>
//         ))}
//       </div>

//       {/* 3. Description Text */}
//       <p className="text-gray-text text-[16px] lg:text-[19.688px] font-normal leading-[28px] text-center self-stretch mt-5">
//         Chat with all of the best models in one place.
//       </p>

//       {/* 4. Display Frame (The Blue Box) */}
//       {/* <div className=" lg:mt-12 mx-auto flex items-center justify-center rounded-[25px] bg-primary-100 overflow-hidden
//              w-[300px]  px-[45px] py-[31px] gap-[10px]
//              lg:w-full lg:max-w-[1113.562px] lg:h-[725px] lg:p-0 lg:aspect-[235/153]">

//          <div className="relative w-full h-full lg:w-[273.205px] lg:h-[655px] aspect-[78/187]">
//             <Image 
//               src="/AI writer 1.png" 
//               alt="AI Writer Interface" 
//               fill
//               sizes="(max-width: 768px) 250px,273px"
//               className="object-contain"
//               priority
//             />
//          </div>
//       </div> */}

//       {/* 4. Display Frame (The Blue Box) */}
//       <div className=" mx-auto flex items-center justify-center rounded-[25px] bg-[#D9E4F2] self-stretch
//              /* Mobile Fix: w-full kudutha thaan cut aagaathu. Side padding-ah mobile-la koraikkanum */
//              w-full max-w-[360px] h-[668px] px-[20px] py-[31px] gap-[10px]
//              /* Desktop Layout: height 724px */
//              lg:w-full lg:max-w-[1113.562px] lg:h-[724px] lg:px-0 lg:pt-[35px] lg:pb-[34px">
         
//          {/* Inner Dashboard/Writer Image Layout */}
//          <div className="relative flex-shrink-0
//               /* iPhone Image: width 250px, height 599px, aspect 48/115 */
//               w-[250px] h-[599px] aspect-[48/115]
//               /* Desktop Image: width 273.205px, height 655px, aspect 78/187 */
//               lg:w-[273.205px] lg:h-[655px] lg:aspect-[78/187]">
//             <Image 
//               src="/AI writer 1.png" 
//               alt="AI Writer Interface" 
//               fill
//               sizes="(max-width: 768px) 250px, 273px"
//               className="object-cover" /* Figma 'cover' style */
//               priority
//             />
//          </div>
//       </div>

//     </section>
//   );
// };

// export default Features;



// import Image from "next/image";

// const Features = () => {
//   const tabs = [
//     { name: "AI chat", icon: "/Frame (5).svg", active: true },
//     { name: "AI writer", icon: "/Frame (6).svg", active: false },
//     { name: "AI summary", icon: "/Group.svg", active: false },
//     { name: "AI search", icon: "/Frame (7).svg", active: false },
//     { name: "AI translator", icon: "/Frame (8).svg", active: false },
//     { name: "AI art creator", icon: "/Frame (9).svg", active: false },
//   ];

//   return (
//     /* md:px-10 added for iPad so desktop padding doesn't squash the content */
//     <section className="w-full bg-white flex flex-col items-center pt-[43px] px-6 md:px-10 lg:px-[264px] gap-[25px] self-stretch font-urbanist overflow-x-hidden">
      
//       {/* 1. Main Title - Switches to Desktop size at md (iPad) */}
//       <div className="max-w-[839px] w-full text-center">
//         <h2 className="text-[24px] md:text-[30px] font-bold leading-[30px] tracking-[0.3px] text-black">
//           Your All-in-One <span className="text-primary-500">AI-Powered Assistant</span> for Instant Support, Productivity & Automation!
//         </h2>
//       </div>

//       {/* 2. Feature Tabs - Switched lg: to md: for iPad layout */}
//       <div className="flex flex-wrap justify-center gap-[18px] md:gap-[30px] md:mt-3">
//         {tabs.map((tab) => (
//           <div key={tab.name} className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition">
//             <Image 
//               src={tab.icon} 
//               alt={tab.name} 
//               width={25} 
//               height={25} 
//               className="object-contain"
//             />
//             <span className={`text-[16px] md:text-[18px] font-bold leading-[28px] ${tab.active ? 'text-primary-500' : 'text-gray-text'}`}>
//               {tab.name}
//             </span>
//           </div>
//         ))}
//       </div>

//       {/* 3. Description Text - Switches to Desktop typography at md (iPad) */}
//       <p className="text-gray-text text-[16px] md:text-[19.688px] font-normal leading-[28px] text-center self-stretch mt-3">
//         Chat with all of the best models in one place.
//       </p>

//       {/* 4. Display Frame (The Blue Box) - Switches to Desktop layout at md (iPad) */}
//       <div className="mx-auto flex items-center justify-center rounded-[25px] bg-[#D9E4F2] self-stretch
//              /* Mobile Layout */
//              w-full max-w-[360px] h-[668px] px-[20px] py-[31px] gap-[10px]
//              /* iPad & Desktop Layout (md: 768px+) */
//              md:w-full md:max-w-[1113.562px] md:h-[724px] md:px-0 md:pt-[35px] md:pb-[34px]">
         
//          {/* Inner Dashboard/Writer Image Layout */}
//          <div className="relative flex-shrink-0
//               /* iPhone Image */
//               w-[250px] h-[599px] aspect-[48/115]
//               /* iPad & Desktop Image (md: 768px+) */
//               md:w-[273.205px] md:h-[655px] md:aspect-[78/187]">
//             <Image 
//               src="/AI writer 1.png" 
//               alt="AI Writer Interface" 
//               fill
//               sizes="(max-width: 768px) 250px, 273px"
//               className="object-cover" 
//               priority
//             />
//          </div>
//       </div>

//     </section>
//   );
// };

// export default Features;



import Image from "next/image";

const Features = () => {
  const tabs = [
    { name: "AI chat", icon: "/Frame (5).svg", active: true },
    { name: "AI writer", icon: "/Frame (6).svg", active: false },
    { name: "AI summary", icon: "/Group.svg", active: false },
    { name: "AI search", icon: "/Frame (7).svg", active: false },
    { name: "AI translator", icon: "/Frame (8).svg", active: false },
    { name: "AI art creator", icon: "/Frame (9).svg", active: false },
  ];

  return (
    /* iPad Landscape-la padding-ah koraikka lg:px-20 kuduthurukkaen. 
       Figma-vin periya padding (264px) ippo XL screens-ku mattum work aagum. */
    // <section className="w-full bg-white flex flex-col items-center pt-[43px] pb-10 md:pb-20 px-6 md:px-10 lg:px-[264px] gap-[25px] self-stretch font-urbanist overflow-x-hidden">
      <section className="w-full bg-white flex flex-col items-center pt-[43px] pb-4 md:pb-10 px-6 md:px-10 xl:px-20 xl:px-[264px] gap-[25px] self-stretch font-urbanist overflow-x-hidden">
      {/* 1. Main Title - Alignment Fix */}
      <div className="max-w-[839px] w-full text-center mx-auto">
        <h2 className="text-[24px] md:text-[30px] font-bold leading-[30px] tracking-[0.3px] text-black">
          Your All-in-One <span className="text-primary-500">AI-Powered Assistant</span> for Instant Support, Productivity & Automation!
        </h2>
      </div>

      {/* 2. Feature Tabs - iPad Landscape-la badges break aagaama irukka gap adjust panniyachu */}
      <div className="flex flex-wrap justify-center gap-[18px] md:gap-[30px] lg:gap-[40px] md:mt-[50px]">
        {tabs.map((tab) => (
          <div key={tab.name} className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition flex-shrink-0">
            <Image 
              src={tab.icon} 
              alt={tab.name} 
              width={25} 
              height={25} 
              className="object-contain"
            />
            <span className={`text-[16px] md:text-[18px] font-bold leading-[28px] ${tab.active ? 'text-primary-500' : 'text-gray-text'}`}>
              {tab.name}
            </span>
          </div>
        ))}
      </div>

      {/* 3. Description Text */}
      <p className="text-gray-text text-[16px] md:text-[19.688px] font-normal leading-[28px] text-center self-stretch mt-[55px] md:mt-[10px]">
        Chat with all of the best models in one place.
      </p>

      {/* 4. Display Frame (The Blue Box) - Rotation/Landscape Alignment Fix */}
      <div className="mx-auto flex items-center justify-center rounded-[25px] bg-[#D9E4F2] self-stretch
       w-full max-w-[360px] h-[668px] px-[20px] py-[31px] gap-[10px]
       md:w-full md:max-w-[1113.562px] md:h-auto md:aspect-[235/153] md:px-0 md:pt-[35px] md:pb-[34px]
       lg:h-auto xl:h-[724px">
         
         <div className="relative flex-shrink-0
              /* iPhone Image */
              w-[250px] h-[599px] aspect-[48/115]
              /* iPad & Desktop Image */
              md:w-[273.205px] md:h-[655px] md:aspect-[78/187]">
            <Image 
              src="/AI writer 1.png" 
              alt="AI Writer Interface" 
              fill
              sizes="(max-width: 768px) 250px, 273px"
              className="object-cover" 
              priority
            />
         </div>
      </div>

    </section>
  );
};

export default Features;