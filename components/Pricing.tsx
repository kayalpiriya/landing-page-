// import Image from "next/image";

// const Pricing = () => {
//   const featuresStarter = [
//     "Basic AI chatbot functionality",
//     "50 chatbot interactions",
//     "Limited integrations (Website & Messenger)",
//     "Pre-set chatbot templates",
//     "Basic analytics dashboard",
//     "Standard response speed",
//     "Community support",
//     "1 AI bot instance",
//   ];

//   const featuresBusiness = [
//     "Unlimited chatbot interactions",
//     "Omni-channel support",
//     "AI-powered lead generation & automation",
//     "Team collaboration & multi-agent support",
//     "Priority AI response speed",
//     "API access for custom integrations",
//     "Dedicated account manager",
//     "10 AI bot instances",
//   ];

//   return (
//     <section className="w-full bg-white flex flex-col items-center self-stretch font-urbanist pt-[53px] pb-[103.5px] px-6 lg:px-[296px] gap-10">
      
//       {/* 1. Header Section */}
//       <div className="flex flex-col items-center text-center gap-2 max-w-[711px]">
//         <h2 className="text-[#20262E] text-[22px] lg:text-[30px] font-bold leading-[25px] tracking-[0.3px]">
//           Flexible <span className="text-[#4078BF]">Pricing</span> for Every Need!
//         </h2>
//         <p className="text-[#545C66] text-[16px] font-normal leading-[25px] h-[30px] flex items-center justify-center ">
//           Choose the perfect plan for your needs—no hidden fees, just powerful AI at your fingertips!
//         </p>
//       </div>

//       {/* 2. Annual Discount Toggle Section */}
//       <div className="flex items-center gap-3 ">
//         <span className="text-[#6B7280] text-[16.8px] font-bold leading-[23.52px]">
//           41% Annual Discount
//         </span>
//         {/* Toggle Icon Placeholder - Replace src with your icon path */}
//         <div className="w-[49px] h-[24.5px] relative cursor-pointer">
//            <Image src="\Background.svg" alt="toggle" fill />
//         </div>
//       </div>

//       {/* 3. Pricing Cards Grid */}
//       <div className="flex flex-wrap justify-center gap-6 w-full">
        
//         {/* Card 1: Starter (Light Gradient) */}
//         <div className="w-full max-w-[352px] h-[550px] rounded-[16px] bg-gradient-to-b from-[#F3F4F6] to-[#E5E7EB] p-8 flex flex-col items-start border border-gray-200">
        
//           <span className="text-black text-[16px] font-bold leading-[24px] mb-2">
//            Starter
//           </span>
          
//           <h3 className="text-black text-[36px] font-bold leading-[40px] mb-4">Free</h3>
//           <p className="text-[#374151] text-[16px] font-semibold leading-[24px] tracking-[0.16px] mb-6">
//             Perfect for individuals getting started.
//           </p>
          
//           <div className="flex flex-col gap-3 mb-8 flex-grow">
//             {featuresStarter.map((feature, i) => (
//               <div key={i} className="flex items-center gap-2">
//                 <Image src="\SVG (4).svg" alt="check" width={16} height={16} />
//                 <span className="text-[#374151] text-[14px] font-normal">{feature}</span>
//               </div>
//             ))}
//           </div>

//           <button className="w-full h-[40px] rounded-[100px] bg-[#4078BF] text-white text-[16px] font-bold leading-[20px] shadow-md hover:bg-[#35629c] transition-all">
//             Try 7-Days Free Trial
//           </button>
//         </div>

//         {/* Card 2: Business (Dark Gradient - Recommended) */}
//         <div className="w-full max-w-[352px] h-[550px] rounded-[16px] bg-[linear-gradient(207deg,#374151_-26.7%,#121928_113.45%)] p-8 flex flex-col items-start shadow-xl backdrop-blur-[2px] relative border border-gray-700">
          
//           {/* Recommended Badge */}
//           <div className="absolute top-4 right-4 bg-[#4078BF] rounded-full px-3 py-1 flex items-center justify-center">
//             <span className="text-white text-[12px] font-normal leading-[16px]">Recommended Price</span>
//           </div>

          
//            <span className="text-[#E5E7EB] text-[16px] font-bold leading-[24px] mb-2">
//             Business
//           </span>
          
//           <div className="flex items-baseline gap-1 mb-4">
//             <span className="text-[#E5E7EB] text-[24px] font-bold leading-[32px]">$</span>
//             <span className="text-[#E5E7EB] text-[36px] font-bold leading-[40px]">25</span>
//             <span className="text-[#6B7280] text-[14px] font-bold leading-[20px]">/month</span>
//           </div>

//           <p className="text-[#D1D5DB] text-[16px] font-semibold leading-[24px] tracking-[0.16px] mb-6">
//             For professionals and growing teams.
//           </p>

