import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import carImage from '../assets/images/tesla_3d_car_1780136916593.png';

export function Hero() {
  const { scrollY } = useScroll();
  
  // Smooth scroll for cinematic feel
  const smoothY = useSpring(scrollY, {
    stiffness: 40,
    damping: 15,
    mass: 0.2,
  });

  // Background Parallax
  const bgY = useTransform(smoothY, [0, 1000], [0, 400]);

  // Text Fade & Move
  const textOpacity = useTransform(smoothY, [0, 400], [1, 0]);
  const textY = useTransform(smoothY, [0, 400], [0, -100]);
  const textBlur = useTransform(smoothY, [0, 400], ["blur(0px)", "blur(10px)"]);

  // Car Zoom & Rotate
  const carScale = useTransform(smoothY, [0, 800], [1, 1.3]);
  const carRotate = useTransform(smoothY, [0, 800], [0, 5]);
  const carY = useTransform(smoothY, [0, 800], [0, 100]);

  const [particles, setParticles] = useState<{id: number, left: string, top: string, duration: number, delay: number}[]>([]);

  useEffect(() => {
    // Generate particles only on client to avoid hydration mismatch, though we aren't doing SSR, it's safe.
    const newParticles = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  return (
    <section id="ModelS" className="relative min-h-screen w-full overflow-hidden bg-black flex flex-col items-center justify-center pt-24 pb-32">
      {/* Parallax Background */}
      <motion.div 
        className="absolute inset-0 z-0 origin-center"
        style={{ y: bgY }}
      >
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black" />

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map(p => (
          <motion.div
            key={p.id}
            className="absolute w-1 h-1 bg-blue-400 rounded-full blur-[1px]"
            initial={{ left: p.left, top: p.top, opacity: 0 }}
            animate={{
              y: [0, -150],
              opacity: [0, 0.8, 0]
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
        </div>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 w-full max-w-7xl">
        <motion.div style={{ opacity: textOpacity, y: textY, filter: textBlur }} className="flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight mb-2"
          >
            Tesla Model S
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl font-medium text-blue-400/80 tracking-wide uppercase"
          >
            Future of Electric Driving
          </motion.p>
        </motion.div>

        {/* 3D Car Showcase */}
        <motion.div 
          className="relative mt-16 w-full max-w-5xl origin-center"
          style={{ scale: carScale, rotateZ: carRotate, y: carY }}
        >
          <motion.div
            className="relative w-full"
            animate={{ y: [-15, 10, -15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
          {/* Soft cinematic lighting behind car */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-1/2 bg-blue-500/20 blur-[100px] rounded-full pointer-events-none" />

          <motion.img 
            src={carImage}
            className="w-full h-auto mix-blend-lighten relative z-10"
            alt="3D Tesla Model S Floating"
            animate={{ rotateY: [-2, 2, -2], rotateX: [-1, 1, -1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            referrerPolicy="no-referrer"
          />
          
          {/* Reflection and shadow under car */}
          <motion.div 
            className="absolute -bottom-8 left-[10%] right-[10%] h-12 bg-black/80 blur-2xl rounded-[100%] shadow-[0_0_50px_rgba(0,0,0,0.8)]"
            animate={{
              scale: [0.95, 1.05, 0.95],
              opacity: [0.4, 0.8, 0.4]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Lighter shadow core for reflection effect */}
           <motion.div 
            className="absolute -bottom-4 left-[25%] right-[25%] h-6 bg-blue-900/40 blur-xl rounded-[100%]"
            animate={{
              scale: [0.95, 1.05, 0.95],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-0 w-full flex flex-col items-center gap-4 text-xs tracking-widest text-white/50 uppercase p-8 md:p-12 border-t border-white/10 bg-black/40 backdrop-blur-md z-20"
      >
        <div className="flex items-center gap-8 px-6 md:px-0">
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-light tracking-tight mb-1">396<span className="text-lg ml-1">mi</span></div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-1">Range (est.)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-light tracking-tight mb-1">1.99<span className="text-lg ml-1">s</span></div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-1">0-60 mph</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-light tracking-tight mb-1">200<span className="text-lg ml-1">mph</span></div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-1">Top Speed</div>
          </div>
          <div className="text-center hidden md:block">
            <div className="text-2xl md:text-3xl font-light tracking-tight mb-1">1,020<span className="text-lg ml-1">hp</span></div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-1">Peak Power</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
