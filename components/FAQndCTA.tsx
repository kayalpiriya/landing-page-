// "use client";

// import Image from "next/image";

// const FAQAndCTA = () => {
//   return (
//     <section className="w-full flex flex-col items-center bg-white font-urbanist px-4 lg:px-[100px] py-16 lg:py-20 gap-16 lg:gap-24 overflow-hidden">
      
//       {/* --- FAQ SECTION --- (Desktop stays same, Mobile stays same) */}
//       <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 w-full max-w-[1216px]">
//         <div className="flex flex-col justify-center items-start text-left lg:self-center lg:h-[300px]"> 
//           <div className="flex flex-col justify-center h-[71px] lg:h-[124px]">
//             <h2 className="text-[#120A0B] font-bold text-[30px] leading-[30px] tracking-[-1.5px] lg:leading-[36px] lg:tracking-[0.3px]">
//               Frequently <span className="text-[#4078BF]">asked <br/> questions</span>
//             </h2>
//           </div>
//           <div className="flex flex-col justify-center self-stretch mt-4 h-[119px] lg:w-[547px] lg:h-[53px]">
//             <p className="text-[#20262E] lg:text-[#545C66] text-[16px] font-normal leading-[30px] lg:leading-[36px]">
//               For any unanswered questions, reach out to our support team via 
//               contact us page or email. We'll respond with-in a day to assist you.
//             </p>
//           </div>
//         </div>

//         <div className="flex flex-col gap-[15px] w-full items-center lg:items-start">
//           <div className="flex flex-col items-start gap-[10px] bg-[#4078BF] rounded-[10px] border border-white self-stretch p-[24px_13px] lg:p-[20px_17px] lg:min-h-[196px]">
//             <div className="flex justify-between items-center w-full self-stretch">
//               <span className="text-white font-bold leading-[30.6px] w-[268px] h-[45px] text-[16px] lg:w-auto lg:h-[22px] lg:text-[18px]">
//                 What is ChatBuddy AI, and how does it work?
//               </span>
//               <Image src="/SVG (5).svg" alt="minus" width={20} height={20} className="cursor-pointer" />
//             </div>
//             <div className="flex flex-col justify-center self-stretch mt-2 h-[199px] lg:w-[583px] lg:h-[109px]">
//               <p className="text-white font-normal text-[16px] leading-[25px] lg:leading-[30.6px]">
//                 ChatBuddy AI is an all-in-one AI-powered assistant designed to automate conversations, provide instant responses, and enhance productivity. It integrates with various platforms like websites, social media, and messaging apps to streamline customer support and task management.
//               </p>
//             </div>
//           </div>

//           {[
//             "Can I try ChatBuddy AI for free?",
//             "What platforms does ChatBuddy AI support?",
//             "Can I customize the AI assistant to match my brand?",
//             "How secure is my data with ChatBuddy AI?"
//           ].map((question, index) => (
//             <div key={index} className="flex justify-between items-center border border-[rgba(18,10,11,0.20)] rounded-[10px] self-stretch bg-white h-[68px] lg:h-auto p-[0_14px] lg:p-[23px_29px_21px_25px]">
//               <div className="flex flex-col justify-center w-full lg:w-[448px] h-[22px]">
//                 <span className="text-[#120A0B] font-bold text-[16px] lg:text-[18px] leading-[30.6px]">
//                   {question}
//                 </span>
//               </div>
//               <div className="w-[24px] h-[24px] relative flex-shrink-0">
//                 <Image src="/SVG (6).svg" alt="plus" fill className="cursor-pointer" />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* --- BIG CTA SECTION --- */}
//       <div className="relative bg-[#4078BF] rounded-[25px] overflow-hidden flex flex-col items-center justify-center text-center px-6
//                     /* iPhone CTA size */
//                     w-full max-w-[360px] h-[425px]
//                     /* Desktop CTA size */
//                     lg:w-full lg:max-w-[1216px] lg:h-[425px]">
        
