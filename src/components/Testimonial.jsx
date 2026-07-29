"use client";

import { motion } from "framer-motion";
import { IconQuote, IconStarFilled } from "@tabler/icons-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Operations Director",
    company: "AimNext Realty",
    image: "https://placehold.co/150x150/1a1a1a/22c55e?text=SJ",
    quote: "Sveltoz completely transformed our digital presence. Their team understood our real estate needs perfectly and delivered a platform that is both beautiful and highly functional. The Google Sheets integration was a game-changer.",
    rating: 5,
  },
  {
    id: 2,
    name: "David Chen",
    role: "Founder",
    company: "Freshlybloom",
    image: "https://placehold.co/150x150/1a1a1a/22c55e?text=DC",
    quote: "Building an e-commerce platform from scratch is daunting, but Sveltoz made the process seamless. Their expertise in WooCommerce and modern web design resulted in a massive increase in our bulk orders.",
    rating: 5,
  },
  {
    id: 3,
    name: "Michael Thompson",
    role: "Board Member",
    company: "Players Against Hate",
    image: "https://placehold.co/150x150/1a1a1a/22c55e?text=MT",
    quote: "Working with Sveltoz was an incredible experience. They brought our charity's vision to life with empathy and technical excellence. The website has significantly boosted our awareness campaigns.",
    rating: 5,
  },
];

export default function Testimonial() {
  return (
    <section className="py-24 relative z-10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#22c55e] uppercase text-sm tracking-[0.3em] mb-3 font-semibold">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-['Orbitron']">
            What Our Clients Say
          </h2>
          <div className="h-1 w-24 bg-[#22c55e] mx-auto mt-6 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.5)]" />
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="
                group relative flex flex-col justify-between 
                rounded-3xl border border-white/10 
                bg-black/[0.3] backdrop-blur-md 
                p-8 md:p-10
                transition-all duration-500
                hover:border-[#22c55e]/50
                hover:bg-black/[0.5]
                hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]
                hover:-translate-y-2
              "
            >
              {/* Background Quote Icon */}
              <div className="absolute top-6 right-6 text-white/5 transition-colors duration-500 group-hover:text-[#22c55e]/10 z-0">
                <IconQuote size={80} stroke={1} />
              </div>

              <div className="relative z-10">
                {/* Rating Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <IconStarFilled key={i} size={18} className="text-[#22c55e]" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-gray-300 leading-relaxed mb-8 italic">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Client Info */}
              <div className="flex items-center gap-4 relative z-10 pt-6 border-t border-white/10">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-transparent group-hover:border-[#22c55e] transition-colors duration-300">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg group-hover:text-[#22c55e] transition-colors duration-300">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {testimonial.role} <span className="text-[#22c55e]/70">@</span> {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}