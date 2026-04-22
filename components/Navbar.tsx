// "use client"; // Intha line kandippa irukkanum

// import Image from "next/image";
// import Link from "next/link";

// const Navbar = () => {
//   const navLinks = [
//     { name: "Features", href: "#features" },
//     { name: "How It Works", href: "#how-it-works" },
//     { name: "Pricing", href: "#pricing" },
//     { name: "Testimonials", href: "#testimonials" },
//     { name: "FAQ", href: "#faq" },
//   ];

//   return (
//     <nav className="w-full flex justify-center pt-8 px-4">
//       <div className="w-full max-w-[1728px] flex items-center justify-between">
        
//         {/* Logo Section */}
//         <div className="flex items-center gap-3">
//           <div 
//             className="w-[50px] h-[50px] rounded-full flex items-center justify-center overflow-hidden bg-[#4078BF] bg-opacity-10"
//             style={{ aspectRatio: '1/1' }}
//           >
//             {/* Logo Image */}
//             <Image 
//               src="/chatbuddy.png" 
//               alt="Logo"
//               width={50}
//               height={50}
//               className="object-cover"
//               // Intha onError ippo work aagum, yen na mela "use client" irukku
//               onError={(e) => {
//                 const target = e.target as HTMLImageElement;
//                 target.style.display = 'none';
//               }}
//             />
//           </div>
//         <span 
//   className="text-[18px] lg:text-[20px] font-[700] text-[#000]"
//   style={{ 
//     fontFamily: 'Urbanist, sans-serif',
//     lineHeight: 'normal'
//   }}
// >
//   ChatBuddy AI
// </span>
//         </div>

//         {/* Navigation Links */}
//         <div className="hidden lg:flex items-center gap-[40px]">
//           {navLinks.map((link) => (
//             <Link 
//               key={link.name} 
//               href={link.href}
//               style={{ 
//                 color: '#4078BF', 
//                 fontSize: '18px', 
//                 fontWeight: '700',
//                 fontFamily: 'Urbanist, sans-serif',
//                 letterSpacing: '0.18px'
//               }}
//               className="hover:opacity-70 transition-opacity"
//             >
//               {link.name}
//             </Link>
//           ))}
//         </div>

//         {/* Button */}
//         <button 
//           style={{ 
//             width: '200px',
//             padding: '10px 4px',
//             backgroundColor: '#4078BF', 
//             borderRadius: '300px',
//             boxShadow: '0 4px 20px 0 rgba(60, 60, 67, 0.10)',
//             display: 'flex',
//             justifyContent: 'center',
//             alignItems: 'center',
//             border: 'none',
//             cursor: 'pointer'
//           }}
//         >
//           <span style={{ 
//             color: '#FFF', 
//             fontSize: '16px', 
//             fontWeight: '400',
//             fontFamily: 'Urbanist, sans-serif',
//             letterSpacing: '0.16px'
//           }}>
//             Try 7-Days Free Trial
//           </span>
//         </button>

//       </div>
//     </nav>
//   );
// };

// export default Navbar;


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
//     <nav className="w-full flex justify-center pt-6 lg:pt-8 px-6 lg:px-10 relative z-50">
//       <div className="w-full max-w-[1440px] px-6 lg:px-[100px] flex items-center justify-between">
        
//         {/* 1. Logo Section */}
//         <div className="flex items-center gap-2 lg:gap-3">
//           <div className="w-[40px] h-[40px] lg:w-[50px] lg:h-[50px] relative">
//             <Image 
//               src="/chatbuddy.png" // Forward slash correct-ah irukku
//               alt="Logo"
//               fill
//                 sizes="50px" 
//               className="object-contain"
//               priority
//             />
//           </div>
//           <span 
//             className="text-[18px] lg:text-[20px] font-[700] text-[#000]"
//             style={{ fontFamily: 'var(--font-urbanist), sans-serif' }}
//           >
//             ChatBuddy AI
//           </span>
//         </div>

//         {/* 2. Desktop Navigation Links (Hidden on Mobile) */}
//         <div className="hidden lg:flex items-center gap-[40px]">
//           {navLinks.map((link) => (
//             <Link 
//               key={link.name} 
//               href={link.href}
//               className="text-[#4078BF] text-[18px] font-[700] tracking-[0.18px] hover:opacity-70 transition"
//               style={{ fontFamily: 'var(--font-urbanist), sans-serif' }}
//             >
//               {link.name}
//             </Link>
//           ))}
//         </div>

