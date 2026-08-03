"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "../components/Navbar";
import BackgroundFX from "../components/BackgroundFX";
import ParticleBackground from "../components/ParticleBackground";

// ==========================================
// 1. CATEGORIES
// ==========================================
const categories = ["AI/ML", "Web", "Mobile", "Wordpress"];

// ==========================================
// 2. PROJECT DATA ARRAYS
// ==========================================

const aiProjects = [
  {
    id: 3,
    title: "Intelligent Predictive Analytics",
    category: "AI/ML",
    image: "/portfolio-4.png",
    description: "An AI-driven enterprise tool that leverages machine learning models to forecast market trends and automate data-driven decision making.",
    tags: ["Python", "TensorFlow", "PostgreSQL"],
  }
];

const webProjects = [
  {
    id: 1,
    title: "Web Portal Empowering NGO",
    category: "Web",
    image: "/portfolio-1.png",
    description: "A comprehensive web portal designed to help non-profit organizations manage volunteers, track donations, and organize community events with real-time analytics.",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 2,
    title: "SAAS Building Construction Trials",
    category: "Web",
    image: "/portfolio-2.png",
    description: "A powerful SAAS platform built for the construction industry to monitor trial phases, track material usage, and ensure compliance with safety regulations.",
    tags: ["Vue.js", "Python", "AWS"],
  }
];

const wordpressProjects = [
  {
    id: 5,
    title: "Freshlybloom",
    category: "Wordpress",
    image: "/img/Protfolio_wordpress/freshlybloom.webp",
    description: "This is an E-Commerce project for sale the flowers online. Customer can order in bulk by filling the contact us form.",
    tags: ["WordPress", "Woo commerce"],
  },
  {
    id: 6,
    title: "Bentley & Skinner",
    category: "Wordpress",
    image: "/img/Protfolio_wordpress/bently-skinner.webp",
    description: "By Royal Appointment to Her Majesty the Queen and His Royal Highness the Prince of Wales, Bentley & Skinner have between them been buying and selling the loveliest jewelry since 1880. Specializing in fine antique jewels and beautiful engagement rings, they also provide an unparalleled range of services including valuations, repairs, seal-engraving, pearl-stringing, and bespoke commissions.",
    tags: ["WordPress", "Twig"],
  },
  {
    id: 7,
    title: "Superior Gems",
    category: "Wordpress",
    image: "/img/Protfolio_wordpress/gems.webp",
    description: "One of the most esteemed domains in the world right now, precious stones are remarkable and make celebrations even more special. We are authentic manufacturers, wholesalers, and retailers based in the Khambhat region of Gujarat, known as the 'Birthplace of Gemstones and Agate'.",
    tags: ["WordPress", "HTML", "CSS"],
  },
  {
    id: 8,
    title: "Players Against Hate",
    category: "Wordpress",
    image: "/img/Protfolio_wordpress/players-against-hate.webp",
    description: "Players Against Hate is a charity website. This is determined to increase awareness and stop racism and name-calling by youth athletes, their teams and coaches, their families, and spectators.",
    tags: ["WordPress", "Charity"],
  },
  {
    id: 9,
    title: "Royal Point Equity (RPEQ)",
    category: "Wordpress",
    image: "/img/Protfolio_wordpress/royal.webp",
    description: "A Texas-based commercial real estate investment company offering high-quality multifamily real estate investment opportunities based on comprehensive research. Sveltoz added the use case of integrating Google Sheets with WordPress forms.",
    tags: ["WordPress", "Google Sheets API"],
  },
  {
    id: 10,
    title: "AimNext Realty",
    category: "Wordpress",
    image: "/img/Protfolio_wordpress/Aimnext.webp",
    description: "AimNext Realty has extensive operating knowledge and an intimate understanding of each of the submarkets where we acquire property.",
    tags: ["WordPress", "Real Estate"],
  },
  {
    id: 11,
    title: "Eviska Infotech",
    category: "Wordpress",
    image: "/img/Protfolio_wordpress/neweviska.webp",
    description: "Eviska Infotech is providing solutions in the field of Time Attendance Management and Access Control Solutions for Offices and Manufacturing units. We developed various enquiry and contact forms and a chatbot application.",
    tags: ["WordPress", "Chatbot"],
  },
  {
    id: 12,
    title: "Vfarm",
    category: "Wordpress",
    image: "/img/Protfolio_wordpress/vfarm.webp",
    description: "Vfarm is an online web application accessible on all devices. It facilitates anytime anywhere ordering & delivering of daily groceries. Admins manage inventory while customers order with multiple payment options (Netbanking, UPI, Cards, COD).",
    tags: ["PHP", "MySQL", "HTML", "CSS", "jQuery", "Javascript"],
  },
  {
    id: 13,
    title: "HPVC Safety Surveillance",
    category: "Wordpress",
    image: "/img/Protfolio_wordpress/HPVC.webp",
    description: "Health product safety surveillance is a key task of the Food and Drug Administration towards regulating health products. The responsibility of operation lies with the Health Product Vigilance Center (HPVC).",
    tags: ["WordPress"],
  },
  {
    id: 14,
    title: "Jk darpan ",
    category: "Wordpress",
    image: "/img/Protfolio_wordpress/jkdarpantv.webp",
    description: "A robust digital platform designed for news media delivery and content broadcasting, ensuring quick and accessible news across devices.",
    tags: ["WordPress", "Media"],
  }
];

