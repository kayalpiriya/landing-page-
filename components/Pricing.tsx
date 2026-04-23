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
//     <section className="w-full bg-white flex flex-col items-center self-stretch font-urbanist pt-[53px] pb-[103.5px] px-4 lg:px-[296px] gap-10">
      
//       {/* 1. Header Section */}
//       <div className="flex flex-col items-center text-center self-stretch">
//        <h2 className="
//   text-[#20262E] font-bold tracking-[0.3px] text-center self-stretch
//   /* Mobile (iPhone) Layout & Typography */
//   text-[24px] leading-[56px] h-[56px] flex flex-row items-center justify-center
//   /* Desktop Layout & Typography */
//   lg:text-[30px] lg:leading-[36px] lg:h-auto lg:block
// ">
//   Flexible&nbsp;<span className="text-[#4078BF]">Pricing</span>&nbsp;for Every Need!
// </h2>
        
//         <p className="
//           text-[#545C66] font-normal flex flex-col justify-center align-self-stretch
//           /* iPhone */ text-[16px] leading-[30px] h-[71px] mt-2
//           /* Desktop */ lg:text-[16px] lg:leading-[25px] lg:h-[30px] lg:mt-5
//         ">
//           Choose the perfect plan for your needs—no hidden fees, just powerful AI at your fingertips!
//         </p>
//       </div>

//       {/* 2. Annual Discount Toggle Section */}
//       <div className="flex items-center gap-3">
//         <span className="
//           text-[#545C66] font-bold leading-[23.52px] flex flex-col justify-center
//           /* iPhone */ w-[187px] h-[24px] text-[16.8px] mt-2
//           /* Desktop */ lg:w-auto lg:h-auto lg:mt-0
//         ">
//           41% Annual Discount
//         </span>
//         <div className="w-[49px] h-[24.5px] relative cursor-pointer">
//            <Image src="/Background.svg" alt="toggle" fill />
//         </div>
//       </div>

//       {/* 3. Pricing Cards Grid */}
//       <div className="flex flex-wrap justify-center gap-6 lg:gap-4 w-full max-w-[1150px] mx-auto">
        
//         {/* Card 1: Starter */}
//         <div className="
//           rounded-[16px] bg-gradient-to-b from-[#F3F4F6] to-[#E5E7EB] p-6 lg:p-8 flex flex-col items-start border border-gray-200
//           /* iPhone */ w-[356px] h-[494px]
//           /* Desktop */ lg:w-full lg:max-w-[352px] lg:h-[550px]
//         ">
//           <span className="text-black text-[16px] font-bold mb-6 border-b-2 border-black inline-block pb-0.5">
//            Starter
//           </span>
//           <h3 className="text-black text-[36px] font-bold leading-[40px] mb-4">Free</h3>
//           <p className="text-[#374151] text-[16px] font-semibold leading-[24px] tracking-[0.16px] mb-4">
//             Perfect for individuals getting started.
//           </p>
//           <div className="flex flex-col gap-2 mb-6 flex-grow">
//             {featuresStarter.map((feature, i) => (
//               <div key={i} className="flex items-center gap-2">
//                 <Image src="/SVG (4).svg" alt="check" width={14} height={14} />
//                 <span className="text-[#374151] text-[13px] font-normal">{feature}</span>
//               </div>
//             ))}
//           </div>
//           <button className="w-full h-[40px] rounded-[100px] bg-[#4078BF] text-white text-[16px] font-bold leading-[20px] shadow-md">
//             Try 7-Days Free Trial
//           </button>
//         </div>
// {/* Card 2: Business (Recommended - Dark Gradient) */}
// <div className="
//   rounded-[16px] p-6 lg:p-8 flex flex-col items-start relative border border-gray-700 backdrop-blur-[2px] self-stretch
  
//   /* iPhone Style (Shadow Applied by Default) */ 
//   bg-[linear-gradient(45deg,#111827_0%,#374151_100%)] 
//   shadow-[8px_8px_20px_0_rgba(59,130,246,0.80),0_10px_15px_-3px_rgba(0,0,0,0.03),0_4px_6px_-4px_rgba(0,0,0,0.03)]
  
//   /* Desktop Style (Shadow Removed) */
//   lg:shadow-none
  