//         {/* 3. Desktop Button (Hidden on Mobile) */}
//         <div className="hidden lg:block">
//           <button 
//             style={{ 
//               width: '200px',
//               padding: '10px 4px',
//               backgroundColor: '#4078BF', 
//               borderRadius: '300px',
//               boxShadow: '0 4px 20px 0 rgba(60, 60, 67, 0.10)',
//               border: 'none',
//               cursor: 'pointer'
//             }}
//           >
//             <span 
//               className="text-white text-[16px] font-[400] tracking-[0.16px]"
//               style={{ fontFamily: 'var(--font-urbanist), sans-serif' }}
//             >
//               Try 7-Days Free Trial
//             </span>
//           </button>
//         </div>

//         {/* 4. Mobile Hamburger Menu (Only visible on Mobile) */}
//         <button 
//           className="lg:hidden flex flex-col justify-center items-center gap-[4px] w-[25px] h-[25px] border-none bg-transparent cursor-pointer"
//           onClick={() => setIsMenuOpen(!isMenuOpen)}
//         >
//               <Image 
//     src="\Frame (4).svg" // Inga unga icon file name-ah correct-ah kudunga (Example: menu.svg illa hamburger.png)
//     alt="Menu"
//     width={25}
//     height={25}
//     className="object-contain"
//     onError={(e) => {
//         // Oru vela image load aagalana fallback-ah 3 lines kaamikkum
//         console.log("Menu icon not found");
//     }}
//   />
//         </button>

//       </div>

//       {/* Mobile Menu Dropdown */}
//       {isMenuOpen && (
//         <div className="absolute top-[80px] left-0 w-full bg-white shadow-2xl z-50 flex flex-col items-center py-8 gap-6 lg:hidden border-t border-gray-100">
//           {navLinks.map((link) => (
//             <Link 
//               key={link.name} 
//               href={link.href}
//               onClick={() => setIsMenuOpen(false)}
//               className="text-[#4078BF] text-[20px] font-[700]"
//               style={{ fontFamily: 'var(--font-urbanist), sans-serif' }}
//             >
//               {link.name}
//             </Link>
//           ))}
//           <button className="bg-[#4078BF] text-white px-10 py-4 rounded-full font-[700]">
//             Try 7-Days Free Trial
//           </button>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar; // ✅ Correct Export



"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Pricing", href: "#pricing" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    /* 1. Main Nav: Center panni, side padding kuduthu inward kondu vanthachu */
    <nav className="w-full flex justify-center pt-6 xl:pt-8 px-6 relative z-50">
      
      {/* 2. Container: max-w-[1280px] kuduthaal side-la nalla gap kidaikkum (Desktop-la ulluku varum) */}
      <div className="w-full max-w-[1280px] bg-transparent flex items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex items-center gap-2 lg:gap-3">
          <div className="w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] relative">
            <Image 
              src="/chatbuddy.png" 
              alt="Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="text-[18px] xl:text-[20px] font-bold text-black font-urbanist">
            ChatBuddy AI
          </span>
        </div>

        {/* 3. Desktop Links: Hidden on iPad (below 1280px), visible on Desktop (xl) */}
        <div className="hidden xl:flex items-center gap-[40px]">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-[#4078BF] text-[18px] font-bold tracking-[0.18px] hover:opacity-70 transition font-urbanist"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* 4. Desktop Button: Hidden on iPad (below 1280px), visible on Desktop (xl) */}
        <div className="hidden xl:block">
          <button className="w-[200px] py-[10px] bg-primary-500 rounded-[300px] shadow-btn-shadow border-none cursor-pointer hover:opacity-90 transition-all">
            <span className="text-white text-[16px] font-normal tracking-[0.16px] font-urbanist">
              Try 7-Days Free Trial
            </span>
          </button>
        </div>

        {/* 5. Mobile & iPad Menu Icon (Visible below 1280px) */}
        <button 
          className="xl:hidden flex items-center justify-center w-[30px] h-[30px] border-none bg-transparent cursor-pointer"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Image 
            src="/Frame (4).svg" 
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
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-[#4078BF] text-[20px] font-bold font-urbanist"
            >
              {link.name}
            </Link>
          ))}
          <button className="bg-primary-500 text-white px-12 py-4 rounded-full font-bold shadow-btn-shadow">
            Try 7-Days Free Trial
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;