const mobileProjects = [
  {
    id: 15,
    title: "PhoneGap Business Circle",
    category: "Mobile",
    images: [
      "/img/Protfolio_mobile/phonegap1.webp", 
      "/img/Protfolio_mobile/phonegap2.webp", 
      "/img/Protfolio_mobile/phonegap3.webp", 
      "/img/Protfolio_mobile/phonegap4.webp"
    ],
    description: "This is an Android application built using PhoneGap technology for creating our own business circle and communicating between that circle. It is a social networking type application where the user can manage his profile, check his progress (steps) and the next steps he has to achieve, join different circles, and communicate with other members.",
    tags: ["Java", "PhoneGap", "HTML/CSS/JQuery", "WCF RESTful", "SQLServer 2008"],
    details: {
      objectives: "Create and manage business circles and communicate with all the members through the application.",
      challenges: "Developing an application whose functionality works seamlessly on both Android and iOS platforms.",
      solution: "To resolve the cross-platform issue we used PhoneGap technology, making 80-90% of the Android code reusable on other platforms such as iOS and Windows."
    }
  },
  {
    id: 16,
    title: "iCare",
    category: "Mobile",
    images: [
      "/img/Protfolio_mobile/icare1.webp", 
      "/img/Protfolio_mobile/icare2.webp", 
      "/img/Protfolio_mobile/icare3.webp", 
      "/img/Protfolio_mobile/icare4.webp"
    ],
    description: "iCare – Safety first! Safety Always!! iCare is an android based application endowing safety features to silently follow your loved ones and help them in case of any exigency. Features include Call history, Last 5 calls, Precise Current location, and Auto Call. Alerts can be instantly received over email or SMS.",
    tags: ["Android", "Core Java", "SQLite"],
    details: {
      objectives: "Tracking and monitoring application providing instant alerts after sending SMS.",
      challenges: "Implementing peer-to-peer communication with no data stored on a central server, ensuring privacy and compliance with legal tracking provisions."
    }
  },
  {
    id: 17,
    title: "Android Apps",
    category: "Mobile",
    images: [
      "/img/Protfolio_mobile/apps1.webp", 
      "/img/Protfolio_mobile/apps2.webp", 
      "/img/Protfolio_mobile/apps3.webp", 
      "/img/Protfolio_mobile/apps4.webp"
    ],
    description: "In this application, users join different ecosystems where they can create learning groups, share learnings, challenge others, and buzz all members. Users receive push notifications for group interactions, likes, comments, and invites.",
    tags: ["Java", "WCF RESTful", "MySQL", "SQLite"],
    details: {
      objectives: "A social networking application for educational or corporate organizations to foster discussion and idea sharing.",
      challenges: "Fetching complete user data on login without freezing the app. All data needed to be fetched initially in the background and stored in a local SQLite database using a single thread.",
      solution: "Applied concurrent data fetching. Basic visual data is loaded first, while background Intent services fetch the remaining data and store it locally. Subsequent requests pull from the local DB instead of pinging the server."
    }
  },
  {
    id: 18,
    title: "Smart Search",
    category: "Mobile",
    image: "/img/Protfolio_mobile/SmartSearch.webp",
    description: " Smart Search  provides a platform to search Contacts, Messages, Audio, Video files, Documents, Applications, and Calendar events. It allows operations directly from search results like sharing, editing, deleting, replying, or uninstalling.",
    tags: ["Android"],
    details: {
      objectives: "Experience the full affluence of instant search operations performed from web, store, and maps directly on the device."
    }
  },
  {
    id: 19,
    title: "SecurePass",
    category: "Mobile",
    image: "/img/Protfolio_mobile/SP.webp",
    description: "Sveltoz Password Manager provides you the most secured and simple mode of protecting and systematizing passwords and other furtive information. Relieve yourself of memorizing credentials for crucial accounts.",
    tags: ["Android"],
    details: {
      objectives: "Provide the most secured and simple mode of protecting and systematizing passwords and personal information."
    }
  },
  {
    id: 20,
    title: "iCareTracker",
    category: "Mobile",
    image: "/img/Protfolio_mobile/icaretracker.webp",
    description: "iCare Tracker is an android based application endowing safety features to silently follow your loved ones. Features include last 10 calls, precise location with live map, and access to the phone's camera and microphone. It operates on a non-invasive tracking model requiring mutual authorization.",
    tags: ["Android"],
    details: {
      objectives: "Tracking and monitoring application with instant alerts and two-way safety verification."
    }
  },
  {
    id: 22,
    title: "NEWSApp",
    category: "Mobile",
    image: "/img/Protfolio_mobile/new.webp",
    description: "Provides news in Marathi from leading newspapers of India. Users get breaking news, daily videos, and updates across politics, sports, business, and entertainment. Features include offline reading and seamless social sharing.",
    tags: ["Android"],
    details: {
      objectives: "Deliver regional news content efficiently with categorized browsing and video integration."
    }
  },
  {
    id: 23,
    title: "Brandzone",
    category: "Mobile",
    image: "/img/Protfolio_mobile/brandzone.webp",
    description: "An application for large format stores retailing their brands. The Admin Panel manages products, customer lists, and reward points. The Mobile App features login, product lists, reward points (Ahlan), favorites, and bilingual support (English and Arabic).",
    tags: ["Angular JS 4", "Laravel API", "PostgreSQL", "Cordova", "Ionic"],
    details: {
      objectives: "Create an ultimate shopping destination app to increase brand worth and fuel future growth."
    }
  },
  {
    id: 24,
    title: "WorksWare ERP",
    category: "Mobile",
    image: "/img/Protfolio_mobile/WorksWareERP.webp",
    description: "ERP application for users managing multiple companies. Features include Field Activity tracking for sales/purchase personnel, Purchase Requisition Approval via mobile alerts, Sales/Purchase Order Approval, and a detailed visual Dashboard.",
    tags: ["Android Studio 3.1", "Android SDK", "SQLite", "Philljay Library"],
    details: {
      objectives: "Provide a single application for multiple companies to handle field-level tasks and order approvals.",
      challenges: "Creating a custom grid view in the mobile application where the user can dynamically change column location and width.",
      solution: "Designed a list view with a horizontal scroll-view. Column names and widths are fetched from the web service and bound to the list view at runtime."
    }
  },
  {
    id: 25,
    title: "Grocery Shop ",
    category: "Mobile",
    image: "/img/Protfolio_mobile/GroceryShopCustomer.webp",
    description: "Allows customers to browse products, apply category filters, manage a cart, and place orders for home delivery or store pickup. Includes features for order tracking, address management, and pre-dispatch cancellations.",
    tags: ["Android"],
    details: {
      objectives: "Develop a seamless shopping experience for customers to buy online and compare prices with nearby shops.",
      challenges: "Accurately displaying and filtering all nearby grocery shops based on user location."
    }
  },
  {
    id: 31,
    title: "Help Bash",
    category: "Mobile",
    image: "/img/Protfolio_mobile/HelpBash.webp",
    description: "HelpBash is your community's On-Demand Hiring service for odd jobs, cleaning, fixing, loading, delivering, and anything you need help with. Users can create a job, name their price, and broadcast it to background-checked providers instantly.",
    tags: ["Cordova", "JavaScript", "Framework7", "HTML/CSS", "PHP API", "MySQL"],
    details: {
      objectives: "Connect users needing odd jobs done with verified community service providers seamlessly."
    }
  }
];