//         {/* BG Image Left - Desktop Only */}
//         <div className="hidden lg:block absolute left-0 top-0 pointer-events-none w-[492.137px] h-[416.05px]">
//            <Image src="/Background Image (1).png" alt="bg-left" fill className="object-cover opacity-80" />
//         </div>

//         {/* BG Image Right - iPhone Positioned at BOTTOM RIGHT */}
//         <div className="absolute pointer-events-none 
//                         /* iPhone Position & Size */
//                         right-0 bottom-0 w-[172.634px] h-[171.788px] rotate-[-40.257deg]
//                         /* Desktop Position & Size */
//                         lg:top-0 lg:w-[492.399px] lg:h-[415.779px] lg:rotate-[-9.878deg]">
//            <Image 
//              src= "/Background Image.png"
//              alt="bg-right" 
//              fill 
//              className="object-cover opacity-80"
//              /* Applying your specific background positioning for iPhone */
//              style={{ objectPosition: '-0.001px -15.703px' }}
//            />
//         </div>

//         {/* CTA Content */}
//         <div className="relative z-10 flex flex-col items-center w-full">
//           <div className="flex flex-col justify-center w-[247px] h-[69px] lg:w-[494px] lg:h-[102px]">
//             <h2 className="text-white font-bold text-[24px] leading-[30px] tracking-[-1px] lg:text-[30px] lg:leading-[36px] lg:tracking-[0.3px]">
//               Get Started with ChatBuddy AI Today!
//             </h2>
//           </div>
          
//           <div className="flex flex-col justify-center self-stretch mt-2 mb-8 h-[74px] lg:h-[53px]">
//             <p className="text-white text-[16px] font-normal leading-[25px] lg:leading-[30.6px]">
//               Unlock seamless automation, instant support, and smarter conversations—all in one AI-powered assistant.
//             </p>
//           </div>
          
//           {/* Change: iPhone Button Layout (flex-col, items-start, self-stretch) */}
//           <button className="flex bg-white rounded-[300px] shadow-[0_4px_4px_0_#4285F4] hover:bg-gray-100 transition-all
//                            /* iPhone Layout */
//                            flex-col items-start self-stretch p-[12px_20px] gap-[10px]
//                            /* Desktop Layout */
//                            lg:flex-row lg:items-center lg:justify-center lg:w-[217px] lg:self-center">
            
//             <span className="w-full text-[#4078BF] font-urbanist font-bold
//                            /* iPhone Text Style */
//                            text-[16px] text-center leading-normal
//                            /* Desktop Text Style */
//                            lg:text-[18px]">
//               Try 7-Days Free Trial
//             </span>
//           </button>
//         </div>

//       </div>

//     </section>
//   );
// };

// export default FAQAndCTA;



// "use client";

// import Image from "next/image";
// import siteData from "@/data/siteData.json"; // JSON-ஐ அழைக்கிறோம்

// const FAQAndCTA = () => {
//   const { faq, ctaSection } = siteData;

//   return (
//     <section className="w-full flex flex-col items-center bg-white font-urbanist px-4 lg:px-[100px] py-16 lg:py-20 gap-16 lg:gap-24 overflow-hidden">
      
//       {/* --- FAQ SECTION --- */}
//       <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 w-full max-w-[1216px]">
//         <div className="flex flex-col justify-center items-start text-left lg:self-center lg:h-[300px]"> 
//           <div className="flex flex-col justify-center h-[71px] lg:h-[124px]">
//             <h2 className="text-[#120A0B] font-bold text-[30px] leading-[30px] tracking-[-1.5px] lg:leading-[36px] lg:tracking-[0.3px]">
//               {faq.titlePrefix} <span className="text-[#4078BF]">{faq.titleHighlight}</span>
//             </h2>
//           </div>
//           <div className="flex flex-col justify-center self-stretch mt-4 h-[119px] lg:w-[547px] lg:h-[53px]">
//             <p className="text-[#20262E] lg:text-[#545C66] text-[16px] font-normal leading-[30px] lg:leading-[36px]">
//               {faq.description}
//             </p>
//           </div>
//         </div>

