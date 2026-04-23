// import Image from "next/image";

// const HowItWorks = () => {
//   return (
//     <section className="w-full bg-white flex flex-col items-center pt-10 md:pt-[119.5px] pb-10 md:pb-[118.5px] px-6 md:px-10 lg:px-[120px] self-stretch font-urbanist overflow-x-hidden">
//       {/* // <section className="w-full bg-white flex flex-col items-center pt-4 md:pt-10 pb-4 md:pb-10 px-6 md:px-10 lg:px-[120px] self-stretch font-urbanist overflow-x-hidden"> */}
//       {/* Title Section */}
//       <div className="max-w-[763px] w-full text-center mb-6">
//         <h2 className="text-[22px] md:text-[30px] font-bold leading-[33px] tracking-[0.3px] text-black ">
//           Launch Your <span className="text-primary-500">AI Assistant</span> in Just <br /> 3 Simple Steps
//         </h2>
//       </div>
// {/* Grid for Step 1 & 2 */}
// <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-[1216px] justify-items-center">
  
//   {[
//     { 
//       step: "Step 1", 
//       title: "Sign Up & Set Up", 
//       text: "Create your account and personalize your AI assistant in just a few clicks.", 
//       img: "/SignUp 1.png" 
//     },
//     { 
//       step: "Step 2", 
//       title: "Train & Customize", 
//       text: "Train your AI with FAQs, workflows, and custom responses, tweaking its tone effortlessly.", 
//       img: "/SignUp 1 (1).png" 
//     }
//   ].map((item, index) => (
//     <div key={index} 
//       className={`flex flex-col border border-black/[0.03] rounded-[24px] overflow-hidden
//                  pt-10 px-6 md:px-10 
//                  /* iPhone height increased from 520 to 560, added pb-10 */
//                  w-full max-w-[360px] h-[560px] pb-10 lg:h-[700px]
//                  ${index === 1 ? 'bg-[#F3F4F6]' : 'bg-[#F9FAFB]'} 
//                  lg:max-w-[587px]`}>
      
//       {/* Text Content Area */}
//       <div className="flex flex-col items-start">
//         <div className="bg-[#4078BF] w-fit px-[17px] py-[4px] rounded-[16px] mb-6 flex items-center justify-center">
//           <span className="text-white text-[14px] font-bold font-urbanist">{item.step}</span>
//         </div>
//         <h3 className="text-black text-[22px] md:text-[24px] font-bold tracking-[-0.5px] mb-5 leading-tight font-urbanist">
//           {item.title}
//         </h3>
//         <p className="text-[#545C66] text-[15px] md:text-[16px] leading-[26px] mb-2 font-urbanist max-w-[450px]">
//           {item.text}
//         </p>
//       </div>
      
//       {/* Image Container */}
//       <div className="relative flex items-start justify-start w-full mt-4">
        
//          <div className={`relative w-full h-[280px] md:h-[380px] lg:w-[480px] lg:h-[450px]
//                          ${index === 0 ? 'rotate-[2.173deg] -ml-4' : 'rotate-0 ml-0'}`}>
//             <Image 
//               src={item.img} 
//               alt={item.step} 
//               fill 
//               className="object-contain object-left drop-shadow-[8px_8px_30px_rgba(0,0,0,0.05)]" 
//             />
//          </div>
//       </div>
//     </div>
//   ))}
// </div>

//       {/* Step 3 Box */}
//       <div className="mt-6 w-full max-w-[360px] md:max-w-[1200px] self-stretch mx-auto border border-black/[0.03] rounded-[24px]
//                       bg-[#F9FAFB] p-[36px_17px] flex flex-col
//                       /* iPad (md): height koraithuullaen (400px) */
//                       md:bg-[#545C66]/[0.04] md:p-10 md:flex-row md:items-center md:justify-between md:h-[400px]
//                       /* Desktop (lg): Original height (460px) */
//                       lg:h-[460px] overflow-hidden">
        
//         <div className="flex-1 flex flex-col items-start md:items-start text-left md:text-left">
//           <div className="bg-primary-500 px-[17px] py-[2px] rounded-[16px] mb-6 flex items-center justify-center">
//             <span className="text-white text-[14px] md:text-[16px] font-urbanist">Step 3</span>
//           </div>
//           <h3 className="text-black text-[18px] md:text-[20px] font-bold mb-2 leading-[50.4px] font-urbanist">Deploy & Automate</h3>
//           <p className="text-gray-text text-[16px] leading-[30px] mb-8 max-w-[465px] font-urbanist">
//             Add ChatBuddy AI to your site, social media, or apps—it instantly answers queries, schedules tasks, and works 24/7!
//           </p>
//           <button className="flex flex-col bg-primary-500 text-white rounded-[300px] py-[12px] px-[20px] gap-[10px] shadow-[0_4px_4px_0_#4285F4] transition hover:opacity-90 cursor-pointer font-urbanist font-bold text-[16px]
//                      w-[200px]  md:w-[202px] items-start justify-start md:w-[202px] md:items-start">
//              Try 7-Days Free Trial
//           </button>
//         </div>
        
