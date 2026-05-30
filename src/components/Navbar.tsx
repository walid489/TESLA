import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 mix-blend-difference">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl font-bold tracking-[0.3em] uppercase"
          >
            Tesla
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:flex items-center gap-12 text-xs font-semibold tracking-widest uppercase text-gray-400"
          >
            <a href="#ModelS" className="text-white border-b border-white pb-1">Model S</a>
            <a href="#Features" className="hover:text-white transition-colors">Features</a>
            <a href="#Performance" className="hover:text-white transition-colors">Performance</a>
            <a href="#Interior" className="hover:text-white transition-colors">Interior</a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-6"
          >
            <a href="#Order" className="hidden md:block text-xs font-semibold tracking-widest uppercase text-gray-400 hover:text-white transition-colors">
              Order Now
            </a>
            <button 
              className="md:hidden text-white"
              onClick={() => setIsOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </motion.div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center"
          >
            <button 
              className="absolute top-7 right-6 text-white"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col items-center gap-8 text-xl font-medium tracking-[0.15em] uppercase">
              <a href="#ModelS" onClick={() => setIsOpen(false)} className="hover:text-white/70 transition-colors">Model S</a>
              <a href="#Features" onClick={() => setIsOpen(false)} className="hover:text-white/70 transition-colors">Features</a>
              <a href="#Performance" onClick={() => setIsOpen(false)} className="hover:text-white/70 transition-colors">Performance</a>
              <a href="#Interior" onClick={() => setIsOpen(false)} className="hover:text-white/70 transition-colors">Interior</a>
              <a href="#Order" onClick={() => setIsOpen(false)} className="mt-8 text-sm px-8 py-3 ring-1 ring-white/30 hover:bg-white hover:text-black transition-colors rounded-full">
                Order Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