//           <div className="flex flex-col gap-3 mb-8 flex-grow">
//             {featuresBusiness.map((feature, i) => (
//               <div key={i} className="flex items-center gap-2">
//                 <Image src="\SVG (4).svg" alt="check" width={16} height={16} />
//                 <span className="text-[#9CA3AF] text-[14px] font-normal">{feature}</span>
//               </div>
//             ))}
//           </div>

//           <button className="w-full h-[40px] rounded-[100px] bg-[#4078BF] text-white text-[16px] font-bold leading-[20px] shadow-md hover:bg-[#35629c] transition-all">
//             Try 7-Days Free Trial
//           </button>
//         </div>

//         {/* Card 3: Enterprise (Follows same logic as Card 1) */}
//         <div className="w-full max-w-[352px] h-[550px] rounded-[16px] bg-gradient-to-b from-[#F3F4F6] to-[#E5E7EB] p-8 flex flex-col items-start border border-gray-200">
//           <span className="text-black text-[16px] font-bold leading-[24px] mb-2">
//             Business
//           </span>
//           <div className="flex items-baseline gap-1 mb-4">
//             <span className="text-black text-[24px] font-bold leading-[32px]">$</span>
//             <span className="text-black text-[36px] font-bold leading-[40px]">45</span>
//             <span className="text-gray-500 text-[14px] font-bold leading-[20px]">/month</span>
//           </div>
//           <p className="text-[#374151] text-[16px] font-semibold leading-[24px] tracking-[0.16px] mb-6">
//             For businesses ready to scale.
//           </p>
          
//           <div className="flex flex-col gap-3 mb-8 flex-grow">
//             {featuresBusiness.map((feature, i) => (
//               <div key={i} className="flex items-center gap-2">
//                 <Image src="\SVG (4).svg" alt="check" width={16} height={16} />
//                 <span className="text-[#374151] text-[14px] font-normal">{feature}</span>
//               </div>
//             ))}
//           </div>

//           <button className="w-full h-[40px] rounded-[100px] bg-[#4078BF] text-white text-[16px] font-bold leading-[20px] shadow-md hover:bg-[#35629c] transition-all">
//             Try 7-Days Free Trial
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Pricing;



import Image from "next/image";

