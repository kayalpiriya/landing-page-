// import Image from "next/image";

// const Footer = () => {
//   const socialIcons = [
//     { src: "/x-icon.svg", alt: "X" },
//     { src: "/Link → Social Icon.png", alt: "TikTok" },
//     { src: "/Link → Social Icon (1).png", alt: "YouTube" },
//     { src: "/Link → Social Icon (2).png", alt: "Instagram" },
//     { src: "/facebook.png", alt: "Facebook" },
//     { src: "/linkedin.svg", alt: "LinkedIn" },
//   ];

//   return (
//     <footer className="bg-black w-full flex flex-col font-urbanist 
//                        /* iPhone: துல்லியமான Padding */
//                        pt-[20px] pr-[28px] pb-[71px] pl-[28px]
//                        /* Desktop: உங்கள் பழைய Padding (Unchanged) */
//                        lg:pt-[32px] lg:pb-[73.62px] lg:pl-[110px] lg:pr-[413px] 
//                        gap-10 overflow-hidden items-center lg:items-stretch">
      
//       {/* --- TOP SECTION: Logo & Newsletter --- */}
//       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center w-full gap-10">
        
//         {/* Logo Section */}
//         <div className="flex items-center gap-3 self-start lg:self-auto">
//           <div className="w-[50px] h-[50px] relative overflow-hidden rounded-full shrink-0">
//             <Image 
//               src="/chatbuddy.png" 
//               alt="ChatBuddy AI" 
//               fill 
//               className="object-cover"
//             />
//           </div>
//           <span className="text-white font-bold leading-normal w-[139px] h-[25px]
//                          /* iPhone: 18px */ text-[18px] 
//                          /* Desktop: 20px */ lg:text-[20px]">
//             ChatBuddy AI
//           </span>
//         </div>

//         {/* Newsletter Section */}
//         <div className="flex flex-col items-end lg:items-end gap-6 w-full lg:w-auto">
//           <p className="text-[#F8F4F1] font-bold tracking-[-0.5px] text-right
//                         /* iPhone: 24px, 33.6px height, width 339px */
//                         text-[24px] leading-[30px] w-full max-w-[339px] h-auto lg:h-[63.59px]
//                         /* Desktop: 16px, width 287px */
//                         lg:text-[16px] lg:w-[287.256px]">
//             Stay updated with our latest news and tips!
//           </p>

//           {/* Email Input Box */}
// {/* Email Input Box */}
// <div className="flex items-center bg-white rounded-[61px] w-full lg:w-[450px] h-[67.19px] 
//                 p-2 pl-5 self-stretch lg:self-auto">
  
//   <input 
//     type="email" 
//     placeholder="Enter your email" 
//     className="bg-transparent border-none outline-none text-[rgba(18,10,11,0.60)] text-[16px] font-normal flex-1 min-w-0"
//   />

//   {/* Subscribe Button */}
//   <button className="flex items-center justify-center bg-[#4078BF] rounded-[88px] 
//                    /* மாற்றம்: மொபைலில் பட்டன் அளவை சற்று குறைத்துள்ளேன் (w-[110px]) */
//                    w-[110px] lg:w-[119.47px] h-[43.19px] shrink-0 hover:opacity-90 transition-all">
//     <span className="text-white text-[16px] leading-[27.2px] font-bold lg:font-normal">
//       Subscribe
//     </span>
//   </button>
// </div>
//         </div>
//       </div>

//       {/* --- DIVIDER LINE --- */}
//       {/* iPhone: width 360px, opacity 0.20 */}
//       <div className="h-[1px] bg-[#F8F4F1] opacity-20 lg:opacity-10 w-full max-w-[360px] lg:max-w-full"></div>

//       {/* --- BOTTOM SECTION: Copyright & Socials --- */}
//       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center w-full gap-6">
//         <p className="text-[#F8F4F1] text-[16px] leading-[27.2px] opacity-50
//                     /* iPhone: font-normal */ font-normal 
//                     /* Desktop: font-bold */ lg:font-bold">
//           © 2025 ChatBuddy AI All rights reserved.
//         </p>