//         <div className="flex flex-col gap-[15px] w-full items-center lg:items-start">
//           {faq.questions.map((item, index) => (
//             item.isActive ? (
//               /* Active Blue Box from JSON */
//               <div key={index} className="flex flex-col items-start gap-[10px] bg-[#4078BF] rounded-[10px] border border-white self-stretch p-[24px_13px] lg:p-[20px_17px] lg:min-h-[196px]">
//                 <div className="flex justify-between items-center w-full self-stretch">
//                   <span className="text-white font-bold leading-[30.6px] w-[268px] h-[45px] text-[16px] lg:w-auto lg:h-[22px] lg:text-[18px]">
//                     {item.question}
//                   </span>
//                   <Image src={faq.minusIcon} alt="minus" width={20} height={20} className="cursor-pointer" />
//                 </div>
//                 <div className="flex flex-col justify-center self-stretch mt-2 h-[199px] lg:w-[583px] lg:h-[109px]">
//                   <p className="text-white font-normal text-[16px] leading-[25px] lg:leading-[30.6px]">
//                     {item.answer}
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               /* Inactive White Boxes from JSON */
//               <div key={index} className="flex justify-between items-center border border-[rgba(18,10,11,0.20)] rounded-[10px] self-stretch bg-white h-[68px] lg:h-auto p-[0_14px] lg:p-[23px_29px_21px_25px]">
//                 <div className="flex flex-col justify-center w-full lg:w-[448px] h-[22px]">
//                   <span className="text-[#120A0B] font-bold text-[16px] lg:text-[18px] leading-[30.6px]">
//                     {item.question}
//                   </span>
//                 </div>
//                 <div className="w-[24px] h-[24px] relative flex-shrink-0">
//                   <Image src={faq.plusIcon} alt="plus" fill className="cursor-pointer" />
//                 </div>
//               </div>
//             )
//           ))}
//         </div>
//       </div>

//       {/* --- BIG CTA SECTION --- */}
//       <div className="relative bg-[#4078BF] rounded-[25px] overflow-hidden flex flex-col items-center justify-center text-center px-6 w-full max-w-[360px] h-[425px] lg:w-full lg:max-w-[1216px] lg:h-[425px]">
        
//         {/* BG Images from JSON */}
//         <div className="hidden lg:block absolute left-0 top-0 pointer-events-none w-[492.137px] h-[416.05px]">
//            <Image src={ctaSection.bgLeft} alt="bg-left" fill className="object-cover opacity-80" />
//         </div>

//         <div className="absolute pointer-events-none right-0 bottom-0 w-[172.634px] h-[171.788px] rotate-[-40.257deg] lg:top-0 lg:w-[492.399px] lg:h-[415.779px] lg:rotate-[-9.878deg]">
//            <Image 
//              src={ctaSection.bgRight}
//              alt="bg-right" 
//              fill 
//              className="object-cover opacity-80"
//              style={{ objectPosition: '-0.001px -15.703px' }}
//            />
//         </div>

//         {/* CTA Content from JSON */}
//         <div className="relative z-10 flex flex-col items-center w-full">
//           <div className="flex flex-col justify-center w-[247px] h-[69px] lg:w-[494px] lg:h-[102px]">
//             <h2 className="text-white font-bold text-[24px] leading-[30px] tracking-[-1px] lg:text-[30px] lg:leading-[36px] lg:tracking-[0.3px]">
//               {ctaSection.title}
//             </h2>
//           </div>
          
         
//           {/* CTA Description */}
// <div className="flex flex-col justify-center self-stretch mt-2 mb-8 h-[74px] lg:h-[53px]">
//   <p className="text-white text-[16px] font-normal leading-[25px] lg:leading-[30.6px] 
//                 /* டெஸ்க்டாப்பில் மட்டும் 2 வரிகளாக வர max-width கொடுத்துள்ளேன் */
//                 lg:max-w-[620px] lg:mx-auto">
//     {ctaSection.description}
//   </p>
// </div>
          
