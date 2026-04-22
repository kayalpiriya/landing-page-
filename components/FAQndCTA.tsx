"use client";

import Image from "next/image";

const FAQAndCTA = () => {
  return (
    <section className="w-full flex flex-col items-center bg-white font-urbanist px-4 lg:px-[100px] py-20 gap-24">
      
      {/* --- FAQ SECTION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-full max-w-[1216px]">
        
        {/* Left Side: Title and Subtext (Centered vertically to the grid) */}
        <div className="flex flex-col justify-center self-center lg:h-[300px]"> 
          <div className="flex flex-col justify-center h-[124px] self-stretch">
            <h2 className="text-[#120A0B] text-[30px] font-bold leading-[36px] tracking-[0.3px]">
              Frequently <span className="text-[#4078BF]">asked <br/> questions</span>
            </h2>
          </div>
          
          <div className="flex flex-col justify-center w-full lg:w-[547px] h-[53px] mt-4">
            <p className="text-[#545C66] text-[16px] font-normal leading-[36px]">
              For any unanswered questions, reach out to our support team via 
              contact us page or email. We'll respond with-in a day to assist you.
            </p>
          </div>
        </div>

        {/* Right Side: Accordion Style Boxes */}
        <div className="flex flex-col gap-[15px] w-full">
          
          {/* 1. Active Blue Box */}
          <div className="flex flex-col items-start gap-[10px] p-[20px_17px] bg-[#4078BF] rounded-[10px] border border-white self-stretch min-h-[196px]">
            <div className="flex justify-between items-center w-full h-[22px] self-stretch">
              <span className="text-white text-[18px] font-bold leading-[30.6px]">
                What is ChatBuddy AI, and how does it work?
              </span>
              {/* Minus Icon Image */}
              <Image src="\SVG (5).svg" alt="minus" width={20} height={20} className="cursor-pointer" />
            </div>
            <div className="flex flex-col justify-center w-full lg:w-[583px] h-[109px] mt-2">
              <p className="text-white text-[16px] font-normal leading-[30.6px]">
                ChatBuddy AI is an all-in-one AI-powered assistant designed to automate conversations, provide instant responses, and enhance productivity. It integrates with various platforms like websites, social media, and messaging apps to streamline customer support and task management.
              </p>
            </div>
          </div>

          {/* 2. White Boxes (Repeat for 4 boxes) */}
          {[
            "Can I try ChatBuddy AI for free?",
            "What platforms does ChatBuddy AI support?",
            "Can I customize the AI assistant to match my brand?",
            "How secure is my data with ChatBuddy AI?"
          ].map((question, index) => (
            <div key={index} className="flex justify-between items-center p-[23px_29px_21px_25px] border border-[rgba(18,10,11,0.20)] rounded-[10px] self-stretch">
              <div className="flex flex-col justify-center h-[22px] w-full lg:w-[448px]">
                <span className="text-[#120A0B] text-[18px] font-bold leading-[30.6px]">
                  {question}
                </span>
              </div>
              {/* Plus Icon Image */}
              <Image src="/SVG (6).svg" alt="plus" width={20} height={20} className="cursor-pointer" />
            </div>
          ))}

        </div>
      </div>

      {/* --- BIG CTA SECTION --- */}
      <div className="relative w-full max-w-[1216px] h-[425px] bg-[#4078BF] rounded-[25px] overflow-hidden flex flex-col items-center justify-center text-center px-6">
        
        {/* Left Side Background Image */}
        <div className="absolute left-0 top-0 pointer-events-none w-[492.137px] h-[416.05px]">
           <Image 
             src="/Background Image (1).png" 
             alt="bg-left" 
             fill 
             className="object-cover opacity-80"
             style={{ objectPosition: '-0.001px -29.988px' }}
           />
        </div>

        {/* Right Side Background Image */}
        <div className="absolute right-0 top-0 pointer-events-none w-[492.399px] h-[415.779px] rotate-[-9.878deg]">
           <Image 
             src= "/Background Image.png"
             alt="bg-right" 
             fill 
             className="object-cover opacity-80"
             style={{ objectPosition: '-0.001px -29.929px' }}
           />
        </div>

        {/* CTA Content */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="flex flex-col justify-center w-full lg:w-[494px] h-[102px]">
            <h2 className="text-white text-[30px] font-bold leading-[36px] tracking-[0.3px]">
              Get Started with ChatBuddy AI Today!
            </h2>
          </div>
          
          <div className="flex flex-col justify-center self-stretch h-[53px] mt-2 mb-8">
            <p className="text-white text-[16px] font-normal leading-[30.6px]">
              Unlock seamless automation, instant support, and smarter conversations—all in one AI-powered assistant.
            </p>
          </div>
          
          <button className="flex flex-col items-center justify-center w-[217px] p-[12px_20px] gap-2.5 bg-white rounded-[300px] shadow-[0_4px_4px_0_#4285F4] hover:bg-gray-100 transition-all">
            <span className="text-[#4078BF] text-[18px] font-bold leading-normal">
              Try 7-Days Free Trial
            </span>
          </button>
        </div>

      </div>

    </section>
  );
};

export default FAQAndCTA;