//         {/* Social Media Icons */}
//         <div className="flex items-center gap-5 self-start lg:self-auto">
//           {socialIcons.map((icon, index) => (
//             <a key={index} href="#" className="w-[20px] h-[20px] flex-shrink-0 relative hover:opacity-80 transition-opacity">
//               <Image 
//                 src={icon.src} 
//                 alt={icon.alt} 
//                 fill 
//                 className="object-contain"
//               />
//             </a>
//           ))}
//         </div>
//       </div>

//     </footer>
//   );
// };

// export default Footer;


import Image from "next/image";
import siteData from "@/data/siteData.json"; // JSON-ஐ அழைக்கிறோம்

const Footer = () => {
  // JSON-இல் இருந்து footer தரவுகளை மட்டும் பிரிக்கிறோம்
  const { footer } = siteData;

  return (
    <footer className="bg-black w-full flex flex-col font-urbanist 
                       /* iPhone: Padding */
                       pt-[20px] pr-[28px] pb-[71px] pl-[28px]
                       /* Desktop: Padding */
                       lg:pt-[32px] lg:pb-[73.62px] lg:pl-[110px] lg:pr-[413px] 
                       gap-10 overflow-hidden items-center lg:items-stretch">
      
      {/* --- TOP SECTION: Logo & Newsletter --- */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center w-full gap-10">
        
        {/* Logo Section from JSON */}
        <div className="flex items-center gap-3 self-start lg:self-auto">
          <div className="w-[50px] h-[50px] relative overflow-hidden rounded-full shrink-0">
            <Image 
              src={footer.logo.src} 
              alt={footer.logo.alt} 
              fill 
              className="object-cover"
            />
          </div>
          <span className="text-white font-bold leading-normal w-[139px] h-[25px] text-[18px] lg:text-[20px]">
            {footer.logo.text}
          </span>
        </div>

        {/* Newsletter Section from JSON */}
        <div className="flex flex-col items-end lg:items-end gap-6 w-full lg:w-auto">
          <p className="text-[#F8F4F1] font-bold tracking-[-0.5px] text-right
                        text-[22px] leading-[30px] w-full max-w-[339px] h-auto lg:h-[63.59px]
                        lg:text-[16px] lg:w-[287.256px]">
            {footer.newsletter.title}
          </p>

          {/* Email Input Box */}
          <div className="flex items-center bg-white rounded-[61px] w-full lg:w-[450px] h-[67.19px] p-2 pl-5 self-stretch lg:self-auto">
            <input 
              type="email" 
              placeholder={footer.newsletter.placeholder} 
              className="bg-transparent border-none outline-none text-[rgba(18,10,11,0.60)] text-[16px] font-normal flex-1 min-w-0"
            />

            {/* Subscribe Button */}
            <button className="flex items-center justify-center bg-[#4078BF] rounded-[88px] w-[110px] lg:w-[119.47px] h-[43.19px] shrink-0 hover:opacity-90 transition-all">
              <span className="text-white text-[16px] leading-[27.2px] font-bold lg:font-normal">
                {footer.newsletter.buttonLabel}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* --- DIVIDER LINE --- */}
      <div className="h-[1px] bg-[#F8F4F1] opacity-20 lg:opacity-10 w-full max-w-[360px] lg:max-w-full"></div>

      {/* --- BOTTOM SECTION: Copyright & Socials --- */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center w-full gap-6">
        <p className="text-[#F8F4F1] text-[16px] leading-[27.2px] opacity-50 font-normal lg:font-bold">
          {footer.copyright}
        </p>

        {/* Social Media Icons from JSON Array */}
        <div className="flex items-center gap-5 self-start lg:self-auto">
          {footer.socialLinks.map((icon, index) => (
            <a key={index} href={icon.href} className="w-[20px] h-[20px] flex-shrink-0 relative hover:opacity-80 transition-opacity">
              <Image 
                src={icon.src} 
                alt={icon.alt} 
                fill 
                className="object-contain"
              />
            </a>
          ))}
        </div>
      </div>

    </footer>
  );
};

export default Footer;