//           <button className="flex bg-white rounded-[300px] shadow-[0_4px_4px_0_#4285F4] hover:bg-gray-100 transition-all flex-col items-start self-stretch p-[12px_20px] gap-[10px] lg:flex-row lg:items-center lg:justify-center lg:w-[217px] lg:self-center">
//             <span className="w-full text-[#4078BF] font-urbanist font-bold text-[16px] text-center leading-normal lg:text-[18px]">
//               {ctaSection.buttonLabel}
//             </span>
//           </button>
//         </div>
//       </div>

//     </section>
//   );
// };

// export default FAQAndCTA;



// "use client";

// import Image from "next/image";
// import siteData from "@/data/siteData.json"; // JSON-ஐ அழைக்கிறோம்

// const FAQAndCTA = () => {
//   const { faq, ctaSection } = siteData;

//   return (
//     <section className="w-full flex flex-col items-center bg-white font-urbanist px-4 lg:px-[100px] py-16 lg:py-20 gap-16 lg:gap-24 overflow-hidden">
      
//       {/* --- FAQ SECTION --- */}
//       <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 w-full max-w-[1216px]">
//         <div className="flex flex-col justify-center items-start text-left lg:self-center lg:h-[300px]"> 
//           <div className="flex flex-col justify-center h-[71px] lg:h-[124px]">
//             <h2 className="text-[#120A0B] font-bold text-[30px] leading-[30px] tracking-[-1.5px] lg:leading-[36px] lg:tracking-[0.3px]">
//               {faq.titlePrefix} <span className="text-[#4078BF]">{faq.titleHighlight}</span>
//             </h2>
//           </div>
//           <div className="flex flex-col justify-center self-stretch mt-4 h-[119px] lg:w-[547px] lg:h-[53px]">
//             <p className="text-[#20262E] lg:text-[#545C66] text-[16px] font-normal leading-[30px] lg:leading-[36px]">
//               {faq.description}
//             </p>
//           </div>
//         </div>

//         <div className="flex flex-col gap-[15px] w-full items-center lg:items-start">
//           {faq.questions.map((item, index) => (
//             item.isActive ? (
//               <div key={index} className="flex flex-col items-start gap-[10px] bg-[#4078BF] rounded-[10px] border border-white self-stretch p-[24px_13px] lg:p-[20px_17px] lg:min-h-[196px]">
//                 <div className="flex justify-between items-center w-full self-stretch">
//                   <span className="text-white font-bold leading-[30.6px] w-[268px] h-[45px] text-[16px] lg:w-auto lg:h-[22px] lg:text-[18px]">
//                     {item.question}
//                   </span>
//                   <Image src={faq.minusIcon} alt="minus" width={20} height={20} className="cursor-pointer" />
//                 </div>
//                 <div className="flex flex-col justify-center self-stretch mt-2 h-[199px] lg:w-[583px] lg:h-[109px]">
//                   <p className="text-white font-normal text-[16px] leading-[25px] lg:leading-[30.6px]">
//                     {item.answer}
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <div key={index} className="flex justify-between items-center border border-[rgba(18,10,11,0.20)] rounded-[10px] self-stretch bg-white h-[68px] lg:h-auto p-[0_14px] lg:p-[23px_29px_21px_25px]">
//                 <div className="flex flex-col justify-center w-full lg:w-[448px] h-[22px]">
//                   <span className="text-[#120A0B] font-bold text-[16px] lg:text-[18px] leading-[30.6px]">
//                     {item.question}
//                   </span>
//                 </div>
//                 <div className="w-[24px] h-[24px] relative flex-shrink-0">
//                   <Image src={faq.plusIcon} alt="plus" fill className="cursor-pointer" />
//                 </div>
//               </div>
//             )
//           ))}
//         </div>
//       </div>

//       {/* --- BIG CTA SECTION --- */}
//       <div className="relative bg-[#4078BF] rounded-[25px] overflow-hidden flex flex-col items-center justify-center text-center px-6 w-full max-w-[360px] h-[425px] lg:w-full lg:max-w-[1216px] lg:h-[425px]">
        