// ==========================================
// 3. COMBINE ALL ARRAYS
// ==========================================
const portfolioItems = [
  ...aiProjects, 
  ...webProjects, 
  ...wordpressProjects, 
  ...mobileProjects
];

// ==========================================
// 4. MAIN COMPONENT
// ==========================================
export default function PortfolioPage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  
  // State for Image Slider
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  // Prevent background scrolling when modal is open and reset slider index
  useEffect(() => {
    if (selectedProject) {
      setCurrentImageIndex(0); // Reset to first image when a new project opens
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    }
  }, [selectedProject]);

  // Filter logic
  const filteredItems = portfolioItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <>
      <Navbar />

      <div className="min-h-screen text-white relative overflow-hidden pt-20">
        <BackgroundFX />
        <ParticleBackground />

        <div className="max-w-[1400px] mx-auto px-6 py-12 relative z-10">
          
          {/* HERO SECTION */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-10"
          >
            <p className="text-[#22c55e] uppercase text-xl tracking-widest mb-4 font-semibold">
              Portfolio
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 ">
              Our Success Stories
            </h1>
            <p className="max-w-3xl mx-auto text-gray-400 leading-relaxed text-lg">
              Explore our diverse range of successful projects. Click on any card to discover 
              how Sveltoz transforms complex challenges into elegant digital solutions.
            </p>
          </motion.div>

          {/* FILTER BAR SECTION */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-16"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`
                  relative px-6 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300
                  ${
                    activeCategory === category
                      ? "bg-[#22c55e] text-black shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                      : "bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 hover:border-[#22c55e]/50 hover:text-white"
                  }
                `}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* PORTFOLIO GRID */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 min-h-[50vh]">
            <AnimatePresence mode="popLayout">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.4 }}
                    onClick={() => setSelectedProject(item)}
                    className="group cursor-pointer flex flex-col items-center h-full"
                  >
                    <div className="
                      w-full 
                      relative 
                      overflow-hidden
                      rounded-3xl 
                      border border-white/10 
                      bg-black/[0.3] 
                      backdrop-blur-md 
                      p-4
                      mb-5
                      transition-all duration-500
                      group-hover:border-[#22c55e]/80
                      group-hover:bg-black/[0.5]
                      group-hover:shadow-[0_0_30px_rgba(34,197,94,0.2)]
                      group-hover:-translate-y-2
                    ">
                     <div className="overflow-hidden rounded-2xl bg-[#0b0f14] aspect-[4/3] flex items-center justify-center relative group/img">
  
  {/* AMBIENT GLOW LAYER: Increased blur, added saturation, and dynamic scale on hover */}
  <img
    src={item.image || (item.images && item.images[0])}
    alt=""
    className="absolute inset-0 w-full h-full object-cover blur-3xl opacity-40 scale-150 saturate-200 pointer-events-none transition-transform duration-1000 group-hover:scale-[1.7]"
  />

  {/* OVERLAY: Smoother gradient to ensure text/buttons remain readable */}
  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f14] via-black/20 to-transparent opacity-50 group-hover:opacity-80 transition-opacity duration-500 z-10" />
  
  {/* MAIN IMAGE: Added heavy drop-shadow for 3D depth, and smoother scale */}
  <img
    src={item.image || (item.images && item.images[0])}
    alt={item.title}
    className="w-[85%] h-[85%] object-contain relative z-10 transition-all duration-700 group-hover:scale-105 drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)]"
    onError={(e) => {
      e.target.src = "https://placehold.co/800x600/0b0f14/22c55e?text=Project+View"; 
    }}
  />
  
  {/* BADGES & BUTTONS */}
  <div className="absolute top-4 left-4 z-20">
    <span className="bg-black/60 backdrop-blur-md border border-white/10 text-[#22c55e] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
      {item.category}
    </span>
  </div>
  
  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
    <span className="bg-[#22c55e] hover:bg-[#1ea34d] text-black font-bold py-2.5 px-7 rounded-full text-sm shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-colors">
      View Details
    </span>
  </div>
</div>
                      
                    </div>

                    <div className="flex flex-col items-center w-full px-2 mt-1">
                      <h3 className="text-center text-gray-200 font-medium text-lg md:text-xl tracking-wide group-hover:text-[#22c55e] transition-colors duration-300">
                        {item.title}
                      </h3>
                      <div className="h-[2px] w-0 bg-[#22c55e] mt-3 rounded-full transition-all duration-500 group-hover:w-16" />
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="col-span-full flex flex-col items-center justify-center py-20"
                >
                  <p className="text-gray-400 text-xl">New projects coming soon in this category!</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* FIXED PROJECT DETAILS MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          >
            <div 
              className="absolute inset-0 bg-black/80 backdrop-blur-xl"
              onClick={() => setSelectedProject(null)}
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-h-[90vh] max-w-5xl bg-[#0b0f14] border border-[#22c55e]/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(34,197,94,0.15)] z-10 flex flex-col md:flex-row"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 md:top-4 md:right-4 z-[60] p-2 bg-black/50 hover:bg-[#22c55e] text-gray-300 hover:text-black rounded-full transition-colors duration-300 backdrop-blur-md"
              >
                <X size={24} />
              </button>

             
             {/* IMAGE SLIDER CONTAINER */}
<div className="w-full md:w-3/5 h-[250px] md:h-auto md:min-h-[500px] shrink-0 bg-[#06090c] relative flex items-center justify-center p-6 md:p-12 overflow-hidden group/slider">
  
  {(() => {
    const images = selectedProject.images || [selectedProject.image];
    const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % images.length);
    const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);

    return (
      <>
        {/* MODAL AMBIENT GLOW BACKGROUND */}
        <img
          src={images[currentImageIndex]}
          alt=""
          className="absolute inset-0 w-full h-full object-cover blur-3xl opacity-30 scale-125 saturate-150 pointer-events-none transition-all duration-700"
        />
        <div className="absolute inset-0 bg-black/40 z-0" />

        <AnimatePresence mode="wait">
          <motion.img
            key={currentImageIndex}
            // Made the animation slightly smoother (scaling instead of just sliding)
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            src={images[currentImageIndex]}
            alt={`${selectedProject.title} View ${currentImageIndex + 1}`}
            // REMOVED: border and border-white/5 classes to eliminate the unwanted outline
            className="w-full h-full max-h-[200px] md:max-h-[70vh] object-contain rounded-xl relative z-10 drop-shadow-[0_20px_35px_rgba(0,0,0,0.7)]"
            
          />
        </AnimatePresence>

        {/* Render Slider Controls only if there's more than 1 image */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-3 md:left-6 p-3 bg-black/60 hover:bg-[#22c55e] text-white hover:text-black rounded-full backdrop-blur-md opacity-0 group-hover/slider:opacity-100 transition-all duration-300 z-20 border border-white/10 hover:border-transparent"
            >
              <ChevronLeft size={24} />
            </button>
            
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-3 md:right-6 p-3 bg-black/60 hover:bg-[#22c55e] text-white hover:text-black rounded-full backdrop-blur-md opacity-0 group-hover/slider:opacity-100 transition-all duration-300 z-20 border border-white/10 hover:border-transparent"
            >
              <ChevronRight size={24} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(idx); }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentImageIndex === idx ? "bg-[#22c55e] w-6 shadow-[0_0_10px_rgba(34,197,94,0.8)]" : "bg-white/50 hover:bg-white w-2"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </>
    );
  })()}
</div>

              <div className="w-full md:w-2/5 p-5 md:p-8 flex flex-col justify-start overflow-y-auto custom-scrollbar flex-1 pb-8">
                <div className="mb-2 text-[#22c55e] font-semibold tracking-widest text-sm uppercase">
                  {selectedProject.category}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 ">
                  {selectedProject.title}
                </h2>
                
                <div className="w-16 h-1 bg-[#22c55e] mb-6 rounded-full shrink-0" />
                
                <p className="text-gray-300 text-base leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                {/* DYNAMIC DETAILS RENDERER */}
                {selectedProject.details && (
                  <div className="mb-8 space-y-4">
                    {selectedProject.details.objectives && (
                      <div>
                        <h5 className="text-[#22c55e] text-xs uppercase tracking-widest font-semibold mb-1">Objectives</h5>
                        <p className="text-sm text-gray-400">{selectedProject.details.objectives}</p>
                      </div>
                    )}
                    {selectedProject.details.challenges && (
                      <div>
                        <h5 className="text-[#22c55e] text-xs uppercase tracking-widest font-semibold mb-1">Challenges</h5>
                        <p className="text-sm text-gray-400">{selectedProject.details.challenges}</p>
                      </div>
                    )}
                    {selectedProject.details.solution && (
                      <div>
                        <h5 className="text-[#22c55e] text-xs uppercase tracking-widest font-semibold mb-1">Solution</h5>
                        <p className="text-sm text-gray-400">{selectedProject.details.solution}</p>
                      </div>
                    )}
                  </div>
                )}

                <div className={`${!selectedProject.details && "mt-auto"}`}>
                  <h4 className="text-sm text-gray-500 uppercase tracking-widest mb-3 font-semibold">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="px-3 py-1 bg-[#22c55e]/10 border border-[#22c55e]/30 text-[#22c55e] rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}