//   /* Dimensions */
//   h-[494px] lg:h-[550px] lg:max-w-[352px] w-full max-w-[356px] mx-auto
// ">
//   <div className="absolute top-4 right-4 bg-[#4078BF] rounded-full px-3 py-1 flex items-center justify-center">
//     <span className="text-white text-[12px] font-normal leading-[16px]">Recommended Price</span>
//   </div>

//    <span className="text-white text-[16px] font-bold mb-6 border-b-2 border-white inline-block pb-0">
//     Business
//   </span>
//   <div className="flex items-baseline gap-1 mb-0">
//     <span className="text-[#E5E7EB] text-[24px] font-bold leading-[32px]">$</span>
//     <span className="text-[#E5E7EB] text-[36px] font-bold leading-[40px]">25</span>
//     <span className="text-[#6B7280] text-[14px] font-bold leading-[20px]">/month</span>
//   </div>
//                       <div className="w-full border-t border-dotted border-gray-600 my-4 "></div>

//   <p className="text-[#D1D5DB] text-[16px] font-semibold leading-[24px] tracking-[0.16px] mb-4">
//     For professionals and growing teams.
//   </p>
//   <div className="flex flex-col gap-2 mb-6 flex-grow">
//     {featuresBusiness.map((feature, i) => (
//       <div key={i} className="flex items-center gap-2">
//         <Image src="/SVG (4).svg" alt="check" width={14} height={14} />
//         <span className="text-[#9CA3AF] text-[13px] font-normal">{feature}</span>
//       </div>
//     ))}
//   </div>
//   <button className="w-full h-[40px] rounded-[100px] bg-[#4078BF] text-white text-[16px] font-bold leading-[20px] shadow-md">
//     Try 7-Days Free Trial
//   </button>
// </div>
//         {/* Card 3: Business 2 (Enterprise) */}
//         <div className="
//           rounded-[16px] bg-gradient-to-b from-[#F3F4F6] to-[#E5E7EB] p-6 lg:p-8 flex flex-col items-start border border-gray-200
//           /* iPhone */ w-[356px] h-[494px]
//           /* Desktop */ lg:w-full lg:max-w-[352px] lg:h-[550px]
//         ">
//           <span className="text-black text-[16px] font-bold mb-6 border-b-2 border-black inline-block pb-0.5">
//             Business
//           </span>
//           <div className="flex items-baseline gap-1 mb-4">
//             <span className="text-black text-[24px] font-bold leading-[32px]">$</span>
//             <span className="text-black text-[36px] font-bold leading-[40px]">45</span>
//             <span className="text-gray-500 text-[14px] font-bold leading-[20px]">/month</span>
//           </div>

//           <p className="text-[#374151] text-[16px] font-semibold leading-[24px] tracking-[0.16px] mb-4">
//             For businesses ready to scale.
//           </p>
//           <div className="flex flex-col gap-2 mb-6 flex-grow">
//             {featuresBusiness.map((feature, i) => (
//               <div key={i} className="flex items-center gap-2">
//                 <Image src="/SVG (4).svg" alt="check" width={14} height={14} />
//                 <span className="text-[#374151] text-[13px] font-normal">{feature}</span>
//               </div>
//             ))}
//           </div>
//           <button className="w-full h-[40px] rounded-[100px] bg-[#4078BF] text-white text-[16px] font-bold leading-[20px] shadow-md">
//             Try 7-Days Free Trial
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Pricing;



// import Image from "next/image";
// import siteData from "@/data/siteData.json"; // JSON-ஐ அழைக்கிறோம்

// const Pricing = () => {
//   const { pricing } = siteData;

//   return (
//     <section className="w-full bg-white flex flex-col items-center self-stretch font-urbanist pt-[53px] pb-[103.5px] px-4 lg:px-[296px] gap-10">
      
//       {/* 1. Header Section from JSON */}
//       <div className="flex flex-col items-center text-center self-stretch">
//         <h2 className="text-[#20262E] font-bold tracking-[0.3px] text-center self-stretch text-[24px] leading-[56px] h-[56px] flex flex-row items-center justify-center lg:text-[30px] lg:leading-[36px] lg:h-auto lg:block">
//           {pricing.header.titlePrefix}
//           <span className="text-[#4078BF]">{pricing.header.titleHighlight}</span>
//           {pricing.header.titleSuffix}
//         </h2>
//         <p className="text-[#545C66] font-normal flex flex-col justify-center align-self-stretch text-[16px] leading-[30px] h-[71px] mt-2 lg:text-[16px] lg:leading-[25px] lg:h-[30px] lg:mt-5">
//           {pricing.header.subText}
//         </p>
//       </div>