//         {/* BG Image Left - Positioned at BOTTOM LEFT to match screenshot */}
//         <div className="hidden lg:block absolute left-0 bottom-0 pointer-events-none w-[492.137px] h-[416.05px]">
//            <Image 
//              src={ctaSection.bgLeft} 
//              alt="bg-left" 
//              fill 
//              className="object-cover opacity-80" 
//              style={{ objectPosition: '-0.001px -29.988px' }}
//            />
//         </div>

//         {/* BG Image Right - Positioned at BOTTOM RIGHT */}
//         <div className="absolute pointer-events-none right-0 bottom-0 w-[172.634px] h-[171.788px] rotate-[-40.257deg] lg:w-[492.399px] lg:h-[415.779px] lg:rotate-[-9.878deg]">
//            <Image 
//              src={ctaSection.bgRight}
//              alt="bg-right" 
//              fill 
//              className="object-cover opacity-80"
//              style={{ objectPosition: '-0.001px -29.929px' }}
//            />
//         </div>

//         {/* CTA Content */}
//         <div className="relative z-10 flex flex-col items-center w-full">
//           <div className="flex flex-col justify-center w-[247px] h-[69px] lg:w-[494px] lg:h-[102px]">
//             <h2 className="text-white font-bold text-[24px] leading-[30px] tracking-[-1px] lg:text-[30px] lg:leading-[36px] lg:tracking-[0.3px]">
//               {ctaSection.title}
//             </h2>
//           </div>
          
//           <div className="flex flex-col justify-center self-stretch mt-2 mb-8 h-[74px] lg:h-[53px]">
//             <p className="text-white text-[16px] font-normal leading-[25px] lg:leading-[30.6px] lg:max-w-[620px] lg:mx-auto">
//               {ctaSection.description}
//             </p>
//           </div>
          
//           <button className="flex bg-white rounded-[300px] shadow-[0_4px_4px_0_#4285F4] hover:bg-gray-100 transition-all flex-col items-start self-stretch p-[12px_20px] gap-[10px] lg:flex-row lg:items-center lg:justify-center lg:w-[217px] lg:self-center">
//             <span className="w-full text-[#4078BF] font-urbanist font-bold text-[16px] text-center leading-normal lg:text-[18px]">
//               {ctaSection.buttonLabel}
//             </span>
//           </button>
//         </div>
//       </div>

//     </section>
//   );
// };

// export default FAQAndCTA;





"use client";

import Image from "next/image";
import { useState } from "react";
import siteData from "@/data/siteData.json"; // JSON-ஐ அழைக்கிறோம்

