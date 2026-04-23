// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import Link from "next/link";


// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const navLinks = [
//     { name: "Features", href: "#features" },
//     { name: "How It Works", href: "#how-it-works" },
//     { name: "Pricing", href: "#pricing" },
//     { name: "Testimonials", href: "#testimonials" },
//     { name: "FAQ", href: "#faq" },
//   ];

//   return (
//     /* 1. Main Nav: Center panni, side padding kuduthu inward kondu vanthachu */
//     <nav className="w-full flex justify-center pt-6 xl:pt-8 px-6 relative z-50">
      
//       {/* 2. Container: max-w-[1280px] kuduthaal side-la nalla gap kidaikkum (Desktop-la ulluku varum) */}
//       <div className="w-full max-w-[1280px] bg-transparent flex items-center justify-between">
        
//         {/* Logo Section */}
//         <div className="flex items-center gap-2 lg:gap-3">
//           <div className="w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] relative">
//             <Image 
//               src="/chatbuddy.png" 
//               alt="Logo"
//               fill
//               className="object-contain"
//               priority
//             />
//           </div>
//           <span className="text-[18px] xl:text-[20px] font-bold text-black font-urbanist">
//             ChatBuddy AI
//           </span>
//         </div>

//         {/* 3. Desktop Links: Hidden on iPad (below 1280px), visible on Desktop (xl) */}
//         <div className="hidden xl:flex items-center gap-[40px]">
//           {navLinks.map((link) => (
//             <Link 
//               key={link.name} 
//               href={link.href}
//               className="text-[#4078BF] text-[18px] font-bold tracking-[0.18px] hover:opacity-70 transition font-urbanist"
//             >
//               {link.name}
//             </Link>
//           ))}
//         </div>

//         {/* 4. Desktop Button: Hidden on iPad (below 1280px), visible on Desktop (xl) */}
//         <div className="hidden xl:block">
//           <button className="w-[200px] py-[10px] bg-primary-500 rounded-[300px] shadow-btn-shadow border-none cursor-pointer hover:opacity-90 transition-all">
//             <span className="text-white text-[16px] font-normal tracking-[0.16px] font-urbanist">
//               Try 7-Days Free Trial
//             </span>
//           </button>
//         </div>

//         {/* 5. Mobile & iPad Menu Icon (Visible below 1280px) */}
//         <button 
//           className="xl:hidden flex items-center justify-center w-[30px] h-[30px] border-none bg-transparent cursor-pointer"
//           onClick={() => setIsMenuOpen(!isMenuOpen)}
//         >
//           <Image 
//             src="/Frame (4).svg" 
//             alt="Menu"
//             width={28}
//             height={28}
//             className="object-contain"
//           />
//         </button>

//       </div>

//       {/* Dropdown for Mobile & iPad */}
//       {isMenuOpen && (
//         <div className="absolute top-[80px] left-0 w-full bg-white shadow-2xl z-50 flex flex-col items-center py-10 gap-8 xl:hidden border-t border-gray-100">
//           {navLinks.map((link) => (
//             <Link 
//               key={link.name} 
//               href={link.href}
//               onClick={() => setIsMenuOpen(false)}
//               className="text-[#4078BF] text-[20px] font-bold font-urbanist"
//             >
//               {link.name}
//             </Link>
//           ))}
//           <button className="bg-primary-500 text-white px-12 py-4 rounded-full font-bold shadow-btn-shadow">
//             Try 7-Days Free Trial
//           </button>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;


"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import siteData from "@/data/siteData.json"; // JSON கோப்பை Import செய்கிறோம்

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // JSON-இல் இருந்து navbar தரவுகளை மட்டும் எடுக்கிறோம்
  const { navbar } = siteData;

  return (
    <nav className="w-full flex justify-center pt-6 xl:pt-8 px-6 relative z-50">
      
      <div className="w-full max-w-[1280px] bg-transparent flex items-center justify-between">
        
        {/* Logo Section - Data from JSON */}
        <div className="flex items-center gap-2 lg:gap-3">
          <div className="w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] relative">
            <Image 
              src={navbar.logo.src} 
              alt={navbar.logo.alt}
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="text-[18px] xl:text-[20px] font-bold text-black font-urbanist">
            {navbar.logo.text}
          </span>
        </div>

        {/* Desktop Links - Loop from JSON */}
        <div className="hidden xl:flex items-center gap-[40px]">
          {navbar.menuItems.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-[#4078BF] text-[18px] font-bold tracking-[0.18px] hover:opacity-70 transition font-urbanist"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Button - Label from JSON */}
        <div className="hidden xl:block">
          <Link href={navbar.cta.href}>
            <button className="w-[200px] py-[10px] bg-primary-500 rounded-[300px] shadow-btn-shadow border-none cursor-pointer hover:opacity-90 transition-all">
              <span className="text-white text-[16px] font-normal tracking-[0.16px] font-urbanist">
                {navbar.cta.label}
              </span>
            </button>
          </Link>
        </div>

        {/* Mobile & iPad Menu Icon */}
        <button 
          className="xl:hidden flex items-center justify-center w-[30px] h-[30px] border-none bg-transparent cursor-pointer"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Image 
            src={navbar.mobileIcon} 
            alt="Menu"
            width={28}
            height={28}
            className="object-contain"
          />
        </button>

      </div>

      {/* Dropdown for Mobile & iPad */}
      {isMenuOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-white shadow-2xl z-50 flex flex-col items-center py-10 gap-8 xl:hidden border-t border-gray-100">
          {navbar.menuItems.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-[#4078BF] text-[20px] font-bold font-urbanist"
            >
              {link.name}
            </Link>
          ))}
          <Link href={navbar.cta.href} onClick={() => setIsMenuOpen(false)}>
            <button className="bg-primary-500 text-white px-12 py-4 rounded-full font-bold shadow-btn-shadow">
              {navbar.cta.label}
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
