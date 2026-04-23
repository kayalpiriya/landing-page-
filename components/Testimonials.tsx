// import Image from "next/image";

// const Testimonials = () => {
//   const testimonials = [
//     {
//       name: "Hianto Mateus",
//       img: "/Hianto Mateus.png",
//       text: "The improvement in my productivity, I won't even comment on. The 5 stars are enough <3. Thank you for existing!",
//     },
//     {
//       name: "Sarah L.",
//       img: "/Hianto Mateus (1).png",
//       text: "Incredible AI assistant! It has completely transformed the way we handle customer support—faster responses and happier clients!",
//     },  
//     {
//       name: "James M.",
//       img: "/Hianto Mateus (2).png",
//       text: "The improvement in my productivity, I won't even comment on. The 5 stars are enough <3. Thank you for existing!",
//     },
//     {
//       name: "Daniel R.",
//       img: "/Hianto Mateus (3).png",
//       text: "The best AI chatbot I've used! It feels natural, adapts quickly, and integrates seamlessly with my platforms.",
//     },
//     {
//       name: "Emily T.",
//       img: "/Hianto Mateus (4).png",
//       text: "A game-changer for my team! We've improved efficiency and customer engagement like never before.",
//     },
//     {
//       name: "Amanda P.",
//       img: "/Hianto Mateus (5).png",
//       text: "I was skeptical at first, but now I can't imagine working without it. 24/7 AI support has been a lifesaver!",
//     },
//   ];

//   return (
//     <section className="w-full bg-white flex flex-col items-center self-stretch font-urbanist overflow-x-hidden pt-10 pb-16">
      
     
// <div className="flex flex-col justify-center items-center text-center self-stretch mb-5 lg:mb-13  px-4">
//   <h2 className="
//     /* Mobile Styles (iPhone specific) */
//     w-full max-w-[379px] 
//     text-[#20262E] 
//     text-[22px] 
//     font-bold 
//     leading-[20px] 
//     font-urbanist
    
//     /* Desktop Styles (Large screens) */
//     lg:max-w-none 
//     lg:text-[36px] 
//     lg:leading-tight 
//     lg:tracking-tight
//   ">
//     See What Our <span className="text-[#4078BF]">Users Are Saying!</span>
//   </h2>
// </div>

//       {/* 2. Store Badges Section */}
//       <div className="flex flex-wrap justify-center gap-5 lg:gap-30 mb-10 lg:mb-6 ">
//         {[1, 2].map((i) => (
//           <div key={i} className="flex items-center gap-4">
//             {/* The 64x64 icon box you requested */}
//             <div className="flex w-[64px] h-[64px] p-[12px] justify-center items-center shrink-0 rounded-[16px] border border-black/10 bg-white shadow-sm">
//               <Image 
//                 src={i === 1 ? "/SVG.svg" : "/SVG (1).svg"} 
//                 alt="Store Icon" 
//                 width={32} 
//                 height={32} 
//               />
//             </div>
            
//             <div className="flex flex-col">
//               <div className="flex items-center gap-2">
//                 <span className="text-[#20262E] text-[18px] font-bold">4.9 / 5.0</span>
//                 <div className="flex gap-0.5">
//                   {[...Array(5)].map((_, index) => (
//                     <Image key={index} src="/SVG (2).svg" alt="star" width={16} height={16} />
//                   ))}
//                 </div>
//               </div>
//               <span className="text-[#545C66] text-[14px] font-medium">On Chrome Store</span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* 3. Testimonials Grid Section */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 max-w-[1200px]">
//         {testimonials.map((item, index) => (
//           <div 
//             key={index} 
//             className="flex flex-col items-start p-6 gap-3 rounded-[12px] bg-[#F8F9FA] w-full"
//           >
//             {/* Row 1: Avatar and Name */}
//             <div className="flex items-center gap-3">
//               <div className="relative w-[40px] h-[40px] rounded-full overflow-hidden shrink-0">
//                 <Image src={item.img} alt={item.name} fill className="object-cover" />
//               </div>
//               <span className="text-[#000] text-[15px] font-semibold">
//                 {item.name}
//               </span>
//             </div>

//             {/* Row 2: Stars (Matches the screenshot placement) */}
//             <div className="flex gap-0.5">
//               {[...Array(5)].map((_, i) => (
//                 <Image key={i} src="/SVG (2).svg" alt="star" width={14} height={14} />
//               ))}
//             </div>

//             {/* Row 3: Comment Text */}
//             <p className="text-[#545C66] text-[14px] leading-[20px] font-normal">
//               {item.text}
//             </p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Testimonials;


import Image from "next/image";
import siteData from "@/data/siteData.json"; // JSON-ஐ அழைக்கிறோம்

const Testimonials = () => {
  const { testimonials } = siteData;

  return (
    <section className="w-full bg-white flex flex-col items-center self-stretch font-urbanist overflow-x-hidden pt-10 pb-16">
      
      {/* 1. Title Section from JSON */}
      <div className="flex flex-col justify-center items-center text-center self-stretch mb-5 lg:mb-13 px-4">
        <h2 className="w-full max-w-[379px] text-[#20262E] text-[22px] font-bold leading-[20px] font-urbanist lg:max-w-none lg:text-[36px] lg:leading-tight lg:tracking-tight">
          {testimonials.titlePrefix} <span className="text-[#4078BF]">{testimonials.titleHighlight}</span>
        </h2>
      </div>

      {/* 2. Store Badges Section - Looped from JSON */}
      <div className="flex flex-wrap justify-center gap-5 lg:gap-30 mb-10 lg:mb-6 ">
        {testimonials.badges.map((badge, index) => (
          <div key={index} className="flex items-center gap-4">
            <div className="flex w-[64px] h-[64px] p-[12px] justify-center items-center shrink-0 rounded-[16px] border border-black/10 bg-white shadow-sm">
              <Image 
                src={badge.icon} 
                alt="Store Icon" 
                width={32} 
                height={32} 
              />
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-[#20262E] text-[18px] font-bold">{badge.rating}</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Image key={i} src={testimonials.starIcon} alt="star" width={16} height={16} />
                  ))}
                </div>
              </div>
              <span className="text-[#545C66] text-[14px] font-medium">{badge.platform}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Testimonials Grid Section - Data from JSON items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 max-w-[1200px]">
        {testimonials.items.map((item, index) => (
          <div 
            key={index} 
            className="flex flex-col items-start p-6 gap-3 rounded-[12px] bg-[#F8F9FA] w-full"
          >
            {/* Row 1: Avatar and Name */}
            <div className="flex items-center gap-3">
              <div className="relative w-[40px] h-[40px] rounded-full overflow-hidden shrink-0">
                <Image src={item.img} alt={item.name} fill className="object-cover" />
              </div>
              <span className="text-[#000] text-[15px] font-semibold">
                {item.name}
              </span>
            </div>

            {/* Row 2: Stars */}
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Image key={i} src={testimonials.starIcon} alt="star" width={14} height={14} />
              ))}
            </div>

            {/* Row 3: Comment Text */}
            <p className="text-[#545C66] text-[14px] leading-[20px] font-normal">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;