const Pricing = () => {
  const featuresStarter = [
    "Basic AI chatbot functionality",
    "50 chatbot interactions",
    "Limited integrations (Website & Messenger)",
    "Pre-set chatbot templates",
    "Basic analytics dashboard",
    "Standard response speed",
    "Community support",
    "1 AI bot instance",
  ];

  const featuresBusiness = [
    "Unlimited chatbot interactions",
    "Omni-channel support",
    "AI-powered lead generation & automation",
    "Team collaboration & multi-agent support",
    "Priority AI response speed",
    "API access for custom integrations",
    "Dedicated account manager",
    "10 AI bot instances",
  ];

  return (
    <section className="w-full bg-white flex flex-col items-center self-stretch font-urbanist pt-[53px] pb-[103.5px] px-4 lg:px-[296px] gap-10">
      
      {/* 1. Header Section */}
      <div className="flex flex-col items-center text-center self-stretch">
       <h2 className="
  text-[#20262E] font-bold tracking-[0.3px] text-center self-stretch
  /* Mobile (iPhone) Layout & Typography */
  text-[24px] leading-[56px] h-[56px] flex flex-row items-center justify-center
  /* Desktop Layout & Typography */
  lg:text-[30px] lg:leading-[36px] lg:h-auto lg:block
">
  Flexible&nbsp;<span className="text-[#4078BF]">Pricing</span>&nbsp;for Every Need!
</h2>
        
        <p className="
          text-[#545C66] font-normal flex flex-col justify-center align-self-stretch
          /* iPhone */ text-[16px] leading-[30px] h-[71px] mt-2
          /* Desktop */ lg:text-[16px] lg:leading-[25px] lg:h-[30px] lg:mt-5
        ">
          Choose the perfect plan for your needs—no hidden fees, just powerful AI at your fingertips!
        </p>
      </div>

      {/* 2. Annual Discount Toggle Section */}
      <div className="flex items-center gap-3">
        <span className="
          text-[#545C66] font-bold leading-[23.52px] flex flex-col justify-center
          /* iPhone */ w-[187px] h-[24px] text-[16.8px] mt-2
          /* Desktop */ lg:w-auto lg:h-auto lg:mt-0
        ">
          41% Annual Discount
        </span>
        <div className="w-[49px] h-[24.5px] relative cursor-pointer">
           <Image src="/Background.svg" alt="toggle" fill />
        </div>
      </div>

      {/* 3. Pricing Cards Grid */}
      <div className="flex flex-wrap justify-center gap-6 lg:gap-4 w-full max-w-[1150px] mx-auto">
        
        {/* Card 1: Starter */}
        <div className="
          rounded-[16px] bg-gradient-to-b from-[#F3F4F6] to-[#E5E7EB] p-6 lg:p-8 flex flex-col items-start border border-gray-200
          /* iPhone */ w-[356px] h-[494px]
          /* Desktop */ lg:w-full lg:max-w-[352px] lg:h-[550px]
        ">
          <span className="text-black text-[16px] font-bold mb-6 border-b-2 border-black inline-block pb-0.5">
           Starter
          </span>
          <h3 className="text-black text-[36px] font-bold leading-[40px] mb-4">Free</h3>
          <p className="text-[#374151] text-[16px] font-semibold leading-[24px] tracking-[0.16px] mb-4">
            Perfect for individuals getting started.
          </p>
          <div className="flex flex-col gap-2 mb-6 flex-grow">
            {featuresStarter.map((feature, i) => (
              <div key={i} className="flex items-center gap-2">
                <Image src="/SVG (4).svg" alt="check" width={14} height={14} />
                <span className="text-[#374151] text-[13px] font-normal">{feature}</span>
              </div>
            ))}
          </div>
          <button className="w-full h-[40px] rounded-[100px] bg-[#4078BF] text-white text-[16px] font-bold leading-[20px] shadow-md">
            Try 7-Days Free Trial
          </button>
        </div>
{/* Card 2: Business (Recommended - Dark Gradient) */}
<div className="
  rounded-[16px] p-6 lg:p-8 flex flex-col items-start relative border border-gray-700 backdrop-blur-[2px] self-stretch
  
  /* iPhone Style (Shadow Applied by Default) */ 
  bg-[linear-gradient(45deg,#111827_0%,#374151_100%)] 
  shadow-[8px_8px_20px_0_rgba(59,130,246,0.80),0_10px_15px_-3px_rgba(0,0,0,0.03),0_4px_6px_-4px_rgba(0,0,0,0.03)]
  
  /* Desktop Style (Shadow Removed) */
  lg:shadow-none
  
  /* Dimensions */
  h-[494px] lg:h-[550px] lg:max-w-[352px] w-full max-w-[356px] mx-auto
">
  <div className="absolute top-4 right-4 bg-[#4078BF] rounded-full px-3 py-1 flex items-center justify-center">
    <span className="text-white text-[12px] font-normal leading-[16px]">Recommended Price</span>
  </div>

   <span className="text-white text-[16px] font-bold mb-6 border-b-2 border-white inline-block pb-0">
    Business
  </span>
  <div className="flex items-baseline gap-1 mb-0">
    <span className="text-[#E5E7EB] text-[24px] font-bold leading-[32px]">$</span>
    <span className="text-[#E5E7EB] text-[36px] font-bold leading-[40px]">25</span>
    <span className="text-[#6B7280] text-[14px] font-bold leading-[20px]">/month</span>
  </div>
                      <div className="w-full border-t border-dotted border-gray-600 my-4 "></div>

  <p className="text-[#D1D5DB] text-[16px] font-semibold leading-[24px] tracking-[0.16px] mb-4">
    For professionals and growing teams.
  </p>
  <div className="flex flex-col gap-2 mb-6 flex-grow">
    {featuresBusiness.map((feature, i) => (
      <div key={i} className="flex items-center gap-2">
        <Image src="/SVG (4).svg" alt="check" width={14} height={14} />
        <span className="text-[#9CA3AF] text-[13px] font-normal">{feature}</span>
      </div>
    ))}
  </div>
  <button className="w-full h-[40px] rounded-[100px] bg-[#4078BF] text-white text-[16px] font-bold leading-[20px] shadow-md">
    Try 7-Days Free Trial
  </button>
</div>
        {/* Card 3: Business 2 (Enterprise) */}
        <div className="
          rounded-[16px] bg-gradient-to-b from-[#F3F4F6] to-[#E5E7EB] p-6 lg:p-8 flex flex-col items-start border border-gray-200
          /* iPhone */ w-[356px] h-[494px]
          /* Desktop */ lg:w-full lg:max-w-[352px] lg:h-[550px]
        ">
          <span className="text-black text-[16px] font-bold mb-6 border-b-2 border-black inline-block pb-0.5">
            Business
          </span>
          <div className="flex items-baseline gap-1 mb-4">
            <span className="text-black text-[24px] font-bold leading-[32px]">$</span>
            <span className="text-black text-[36px] font-bold leading-[40px]">45</span>
            <span className="text-gray-500 text-[14px] font-bold leading-[20px]">/month</span>
          </div>

          <p className="text-[#374151] text-[16px] font-semibold leading-[24px] tracking-[0.16px] mb-4">
            For businesses ready to scale.
          </p>
          <div className="flex flex-col gap-2 mb-6 flex-grow">
            {featuresBusiness.map((feature, i) => (
              <div key={i} className="flex items-center gap-2">
                <Image src="/SVG (4).svg" alt="check" width={14} height={14} />
                <span className="text-[#374151] text-[13px] font-normal">{feature}</span>
              </div>
            ))}
          </div>
          <button className="w-full h-[40px] rounded-[100px] bg-[#4078BF] text-white text-[16px] font-bold leading-[20px] shadow-md">
            Try 7-Days Free Trial
          </button>
        </div>

      </div>
    </section>
  );
};

export default Pricing;