import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from 'motion/react';
import performanceImage from '../assets/images/tesla_performance_1780136575488.png';

function AnimatedMetric({ title, value, max, suffix, decimals = 0, delay = 0 }: { title: string, value: number, max: number, suffix: string, decimals?: number, delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 40,
    mass: 1,
  });

  useEffect(() => {
    if (inView) {
      const timeout = setTimeout(() => {
        motionValue.set(value);
      }, delay * 1000);
      return () => clearTimeout(timeout);
    }
  }, [inView, value, motionValue, delay]);

  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (textRef.current) {
        textRef.current.textContent = latest.toFixed(decimals);
      }
    });
  }, [springValue, decimals]);

  // SVG parameters
  const r = 56;
  const circumference = 2 * Math.PI * r;
  const animatedDashoffset = useTransform(springValue, v => circumference - (v / max) * circumference);
  const glowOpacity = useTransform(springValue, [0, max], [0, 0.4]);

  return (
    <div ref={ref} className="flex flex-col items-center group">
      <div className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center">
        {/* Neon Glow underlay */}
        <motion.div 
           className="absolute inset-4 rounded-full blur-[20px] bg-blue-500 transition-opacity duration-500 group-hover:opacity-60"
           style={{ opacity: glowOpacity }}
        />
        <svg className="w-full h-full -rotate-90 relative z-10" viewBox="0 0 128 128">
          <circle cx="64" cy="64" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
          <motion.circle 
            cx="64" 
            cy="64" 
            r={r} 
            fill="none" 
            stroke="#60A5FA" 
            strokeWidth="3" 
            strokeDasharray={circumference}
            style={{ strokeDashoffset: animatedDashoffset }}
            strokeLinecap="round"
            className="drop-shadow-[0_0_12px_rgba(96,165,250,0.8)] transition-all duration-300"
            initial={{ strokeDashoffset: circumference }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="text-2xl md:text-3xl font-light tracking-tight flex items-baseline text-white">
            <span ref={textRef}>0</span>
            <span className="text-xs ml-1 text-gray-400 font-medium">{suffix}</span>
          </div>
        </div>
      </div>
      <div className="mt-6 text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold group-hover:text-blue-400 transition-colors">{title}</div>
    </div>
  );
}

export function Performance() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(textRef, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section id="Performance" ref={containerRef} className="relative h-[120vh] w-full overflow-hidden bg-black flex items-center justify-center">
      <motion.div 
        style={{ scale, y }}
        className="absolute inset-0 w-full h-full transform-gpu"
      >
        <img 
          src={performanceImage} 
          alt="Tesla Model S Performance" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col justify-end h-full pb-32" ref={textRef}>
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          <div className="flex flex-col lg:flex-row justify-between lg:items-end w-full gap-16">
            <div className="max-w-xl">
              <h2 className="text-5xl md:text-7xl font-light tracking-tight mb-6">Plaid</h2>
              <p className="text-xl md:text-2xl font-medium text-gray-400 mb-8">
                Beyond Ludicrous. The quickest accelerating car in production today.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-8 lg:gap-12 pb-4">
              <AnimatedMetric title="0-100 km/h" value={2.1} max={5} suffix="s" decimals={1} delay={0.2} />
              <AnimatedMetric title="Battery Range" value={600} max={800} suffix="km" decimals={0} delay={0.4} />
              <AnimatedMetric title="Top Speed" value={322} max={400} suffix="km/h" decimals={0} delay={0.6} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
