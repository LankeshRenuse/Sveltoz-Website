"use client";
import { X, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { name: "home", type: "section" },
  { 
    name: "about", 
    type: "section",
    subItems: [
      { name: "story", label: "our story", num: "01", type: "section" }
    ]
  },
  { name: "vision", type: "section" },
  { name: "mission", type: "section" },
  { name: "culture", type: "section" },
  { name: "services", type: "section" },
  { name: "portfolio", type: "page", path: "/portfolio" },
  { name: "careers", type: "page", path: "/careers" },
  { name: "contact", type: "section" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/careers") {
      setActive("careers");
      return;
    }

    if (location.pathname === "/portfolio") {
      setActive("portfolio");
      return;
    }

    if (location.pathname === "/") {
      if (location.hash) {
        setActive(location.hash.replace("#", ""));
        return;
      }

      setActive("home");
    }
  }, [location.pathname, location.hash]);

  // ACTIVE PAGE
  useEffect(() => {
    if (location.pathname !== "/") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
            window.history.replaceState(
              null,
              "",
              `#${entry.target.id}`,
            );
          }
        });
      },
      {
        root: null,
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      },
    );

    const observedElements = new Set();

    const observeAvailableSections = () => {
      const observeItem = (item) => {
        if (item.type === "section") {
          const element = document.getElementById(item.name);
          if (element && !observedElements.has(element)) {
            observedElements.add(element);
            observer.observe(element);
          }
        }
        if (item.subItems) {
          item.subItems.forEach(observeItem);
        }
      };

      navItems.forEach(observeItem);
    };

    observeAvailableSections();

    const mutationObserver = new MutationObserver(() => {
      observeAvailableSections();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [location.pathname]);

  const goToSection = (name) => {
    if (location.pathname === "/") {
      const element = document.getElementById(name);
      
      if (element) {
        // Check if device is mobile (using the xl breakpoint of 1280px)
        const isMobile = window.innerWidth < 1280;
        
        if (isMobile) {
          // Add an offset to push the scroll higher up on mobile
          const headerOffset = 100; // Adjust this number if you need it even higher
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - headerOffset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        } else {
          // Keep default behavior for Desktop/PC
          element.scrollIntoView({
            behavior: "smooth",
          });
        }
      }

      window.history.replaceState(null, "", `#${name}`);
      setActive(name);
    } else {
      navigate(`/#${name}`);
      setActive(name);
    }

    setOpen(false);
  };

  const handleSubmenuToggle = (name) => {
    setOpenSubmenu(openSubmenu === name ? "" : name);
  };

  const logoSrcSet =
    "/img/logo-480.webp 480w, /img/logo-768.webp 768w";

  // MOBILE MENU ANIMATION
  const menuVars = {
    initial: { x: "100%" },
    animate: {
      x: 0,
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    exit: {
      x: "100%",
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const containerVars = {
    initial: {
      transition: {
        staggerChildren: 0.09,
        staggerDirection: -1,
      },
    },
    open: {
      transition: {
        delayChildren: 0.1,
        staggerChildren: 0.07,
        staggerDirection: 1,
      },
    },
  };

  const linkVars = {
    initial: {
      opacity: 0,
      x: 20,
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
      },
    },
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="fixed top-0 left-0 w-full z-50 bg-[#020404]/90 xl:bg-black/70 backdrop-blur-sm border-b border-[#22c55e]/20"
      >
        <div className="flex justify-between items-center px-6 xl:px-8 py-4 max-w-8xl mx-auto">
          {/* LOGO */}
          <button
            type="button"
            onClick={() => goToSection("home")}
            className="z-50 relative flex items-center"
          >
            <img
              src="/img/logo-480.webp"
              srcSet={logoSrcSet}
              alt="logo"
              sizes="60px"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-11 w-auto object-contain scale-[1.33]"
            />
          </button>
          
          {/* DESKTOP MENU */}
          <div className="hidden xl:flex space-x-2 text-white text-sm items-center">
            {navItems.map((item) =>
              item.type === "section" ? (
                <div key={item.name} className="relative group">
                  <motion.a
                    href={`#${item.name}`}
                    whileHover={{ y: -2 }}
                    onClick={(e) => {
                      e.preventDefault();
                      goToSection(item.name);
                    }}
                    className={`relative px-2 py-1 uppercase transition-colors duration-300 flex items-center gap-1 ${
                      active === item.name || (item.subItems && item.subItems.some(sub => active === sub.name))
                        ? "text-[#22c55e]"
                        : "hover:text-[#22c55e]"
                    }`}
                  >
                    {item.name}

                    {/* Animated Chevron for subitems */}
                    {item.subItems && (
                      <ChevronDown 
                        size={14} 
                        className="transition-transform duration-300 group-hover:-rotate-180" 
                      />
                    )}

                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={{
                        scaleX: active === item.name ? 1 : 0,
                        opacity: active === item.name ? 1 : 0,
                      }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="absolute left-0 right-0 -bottom-1 h-[2px] origin-left bg-[#22c55e]"
                    />
                  </motion.a>

                  {/* DESKTOP SUBMENU */}
                  {item.subItems && (
                    <div className="absolute left-0 top-full pt-3 hidden group-hover:block z-50">
                      <div className="bg-[#050705] border border-[#22c55e] rounded-xl w-[150px] flex flex-col shadow-[0_4px_15px_rgba(34,197,94,0.15)] overflow-hidden">
                        {item.subItems.map((sub, idx) => (
                          <button
                            key={sub.name}
                            onClick={(e) => {
                              e.preventDefault();
                              goToSection(sub.name);
                            }}
                            className={`flex items-center justify-between w-full px-4 py-2.5 transition-colors duration-300 group/sub ${
                              active === sub.name
                                ? "bg-[#22c55e]/15 text-white"
                                : "text-white/90 hover:text-white hover:bg-white/10"
                            }`}
                          >
                            <span className="font-bold tracking-wide uppercase text-xs">
                              {sub.label || sub.name}
                            </span>
                            <span className="text-[#22c55e] text-[10px] font-bold font-['Orbitron'] opacity-80 group-hover/sub:opacity-100 transition-opacity">
                              {sub.num || `0${idx + 1}`}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <motion.button
                  key={item.name}
                  whileHover={{ y: -2 }}
                  onClick={() => {
                    navigate(item.path);
                    setActive(item.name);
                  }}
                  className={`relative px-2 py-1 uppercase transition-colors duration-300 ${
                    active === item.name
                      ? "text-[#22c55e]"
                      : "hover:text-[#22c55e]"
                  }`}
                >
                  {item.name}
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      scaleX: active === item.name ? 1 : 0,
                      opacity: active === item.name ? 1 : 0,
                    }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="absolute left-0 right-0 -bottom-1 h-[2px] origin-left bg-[#22c55e]"
                  />
                </motion.button>
              ),
            )}
          </div>{" "}
          
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setOpen(!open)}
            className="xl:hidden flex flex-col justify-center items-center gap-[5px] w-10 h-10 p-2 z-[60]"
          >
            <motion.span
              animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="w-5 h-[2px] bg-[#22c55e] rounded-full"
            />

            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              className="w-5 h-[2px] bg-[#22c55e] rounded-full"
            />

            <motion.span
              animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="w-5 h-[2px] bg-[#22c55e] rounded-full"
            />
          </motion.button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <>
            {/* OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
            />

            {/* DRAWER */}
            <motion.div
              variants={menuVars}
              initial="initial"
              animate="animate"
              exit="exit"
              className="fixed top-0 right-0 h-full w-[250px] bg-[#020404]/95 backdrop-blur-2xl text-[#EFFFFA] z-50 shadow-[-10px_0_30px_rgba(34,197,94,0.1)] border-l border-[#22c55e]/20 flex flex-col"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="absolute top-2 right-4 z-10 p-2 text-[#22c55e] hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 right-[-80px] w-52 h-52 bg-[#22c55e]/15 blur-[90px] rounded-full" />
                <div className="absolute bottom-20 left-[-60px] w-40 h-40 bg-[#22c55e]/10 blur-[70px] rounded-full" />
              </div>

              <div className="h-16 w-full border-b border-transparent"></div> {/* Top Spacer */}

              <motion.div
                variants={containerVars}
                initial="initial"
                animate="open"
                exit="initial"
                className="flex flex-col gap-2 px-8 py-4 text-[13px] tracking-wider h-full overflow-y-auto custom-scrollbar"
              >
                {navItems.map((item) => (
                  <div key={item.name} className="overflow-hidden w-full">
                    {item.type === "section" ? (
                      <div className="flex flex-col w-full">
                        {/* MOBILE ACCORDION SPLIT BUTTONS */}
                        {item.subItems ? (
                          <>
                            <motion.div variants={linkVars} className="flex items-center justify-between w-full">
                              <button
                                onClick={() => {
                                  goToSection(item.name);
                                }}
                                className={`py-3 text-left font-bold transition-colors uppercase flex-grow ${
                                  active === item.name || openSubmenu === item.name
                                    ? "text-[#22c55e]"
                                    : "text-white hover:text-[#22c55e]"
                                }`}
                              >
                                {item.name}
                              </button>
                              
                              <button
                                onClick={() => handleSubmenuToggle(item.name)}
                                className={`py-3 pl-4 pr-1 flex items-center justify-center transition-colors ${
                                  openSubmenu === item.name
                                    ? "text-[#22c55e]"
                                    : "text-white/70 hover:text-[#22c55e]"
                                }`}
                              >
                                <ChevronDown 
                                  size={16} 
                                  className={`transition-transform duration-300 ${
                                    openSubmenu === item.name ? "-rotate-180" : ""
                                  }`} 
                                />
                              </button>
                            </motion.div>

                            {/* MOBILE ACCORDION CONTENT */}
                            <AnimatePresence>
                              {openSubmenu === item.name && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="flex flex-col w-full overflow-hidden"
                                >
                                  {item.subItems.map((sub) => (
                                    <button
                                      key={sub.name}
                                      onClick={() => {
                                        goToSection(sub.name);
                                      }}
                                      className={`block w-full py-2.5 pl-6 text-left font-bold transition-colors uppercase ${
                                        active === sub.name
                                          ? "text-[#22c55e]"
                                          : "text-white/70 hover:text-white"
                                      }`}
                                    >
                                      - {sub.label || sub.name}
                                    </button>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </>
                        ) : (
                          // STANDARD MOBILE MENU ITEM
                          <motion.button
                            variants={linkVars}
                            onClick={() => {
                              goToSection(item.name);
                            }}
                            className={`block w-full py-3 text-left font-bold transition-colors uppercase ${
                              active === item.name
                                ? "text-[#22c55e]"
                                : "text-white hover:text-[#22c55e]"
                            }`}
                          >
                            {item.name}
                          </motion.button>
                        )}
                      </div>
                    ) : (
                      // PAGE LINKS
                      <motion.button
                        variants={linkVars}
                        onClick={() => {
                          setOpen(false);
                          navigate(item.path);
                          setActive(item.name);
                        }}
                        className={`block w-full py-3 text-left font-bold transition-colors uppercase ${
                          active === item.name
                            ? "text-[#22c55e]"
                            : "text-white hover:text-[#22c55e]"
                        }`}
                      >
                        {item.name}
                      </motion.button>
                    )}
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}