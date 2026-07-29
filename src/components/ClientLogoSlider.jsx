"use client";

import { motion } from "framer-motion";

export default function ClientLogoSlider() {
  // Replace these image paths with your actual client logo paths in the public folder
  const clients = [
    { id: 1, name: "Client 1", logo: "/img/client-1.png" },
    { id: 2, name: "Client 2", logo: "/img/client-2.png" },
    { id: 3, name: "Client 3", logo: "/img/client-3.png" },
    { id: 4, name: "Client 4", logo: "/img/client-4.png" },
    { id: 5, name: "Client 5", logo: "/img/client-5.png" },
    { id: 6, name: "Client 6", logo: "/img/client-6.png" },
  ];

  // We duplicate the array to create a seamless infinite scrolling loop
  const duplicatedClients = [...clients, ...clients];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[#22c55e] uppercase text-sm tracking-[0.3em] mb-3 font-semibold">
            Trusted By
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-['Orbitron']">
            Our Esteemed Clients
          </h2>
        </motion.div>
      </div>

      {/* Slider Container */}
      <div className="relative w-full flex items-center overflow-hidden">
        {/* Left & Right Gradient Masks (to blend the edges smoothly into the background) */}
        <div className="absolute left-0 top-0 w-24 md:w-40 h-full bg-gradient-to-r from-[#020404] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 w-24 md:w-40 h-full bg-gradient-to-l from-[#020404] to-transparent z-10 pointer-events-none" />

        {/* Scrolling Track */}
        <motion.div
          className="flex gap-8 md:gap-12 w-max"
          // Animates from 0 to -50% of its width continuously
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 25, // Adjust this value to make it faster or slower
            repeat: Infinity,
          }}
        >
          {duplicatedClients.map((client, index) => (
            <div
              key={index}
              className="
                flex-shrink-0 
                w-[180px] h-[100px] md:w-[220px] md:h-[120px] 
                flex items-center justify-center 
                rounded-2xl 
                border border-white/10 
                bg-black/[0.2] 
                backdrop-blur-md 
                p-6
                group
                transition-all duration-300
                hover:border-[#22c55e]/50
                hover:bg-black/[0.4]
                hover:shadow-[0_0_20px_rgba(34,197,94,0.1)]
              "
            >
              <img
                src={client.logo}
                alt={client.name}
                // Grayscale by default, full color on hover (premium look)
                className="max-w-full max-h-full object-contain grayscale opacity-60 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                onError={(e) => {
                  // Fallback if image isn't loaded yet
                  e.target.src = `https://placehold.co/200x100/1a1a1a/22c55e?text=${client.name}`;
                }}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}