//         {/* Step 3 Image Scaling for iPad */}
//         <div className="flex justify-center items-center mt-10 md:mt-0 md:flex-1">
//           <div className="relative w-[283px] h-[184px] md:w-[400px] md:h-[260px] lg:w-[525px] lg:h-[342px]">
//              <Image 
//                src="/Hero-image 1 (1).png" 
//                alt="Step 3" 
//                fill 
//                className="object-contain drop-shadow-[8px_8px_20px_rgba(97,138,167,0.15)]" 
//              />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HowItWorks;




import Image from "next/image";
import siteData from "@/data/siteData.json"; // JSON-ஐ அழைக்கிறோம்

const HowItWorks = () => {
  // JSON-இல் இருந்து howItWorks தரவுகளை மட்டும் பிரிக்கிறோம்
  const { howItWorks } = siteData;

  return (
    <section className="w-full bg-white flex flex-col items-center pt-10 md:pt-[119.5px] pb-10 md:pb-[118.5px] px-6 md:px-10 lg:px-[120px] self-stretch font-urbanist overflow-x-hidden">
      
      {/* Title Section from JSON */}
      <div className="max-w-[763px] w-full text-center mb-6">
        <h2 className="text-[22px] md:text-[30px] font-bold leading-[33px] tracking-[0.3px] text-black ">
          {howItWorks.titlePrefix} 
          <span className="text-primary-500">{howItWorks.titleHighlight}</span>
          {howItWorks.titleSuffix}
        </h2>
      </div>

      {/* Grid for Step 1 & 2 - Data from JSON */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-[1216px] justify-items-center">
        {howItWorks.stepsGrid.map((item, index) => (
          <div key={index} 
            className={`flex flex-col border border-black/[0.03] rounded-[24px] overflow-hidden
                       pt-10 px-6 md:px-10 w-full max-w-[360px] h-[560px] pb-10 lg:h-[700px]
                       ${item.bgColor} lg:max-w-[587px]`}>
            
            {/* Text Content Area */}
            <div className="flex flex-col items-start">
              <div className="bg-[#4078BF] w-fit px-[17px] py-[4px] rounded-[16px] mb-6 flex items-center justify-center">
                <span className="text-white text-[14px] font-bold font-urbanist">{item.step}</span>
              </div>
              <h3 className="text-black text-[22px] md:text-[24px] font-bold tracking-[-0.5px] mb-5 leading-tight font-urbanist">
                {item.title}
              </h3>
              <p className="text-[#545C66] text-[15px] md:text-[16px] leading-[26px] mb-2 font-urbanist max-w-[450px]">
                {item.text}
              </p>
            </div>
            
            {/* Image Container */}
            <div className="relative flex items-start justify-start w-full mt-4">
               {/* Rotation logic: index 0 rotate, index 1 straight */}
               <div className={`relative w-full h-[280px] md:h-[380px] lg:w-[480px] lg:h-[450px]
                               ${index === 0 ? 'rotate-[2.173deg] -ml-4' : 'rotate-0 ml-0'}`}>
                  <Image 
                    src={item.img} 
                    alt={item.step} 
                    fill 
                    className="object-contain object-left drop-shadow-[8px_8px_30px_rgba(0,0,0,0.05)]" 
                  />
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* Step 3 Box - From JSON step3 object */}
      <div className="mt-6 w-full max-w-[360px] md:max-w-[1200px] self-stretch mx-auto border border-black/[0.03] rounded-[24px]
                      bg-[#F9FAFB] p-[36px_17px] flex flex-col
                      md:bg-[#545C66]/[0.04] md:p-10 md:flex-row md:items-center md:justify-between md:h-[400px]
                      lg:h-[460px] overflow-hidden">
        
        <div className="flex-1 flex flex-col items-start text-left">
          <div className="bg-primary-500 px-[17px] py-[2px] rounded-[16px] mb-6 flex items-center justify-center">
            <span className="text-white text-[14px] md:text-[16px] font-urbanist">{howItWorks.step3.step}</span>
          </div>
          <h3 className="text-black text-[18px] md:text-[20px] font-bold mb-2 leading-[50.4px] font-urbanist">
            {howItWorks.step3.title}
          </h3>
          <p className="text-gray-text text-[16px] leading-[30px] mb-8 max-w-[465px] font-urbanist">
            {howItWorks.step3.text}
          </p>
          <button className="flex flex-col bg-primary-500 text-white rounded-[300px] py-[12px] px-[20px] gap-[10px] shadow-[0_4px_4px_0_#4285F4] transition hover:opacity-90 cursor-pointer font-urbanist font-bold text-[16px]
                     w-[200px] md:w-[202px] items-start justify-start">
             {howItWorks.step3.cta}
          </button>
        </div>
        
        <div className="flex justify-center items-center mt-10 md:mt-0 md:flex-1">
          <div className="relative w-[283px] h-[184px] md:w-[400px] md:h-[260px] lg:w-[525px] lg:h-[342px]">
             <Image 
               src={howItWorks.step3.img} 
               alt="Step 3" 
               fill 
               className="object-contain drop-shadow-[8px_8px_20px_rgba(97,138,167,0.15)]" 
             />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;