const FAQAndCTA = () => {
  // JSON-இல் இருந்து தரவுகளைப் பிரிக்கிறோம்
  const { faq, ctaSection } = siteData;
  
  // எந்த கேள்வி திறந்திருக்க வேண்டும் என்பதை நிர்வகிக்க useState
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full flex flex-col items-center bg-white font-urbanist px-4 lg:px-[100px] py-16 lg:py-20 gap-16 lg:gap-24 overflow-hidden">
      
      {/* --- FAQ SECTION --- */}
      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 w-full max-w-[1216px]">
        {/* Left Side: Title and Subtext (Data from JSON) */}
        <div className="flex flex-col justify-center items-start text-left lg:self-center lg:h-[300px]"> 
          <div className="flex flex-col justify-center h-[71px] lg:h-[124px]">
            <h2 className="text-[#120A0B] font-bold text-[30px] leading-[30px] tracking-[-1.5px] lg:leading-[36px] lg:tracking-[0.3px]">
              {faq.titlePrefix} <span className="text-[#4078BF]">{faq.titleHighlight}</span>
            </h2>
          </div>
          <div className="flex flex-col justify-center self-stretch mt-4 h-[119px] lg:w-[547px] lg:h-[53px]">
            <p className="text-[#20262E] lg:text-[#545C66] text-[16px] font-normal leading-[30px] lg:leading-[36px]">
              {faq.description}
            </p>
          </div>
        </div>

        {/* Right Side: Accordion Boxes (Looping through JSON questions) */}
        <div className="flex flex-col gap-[15px] w-full items-center lg:items-start">
          {faq.questions.map((item, index) => {
            const isActive = openIndex === index;
            return (
              <div 
                key={index}
                onClick={() => setOpenIndex(index)}
                className={`cursor-pointer transition-all duration-300 rounded-[10px] self-stretch flex flex-col justify-center
                  ${isActive 
                    ? "bg-[#4078BF] p-[24px_13px] lg:p-[20px_17px] border border-white min-h-[196px]" 
                    : "bg-white border border-[rgba(18,10,11,0.20)] h-[68px] lg:h-auto p-[0_14px] lg:p-[23px_29px_21px_25px]"
                  }`}
              >
                {/* Question Row */}
                <div className="flex justify-between items-center w-full self-stretch">
                  <span className={`font-bold leading-[30.6px] 
                    ${isActive 
                      ? "text-white w-[268px] h-[45px] text-[16px] lg:w-auto lg:h-[22px] lg:text-[18px]" 
                      : "text-[#120A0B] text-[16px] lg:text-[18px]"
                    }`}>
                    {item.question}
                  </span>
                  
                  <div className="w-[24px] h-[24px] relative flex-shrink-0">
                    <Image 
                      src={isActive ? faq.minusIcon : faq.plusIcon} 
                      alt="icon" 
                      fill 
                    />
                  </div>
                </div>

                {/* Answer (Visible only if isActive is true) */}
                {isActive && (
                  <div className="flex flex-col justify-center self-stretch mt-2 h-[199px] lg:w-[583px] lg:h-[109px]">
                    <p className="text-white font-normal text-[16px] leading-[25px] lg:leading-[30.6px]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* --- BIG CTA SECTION --- */}
      <div className="relative bg-[#4078BF] rounded-[25px] overflow-hidden flex flex-col items-center justify-center text-center px-6 w-full max-w-[360px] h-[425px] lg:w-full lg:max-w-[1216px] lg:h-[425px]">
        
        {/* Background Images from JSON (Bottom Aligned) */}
        <div className="hidden lg:block absolute left-0 bottom-0 pointer-events-none w-[492.137px] h-[416.05px]">
           <Image src={ctaSection.bgLeft} alt="bg-left" fill className="object-cover opacity-80" />
        </div>

        <div className="absolute pointer-events-none right-0 bottom-0 w-[172.634px] h-[171.788px] rotate-[-40.257deg] lg:w-[492.399px] lg:h-[415.779px] lg:rotate-[-9.878deg]">
           <Image 
             src={ctaSection.bgRight}
             alt="bg-right" 
             fill 
             className="object-cover opacity-80"
             style={{ objectPosition: '-0.001px -15.703px' }}
           />
        </div>

        {/* CTA Content from JSON */}
        <div className="relative z-10 flex flex-col items-center w-full">
          <div className="flex flex-col justify-center w-[247px] h-[69px] lg:w-[494px] lg:h-[102px]">
            <h2 className="text-white font-bold text-[24px] leading-[30px] tracking-[-1px] lg:text-[30px] lg:leading-[36px] lg:tracking-[0.3px]">
              {ctaSection.title}
            </h2>
          </div>
          
          <div className="flex flex-col justify-center self-stretch mt-2 mb-8 h-[74px] lg:h-[53px]">
            <p className="text-white text-[16px] font-normal leading-[25px] lg:leading-[30.6px] lg:max-w-[620px] lg:mx-auto">
              {ctaSection.description}
            </p>
          </div>
          
          <button className="flex bg-white rounded-[300px] shadow-[0_4px_4px_0_#4285F4] hover:bg-gray-100 transition-all flex-col items-start self-stretch p-[12px_20px] gap-[10px] lg:flex-row lg:items-center lg:justify-center lg:w-[217px] lg:self-center">
            <span className="w-full text-[#4078BF] font-urbanist font-bold text-[16px] text-center leading-normal lg:text-[18px]">
              {ctaSection.buttonLabel}
            </span>
          </button>
        </div>
      </div>

    </section>
  );
};

export default FAQAndCTA;