import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, MotionValue } from 'motion/react';
import interiorImage from '../assets/images/tesla_interior_1780136592534.png';
import { Plus } from 'lucide-react';

function Hotspot({ x, y, title, description, isLeft = false, inverseScale }: { x: string, y: string, title: string, description: string, isLeft?: boolean, inverseScale: MotionValue<number> }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      className="absolute z-20" 
      style={{ top: y, left: x, scale: inverseScale }}
      onMouseEnter={() => setIsOpen(true)} 
      onMouseLeave={() => setIsOpen(false)}
    >
      <div className="relative -ml-4 -mt-4">
        <button className="relative w-8 h-8 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/30 text-white hover:bg-white/40 transition-colors z-10 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/50">
          <span className="absolute inset-0 rounded-full animate-ping bg-blue-400/40 opacity-0 group-hover:opacity-100 transition-opacity"></span>
          <Plus className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: isLeft ? -10 : 10, filter: 'blur(10px)' }}
              animate={{ opacity: 1, x: isLeft ? -20 : 20, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: isLeft ? -10 : 10, filter: 'blur(5px)' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`absolute top-1/2 -translate-y-1/2 ${isLeft ? 'right-full' : 'left-full'} w-64 p-5 rounded-xl bg-black/80 backdrop-blur-xl border border-white/10`}
            >
              <p className="text-[10px] uppercase tracking-[0.2em] text-blue-400 mb-1">Highlight</p>
              <h4 className="text-sm font-semibold text-white mb-2 uppercase tracking-wide">{title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{description}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function Interior() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Main image zooms in on scroll
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.8]);
  // Hotspots inversely scale to stay the same visual size
  const inverseScale = useTransform(scrollYProgress, [0, 1], [1, 0.55]); 
  // Slight pan down to keep focus on dashboard
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  // Overlay text fades out
  const opacityText = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const blurText = useTransform(scrollYProgress, [0, 0.3], ["blur(0px)", "blur(10px)"]);
  const yText = useTransform(scrollYProgress, [0, 0.3], ["0px", "-40px"]);

  return (
    <section id="Interior" ref={containerRef} className="relative h-[200vh] bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        <motion.div 
          style={{ scale, y }}
          className="absolute inset-0 w-full h-full transform-gpu origin-center"
        >
          <img 
            src={interiorImage} 
            alt="Tesla Model S Interior"
            className="w-full h-full object-cover opacity-70"
            referrerPolicy="no-referrer"
          />
          {/* Soft lighting overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_black_100%)] opacity-60 pointer-events-none" />

          {/* Interactive Hotspots */}
          <div className="absolute inset-0 z-20">
             <Hotspot 
               x="32%" 
               y="60%" 
               title="Yoke Steering" 
               description="A bold new approach provides an unobstructed view of the road and dashboard, offering total command."
               isLeft={true}
               inverseScale={inverseScale}
             />
             <Hotspot 
               x="52%" 
               y="55%" 
               title="Cinematic Display" 
               description="17-inch touchscreen with 2200x1300 resolution, ultra-bright colors, and immersive responsiveness."
               inverseScale={inverseScale}
             />
             <Hotspot 
               x="75%" 
               y="70%" 
               title="Ventilated Seats" 
               description="Premium vegan interior with standard tri-zone climate control and hospital-grade HEPA filtration."
               inverseScale={inverseScale}
             />
          </div>
        </motion.div>

        {/* Cinematic Title Overlay */}
        <motion.div 
          style={{ opacity: opacityText, filter: blurText, y: yText }}
          className="absolute top-24 md:top-32 left-0 right-0 z-30 flex flex-col items-center text-center pointer-events-none px-6"
        >
          <h2 className="text-4xl md:text-6xl tracking-tight font-light text-white mb-4 uppercase drop-shadow-[0_0_20px_rgba(0,0,0,0.8)]">
            Interior of the Future
          </h2>
          <p className="text-xs md:text-sm text-gray-400 font-medium tracking-[0.25em] uppercase drop-shadow-md">
            Minimalist • Cinematic • Premium
          </p>
        </motion.div>
      </div>
    </section>
  );
}
