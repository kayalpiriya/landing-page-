// import Image from "next/image";

// const Testimonials = () => {
//   const testimonials = [
//     {
//       name: "Hianto Mateus",
//       img: "/Hianto Mateus.png", // Replace with your image path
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
//     <section className="w-full bg-white flex flex-col items-center self-stretch font-urbanist overflow-x-hidden pt-10 pb-16 lg:h-[748px]">
      
//       {/* 1. Main Title Section */}
//       <div className="flex flex-col justify-center items-center text-center self-stretch mb-10 h-[56px]">
//         <h2 className="text-[24px] lg:text-[30px] font-bold leading-[36px] tracking-[0.3px] text-black">
//           See What Our <span className="text-[#4078BF]">Users Are Saying!</span>
//         </h2>
//       </div>

//       {/* 2. Store Badges Section */}
//       <div className="flex flex-wrap justify-center gap-6 lg:gap-10 mb-12">
//         {[1, 2].map((i) => (
//           <div key={i} className="flex items-center gap-4">
//             <Image src={i === 1 ? "/SVG.svg" : "/SVG (1).svg"} alt="Store Icon" width={40} height={40} className="flex-shrink-0" />
//             <div className="flex flex-col">
//               <div className="flex items-center gap-2">
//                 <span className="text-[#20262E] text-[20px] font-bold leading-[28px]">4.9 / 5.0</span>
//                 <div className="flex">
//                   {[...Array(5)].map((_, index) => (
//                     <Image key={index} src="/SVG (2).svg" alt="star" width={20} height={20} />
//                   ))}
//                 </div>
//               </div>
//               <span className="text-[#545C66] text-[15.875px] font-normal leading-[24px]">On Chrome Store</span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* 3. Testimonials Grid Section */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 max-w-[1216px]">
//         {testimonials.map((item, index) => (
//           /* Individual Testimonial Box: 384px width, bg-rgba(84, 92, 102, 0.04) */
//           <div 
//             key={index} 
//             className="flex flex-col items-start p-[11px_16px] gap-[10px] rounded-[8px] bg-[#545C66]/[0.04] w-full max-w-[384px]"
//           >
//             {/* User Header */}
//             <div className="flex items-center gap-3">
//               <div className="relative w-[50px] h-[50px] rounded-full overflow-hidden flex-shrink-0">
//                 <Image src={item.img} alt={item.name} fill className="object-cover" />
//               </div>
//               <div className="flex flex-col">
//                 <span className="text-[#000] text-[16px] font-normal leading-[20px] w-[134px] h-[16px] flex items-center">
//                   {item.name}
//                 </span>
//                 <div className="flex">
//                   {[...Array(5)].map((_, i) => (
//                     <Image key={i} src="/SVG (2).svg" alt="star" width={16} height={16} />
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Comment Text: 16px, line-height 22px */}
//             <p className="text-[#545C66] text-[16px] font-normal leading-[22px] self-stretch h-[60px] flex items-center">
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

const Testimonials = () => {
  const testimonials = [
    {
      name: "Hianto Mateus",
      img: "/Hianto Mateus.png",
      text: "The improvement in my productivity, I won't even comment on. The 5 stars are enough <3. Thank you for existing!",
    },
    {
      name: "Sarah L.",
      img: "/Hianto Mateus (1).png",
      text: "Incredible AI assistant! It has completely transformed the way we handle customer support—faster responses and happier clients!",
    },
    {
      name: "James M.",
      img: "/Hianto Mateus (2).png",
      text: "The improvement in my productivity, I won't even comment on. The 5 stars are enough <3. Thank you for existing!",
    },
    {
      name: "Daniel R.",
      img: "/Hianto Mateus (3).png",
      text: "The best AI chatbot I've used! It feels natural, adapts quickly, and integrates seamlessly with my platforms.",
    },
    {
      name: "Emily T.",
      img: "/Hianto Mateus (4).png",
      text: "A game-changer for my team! We've improved efficiency and customer engagement like never before.",
    },
    {
      name: "Amanda P.",
      img: "/Hianto Mateus (5).png",
      text: "I was skeptical at first, but now I can't imagine working without it. 24/7 AI support has been a lifesaver!",
    },
  ];

  return (
    <section className="w-full bg-white flex flex-col items-center self-stretch font-urbanist overflow-x-hidden pt-10 pb-16">
      
      {/* 1. Main Title Section */}
      {/* <div className="flex flex-col justify-center items-center text-center self-stretch mb-12">
        <h2 className="text-[28px] lg:text-[36px] font-bold leading-tight tracking-tight text-black">
          See What Our <span className="text-[#4078BF]">Users Are Saying!</span>
        </h2>
      </div> */}
{/* 1. Main Title Section */}
<div className="flex flex-col justify-center items-center text-center self-stretch mb-5 lg:mb-13  px-4">
  <h2 className="
    /* Mobile Styles (iPhone specific) */
    w-full max-w-[379px] 
    text-[#20262E] 
    text-[22px] 
    font-bold 
    leading-[20px] 
    font-urbanist
    
    /* Desktop Styles (Large screens) */
    lg:max-w-none 
    lg:text-[36px] 
    lg:leading-tight 
    lg:tracking-tight
  ">
    See What Our <span className="text-[#4078BF]">Users Are Saying!</span>
  </h2>
</div>

      {/* 2. Store Badges Section */}
      <div className="flex flex-wrap justify-center gap-5 lg:gap-30 mb-10 lg:mb-6 ">
        {[1, 2].map((i) => (
          <div key={i} className="flex items-center gap-4">
            {/* The 64x64 icon box you requested */}
            <div className="flex w-[64px] h-[64px] p-[12px] justify-center items-center shrink-0 rounded-[16px] border border-black/10 bg-white shadow-sm">
              <Image 
                src={i === 1 ? "/SVG.svg" : "/SVG (1).svg"} 
                alt="Store Icon" 
                width={32} 
                height={32} 
              />
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-[#20262E] text-[18px] font-bold">4.9 / 5.0</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, index) => (
                    <Image key={index} src="/SVG (2).svg" alt="star" width={16} height={16} />
                  ))}
                </div>
              </div>
              <span className="text-[#545C66] text-[14px] font-medium">On Chrome Store</span>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Testimonials Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 max-w-[1200px]">
        {testimonials.map((item, index) => (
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

            {/* Row 2: Stars (Matches the screenshot placement) */}
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Image key={i} src="/SVG (2).svg" alt="star" width={14} height={14} />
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