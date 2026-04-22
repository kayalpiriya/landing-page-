// import Image from "next/image";

// const Benefits = () => {
//   const benefitData = [
//     {
//       title: "Business Owners",
//       description: "Automate customer interactions & boost efficiency.",
//       icon: "/SVG (3).svg", // Business icon
//     },
//     {
//       title: "Customer Support Teams",
//       description: "Provide instant, AI-driven responses.",
//       icon: "/Frame (10).svg", // Support icon
//     },
//     {
//       title: "E-commerce Brands",
//       description: "Drive sales with AI-powered shopping assistance.",
//       icon: "/Frame (11).svg", // Cart icon
//     },
//     {
//       title: "Healthcare Providers",
//       description: "AI for appointment scheduling & patient inquiries.",
//       icon: "/Frame (12).svg", // Health icon
//     },
//     {
//       title: "Educators & Coaches",
//       description: "AI tutors & virtual assistants for students.",
//       icon: "/Frame (13).svg", // Education icon
//     },
//     {
//       title: "Intelligent code advisor",
//       description: "Provides code optimization suggestions based on project context.",
//       icon: "/Frame (14).svg", // Code icon
//     },
//   ];

//   return (
//     <section className="w-full bg-white flex flex-col items-center self-stretch font-urbanist overflow-x-hidden
//              /* iPhone Padding: 35px top */
//              pt-[35px] px-[48px] pb-20
//              /* Desktop Padding: 53px 430px 51px 431px */
//              lg:pt-[53px] lg:pb-[51px] lg:px-[430px]">
      
//       {/* Title Section */}
//       <div className="flex flex-col justify-center text-center mb-1 md:mb- self-stretch
//                       /* Desktop Title Layout */
//                       lg:w-[702px] lg:h-[68px] mx-auto">
//         <h2 className="font-bold text-[#120A0B]
//                        /* iPhone Title: 24px, Line 67.2px, Tracking -1.5px */
//                        text-[24px] leading-[67.2px] tracking-[-1.5px]
//                        /* iPad/Desktop Title: 30px, Line 36px, Tracking 0.3px */
//                        md:text-[30px] md:leading-[36px] md:tracking-[0.3px]">
//           Who Can <span className="text-primary-500">Benefit?</span>
//         </h2>
//       </div>

//       {/* Grid Section */}
//       <div className="  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-[20px] md:gap-y-[60px]  w-full max-w-[1200px] justify-items-center">
//         {benefitData.map((benefit, index) => (
//           <div key={index} className="flex flex-col items-center text-center max-w-[228px]">
            
//             {/* Icon BG Layout: 48x48, padding 12, bg #EBEEFF */}
//             <div className="w-[48px] h-[48px] bg-[#EBEEFF] rounded-[10px] p-[12px] flex items-center justify-center mb-4">
//               <Image 
//                 src={benefit.icon} 
//                 alt={benefit.title} 
//                 width={24} 
//                 height={24} 
//                 className="object-contain"
//               />
//             </div>

//             {/* Business Owners Title: 18px, Bold, Line 28px */}
//             <h3 className="text-[#000] text-[18px] font-bold leading-[28px] mb-2 self-stretch">
//               {benefit.title}
//             </h3>

//             {/* Automate customer... Description: 16px, Normal, Line 24px, Color #545C66 */}
//             <p className="text-[#545C66] text-[16px] font-normal leading-[24px] w-[228px] text-center ">
//               {benefit.description}
//             </p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Benefits;



import Image from "next/image";

const Benefits = () => {
  const benefitData = [
    {
      title: "Business Owners",
      description: "Automate customer interactions & boost efficiency.",
      icon: "/SVG (3).svg", 
    },
    {
      title: "Customer Support Teams",
      description: "Provide instant, AI-driven responses.",
      icon: "/Frame (10).svg", 
    },
    {
      title: "E-commerce Brands",
      description: "Drive sales with AI-powered shopping assistance.",
      icon: "/Frame (11).svg", 
    },
    {
      title: "Healthcare Providers",
      description: "AI for appointment scheduling & patient inquiries.",
      icon: "/Frame (12).svg", 
    },
    {
      title: "Educators & Coaches",
      description: "AI tutors & virtual assistants for students.",
      icon: "/Frame (13).svg", 
    },
    
      {
      title: "Intelligent code advisor",
      description: "Provides code optimization suggestions based on project context.",
      icon: "/Frame (14).svg", 
    },
  ];

  return (
    /* md:px-10 (iPad Portrait), lg:px-20 (iPad Landscape), xl:px-[430px] (Large Desktop) */
    // <section className="w-full bg-white flex flex-col items-center self-stretch font-urbanist overflow-x-hidden mx-auto
    //          pt-[35px] pb-20 px-6
    //          md:pt-[50px] md:px-10 
    //          lg:px-20 
    //          xl:pt-[53px] xl:pb-[51px] xl:px-[430px]">
      
    <section className="w-full bg-white flex flex-col items-center self-stretch font-urbanist overflow-x-hidden mx-auto pt-4 pb-20 px-6 md:pt-10 md:px-10 lg:px-20 xl:pt-[53px] xl:pb-[51px] xl:px-[430px]">
      {/* Title Section - Reduced gap between title and cards */}
      <div className="flex flex-col justify-center text-center mb-1 md:mb-12 self-stretch mx-auto lg:w-[702px]">
        <h2 className="font-bold text-[#120A0B]
                       /* iPhone Title */
                       text-[24px] leading-[67.2px] tracking-[-1.5px]
                       /* iPad & Desktop Title (md: 768px+) */
                       md:text-[30px] md:leading-[36px] md:tracking-[0.3px]">
          Who Can <span className="text-primary-500">Benefit?</span>
        </h2>
      </div>

      {/* Grid Section - md:grid-cols-2 (iPad Portrait) | lg:grid-cols-3 (iPad Landscape & Desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-[20px] md:gap-y-[60px] md:gap-x-[50px] w-full max-w-[1200px] justify-items-center">
        {benefitData.map((benefit, index) => (
          <div key={index} className="flex flex-col items-center text-center max-w-[228px] flex-shrink-0">
            
            {/* Icon Box */}
            <div className="w-[48px] h-[48px] bg-[#EBEEFF] rounded-[10px] p-[12px] flex items-center justify-center ">
              <Image 
                src={benefit.icon} 
                alt={benefit.title} 
                width={24} 
                height={24} 
                className="object-contain"
              />
            </div>

            {/* Card Title */}
            <h3 className="text-[#000] text-[18px] font-bold leading-[28px] mb-2 self-stretch">
              {benefit.title}
            </h3>

            {/* Description - Tracking fix to keep last item in 2 lines */}
            <p className="text-[#545C66] text-[16px] font-normal leading-[24px] w-[228px] text-center tracking-[-0.2px] md:tracking-normal">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benefits;