//       {/* 2. Annual Discount Toggle from JSON */}
//       <div className="flex items-center gap-3">
//         <span className="text-[#545C66] font-bold leading-[23.52px] flex flex-col justify-center w-[187px] h-[24px] text-[16.8px] mt-2 lg:w-auto lg:h-auto lg:mt-0">
//           {pricing.header.discountText}
//         </span>
//         <div className="w-[49px] h-[24.5px] relative cursor-pointer">
//            <Image src={pricing.header.toggleIcon} alt="toggle" fill />
//         </div>
//       </div>

//       {/* 3. Pricing Cards Grid - Looping from JSON plans */}
//       <div className="flex flex-wrap justify-center gap-6 lg:gap-4 w-full max-w-[1150px] mx-auto">
//         {pricing.plans.map((plan, index) => (
//           <div key={index} 
//             className={`rounded-[16px] p-6 lg:p-8 flex flex-col items-start border relative self-stretch w-full max-w-[356px] h-[494px] lg:h-[550px] lg:max-w-[352px] mx-auto
//             ${plan.theme === 'dark' 
//               ? 'bg-[linear-gradient(45deg,#111827_0%,#374151_100%)] border-gray-700 shadow-[8px_8px_20px_0_rgba(59,130,246,0.80)] lg:shadow-none' 
//               : 'bg-gradient-to-b from-[#F3F4F6] to-[#E5E7EB] border-gray-200'}`}
//           >
//             {/* Recommended Badge */}
//             {plan.isRecommended && (
//               <div className="absolute top-4 right-4 bg-[#4078BF] rounded-full px-3 py-1 flex items-center justify-center">
//                 <span className="text-white text-[12px] font-normal leading-[16px]">Recommended Price</span>
//               </div>
//             )}

//             {/* Plan Name with Underline */}
//             <span className={`text-[16px] font-bold mb-6 border-b-2 inline-block pb-0.5 
//               ${plan.theme === 'dark' ? 'text-white border-white' : 'text-black border-black'}`}>
//               {plan.name}
//             </span>

//             {/* Pricing Details */}
//             <div className="flex items-baseline gap-1 mb-0">
//               <span className={`text-[24px] font-bold leading-[32px] ${plan.theme === 'dark' ? 'text-[#E5E7EB]' : 'text-black'}`}>
//                 {plan.currency}
//               </span>
//               <span className={`text-[36px] font-bold leading-[40px] ${plan.theme === 'dark' ? 'text-[#E5E7EB]' : 'text-black'}`}>
//                 {plan.price}
//               </span>
//               <span className={`text-[14px] font-bold leading-[20px] ${plan.theme === 'dark' ? 'text-[#6B7280]' : 'text-gray-500'}`}>
//                 {plan.duration}
//               </span>
//             </div>

//             {/* Dotted Line for Dark Theme */}
//             {plan.theme === 'dark' && <div className="w-full border-t border-dotted border-gray-600 "></div>}

//             <p className={`text-[16px] font-semibold leading-[24px] tracking-[0.16px] mb-4 
//               ${plan.theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#374151]'}`}>
//               {plan.description}
//             </p>

//             {/* Features List */}
//             <div className="flex flex-col gap-2 mb-6 flex-grow">
//               {plan.features.map((feature, i) => (
//                 <div key={i} className="flex items-center gap-2">
//                   <Image src={pricing.checkIcon} alt="check" width={14} height={14} />
//                   <span className={`text-[13px] font-normal ${plan.theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#374151]'}`}>
//                     {feature}
//                   </span>
//                 </div>
//               ))}
//             </div>

//             {/* CTA Button */}
//             <button className="w-full h-[40px] rounded-[100px] bg-[#4078BF] text-white text-[16px] font-bold leading-[20px] mb-18 shadow-md">
//               Try 7-Days Free Trial
//             </button>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Pricing;



import Image from "next/image";
import siteData from "@/data/siteData.json"; 

