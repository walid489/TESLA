import React, { useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'motion/react';
import { BatteryCharging, Cpu, Zap, Eye } from 'lucide-react';

const features = [
  {
    icon: <Eye className="w-6 h-6" />,
    title: "Autopilot System",
    description: "Advanced safety and convenience features designed to assist you with the most burdensome parts of driving."
  },
  {
    icon: <BatteryCharging className="w-6 h-6" />,
    title: "Long Range Battery",
    description: "Go anywhere with up to 396 miles of estimated range on a single charge and access to the global Supercharger network."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Fast Acceleration",
    description: "With the quickest acceleration of any vehicle in production, Model S Plaid can go from 0-60 mph in just 1.99 seconds."
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "AI Smart Driving",
    description: "Powered by Tesla's custom-designed AI processors, enabling powerful real-time environment processing for Full Self-Driving capabilities."
  }
];

function FeatureCard({ feature, delay, isInView }: { key?: React.Key, feature: any, delay: number, isInView: boolean }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 1.2, delay: delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{
          scale: 1.05,
          y: -10,
        }}
        className="group relative h-full flex flex-col p-8 border border-white/10 rounded-2xl bg-white/[0.02] shadow-[0_0_0_rgba(0,0,0,0)] transition-all duration-300 hover:border-blue-500/40 hover:bg-white/[0.04] hover:shadow-[0_20px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(59,130,246,0.2)]"
      >
        <div style={{ transform: "translateZ(40px)" }} className="relative z-10 flex-1 flex flex-col">
          <div className="mb-6 text-gray-400 group-hover:text-blue-400 transition-colors duration-300 drop-shadow-[0_0_8px_rgba(59,130,246,0)] group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]">
            {feature.icon}
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-1 group-hover:text-blue-400/50 transition-colors">Feature</p>
          <h3 className="text-sm font-semibold uppercase mb-3 group-hover:text-white transition-colors">{feature.title}</h3>
          <p className="text-xs text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
            {feature.description}
          </p>
        </div>
        
        {/* Glow effect on hover */}
        <div style={{ transform: "translateZ(10px)" }} className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/5 rounded-2xl transition-colors duration-300 blur-xl pointer-events-none" />
      </motion.div>
    </motion.div>
  );
}

export function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="Features" className="py-32 bg-black text-white px-6 w-full relative z-20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center md:text-left mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">Beyond Boundaries</h2>
          <p className="text-gray-400 text-lg max-w-2xl md:mx-0 mx-auto">
            Experience the future of automotive engineering. Uncompromised efficiency, safety, and ultimate performance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 perspective-[1200px]">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} feature={feature} delay={idx * 0.1 + 0.2} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
