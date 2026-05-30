import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import bgImage from '../assets/images/tesla_hero_studio_1780136558880.png';

function OrderButton() {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newRipple = { x, y, id: Date.now() };

    setRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  };

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ 
        scale: 1.05, 
        boxShadow: "0 0 40px 0 rgba(255, 255, 255, 0.4)",
        backgroundColor: "rgba(255, 255, 255, 1)"
      }}
      whileTap={{ scale: 0.96 }}
      className="relative overflow-hidden px-14 py-4 rounded bg-white/90 text-black text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 group cursor-pointer"
    >
      <span className="relative z-10 group-hover:text-black">Order Now</span>
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ top: r.y, left: r.x, opacity: 0.6, scale: 0, x: "-50%", y: "-50%", position: "absolute" }}
            animate={{ opacity: 0, scale: 4 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-black/20 rounded-full w-32 h-32 pointer-events-none z-0"
          />
        ))}
      </AnimatePresence>
    </motion.button>
  );
}

export function CTA() {
  return (
    <section id="Order" className="relative min-h-[90vh] bg-black overflow-hidden flex flex-col justify-between">
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <img 
          src={bgImage} 
          alt="Model S Background" 
          className="w-full h-full object-cover opacity-60 blur-[12px] scale-110"
          referrerPolicy="no-referrer"
        />
        {/* Dark overlays for mood */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/90" />
        <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay" />
      </div>

      <div className="relative z-10 flex-grow flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight mb-12 text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
            Experience the Future Today
          </h2>
          
          <OrderButton />
        </motion.div>
      </div>
      
      <footer className="relative z-10 border-t border-white/10 pt-10 pb-8 text-center text-[10px] font-semibold text-gray-500 uppercase tracking-[0.2em] flex flex-col gap-4 bg-black/40 backdrop-blur-md">
        <div className="flex justify-center gap-8">
          <a href="#" className="hover:text-white transition-colors">Tesla © 2026</a>
          <a href="#" className="hover:text-white transition-colors">Privacy & Legal</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </footer>
    </section>
  );
}