const Pricing = () => {
  const { pricing } = siteData;

  return (
    <section className="w-full bg-white flex flex-col items-center self-stretch font-urbanist pt-[53px] pb-[103.5px] px-4 lg:px-[296px] gap-10">
      
      {/* 1. Header Section from JSON */}
      <div className="flex flex-col items-center text-center self-stretch">
        <h2 className="text-[#20262E] font-bold tracking-[0.3px] text-center self-stretch text-[24px] leading-[56px] h-[56px] flex flex-row items-center justify-center lg:text-[30px] lg:leading-[36px] lg:h-auto lg:block">
          {pricing.header.titlePrefix}
          <span className="text-[#4078BF]">{pricing.header.titleHighlight}</span>
          {pricing.header.titleSuffix}
        </h2>
        <p className="text-[#545C66] font-normal flex flex-col justify-center align-self-stretch text-[16px] leading-[30px] h-[71px] mt-2 lg:text-[16px] lg:leading-[25px] lg:h-[30px] lg:mt-5">
          {pricing.header.subText}
        </p>
      </div>

      {/* 2. Annual Discount Toggle from JSON */}
      <div className="flex items-center gap-3">
        <span className="text-[#545C66] font-bold leading-[23.52px] flex flex-col justify-center w-[187px] h-[24px] text-[16.8px] mt-2 lg:w-auto lg:h-auto lg:mt-0">
          {pricing.header.discountText}
        </span>
        <div className="w-[49px] h-[24.5px] relative cursor-pointer">
           <Image src={pricing.header.toggleIcon} alt="toggle" fill />
        </div>
      </div>

      {/* 3. Pricing Cards Grid - Looping from JSON plans */}
      <div className="flex flex-wrap justify-center gap-6 lg:gap-4 w-full max-w-[1150px] mx-auto">
        {pricing.plans.map((plan, index) => (
          <div key={index} 
            className={`rounded-[16px] p-6 lg:p-8 flex flex-col items-start border relative self-stretch w-full max-w-[356px] h-[444px] lg:h-[480px] lg:max-w-[352px] mx-auto
            ${plan.theme === 'dark' 
              ? 'bg-[linear-gradient(45deg,#111827_0%,#374151_100%)] border-gray-700 shadow-[8px_8px_20px_0_rgba(59,130,246,0.80)] lg:shadow-none' 
              : 'bg-gradient-to-b from-[#F3F4F6] to-[#E5E7EB] border-gray-200'}`}
          >
            {/* Recommended Badge */}
            {plan.isRecommended && (
              <div className="absolute top-4 right-4 bg-[#4078BF] rounded-full px-3 py-1 flex items-center justify-center">
                <span className="text-white text-[12px] font-normal leading-[16px]">Recommended Price</span>
              </div>
            )}

            {/* Plan Name with Underline */}
            <span className={`text-[16px] font-bold mb-6 border-b-2 inline-block pb-0.5 
              ${plan.theme === 'dark' ? 'text-white border-white' : 'text-black border-black'}`}>
              {plan.name}
            </span>

            {/* Pricing Details */}
            <div className="flex items-baseline gap-1 mb-0">
              <span className={`text-[24px] font-bold leading-[32px] ${plan.theme === 'dark' ? 'text-[#E5E7EB]' : 'text-black'}`}>
                {plan.currency}
              </span>
              <span className={`text-[36px] font-bold leading-[40px] ${plan.theme === 'dark' ? 'text-[#E5E7EB]' : 'text-black'}`}>
                {plan.price}
              </span>
              <span className={`text-[14px] font-bold leading-[20px] ${plan.theme === 'dark' ? 'text-[#6B7280]' : 'text-gray-500'}`}>
                {plan.duration}
              </span>
            </div>

            {/* Dotted Line for Dark Theme */}
            {plan.theme === 'dark' && <div className="w-full border-t border-dotted border-gray-600 "></div>}

            <p className={`text-[16px] font-semibold leading-[24px] tracking-[0.16px] mb-4 
              ${plan.theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#374151]'}`}>
              {plan.description}
            </p>

            {/* Features List */}
            <div className="flex flex-col gap-2 mb-6 flex-grow">
              {plan.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Image src={pricing.checkIcon} alt="check" width={14} height={14} />
                  <span className={`text-[13px] font-normal ${plan.theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#374151]'}`}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            {/* <button className="w-full h-[40px] rounded-[100px] bg-[#4078BF] text-white text-[16px] font-bold leading-[20px] mb-18 shadow-md">
              Try 7-Days Free Trial
            </button> */}
            <button className="w-full h-[40px] rounded-[100px] bg-[#4078BF] text-white text-[16px] font-bold leading-[20px] mb-18 shadow-md shrink-0">
  Try 7-Days Free Trial
</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;