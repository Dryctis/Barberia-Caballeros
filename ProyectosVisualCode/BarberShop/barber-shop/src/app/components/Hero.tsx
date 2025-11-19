'use client';

import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, Star } from 'lucide-react';


const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};
const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
     
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};
const textVariants: Variants = {
  hidden: { y: 50, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { 
      duration: 0.8, 
      ease: [0.16, 1, 0.3, 1] 
    } 
  },
};

const imageVariants: Variants = {
  hidden: { scale: 0.8, opacity: 0, x: 50 },
  visible: { 
    scale: 1, 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: 1, 
      ease: [0.16, 1, 0.3, 1] 
    } 
  },
};

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden bg-[var(--color-background)] pt-20 md:pt-0">
      
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[var(--color-primary)] rounded-full blur-[150px] opacity-10 pointer-events-none" />

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center h-full">
        
     
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center z-10"
        >
       
          <motion.div variants={textVariants} className="flex items-center gap-2 mb-6">
            <span className="bg-[var(--color-primary)] text-white text-xs font-bold px-3 py-1 uppercase tracking-widest">
              Desde 2015
            </span>
            <div className="h-[1px] w-12 bg-zinc-700" />
            <span className="text-zinc-400 text-xs uppercase tracking-widest font-medium">
              Estilo Urbano Premium
            </span>
          </motion.div>

        
          <div className="overflow-hidden">
            <motion.h1 variants={textVariants} className="text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-[0.9] mb-6 uppercase">
              Corte <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">
                Maestro
              </span>
              <span className="text-[var(--color-primary)]">.</span>
            </motion.h1>
          </div>

    
          <motion.div variants={textVariants} className="max-w-md mb-10">
            <p className="text-lg text-zinc-400 font-light leading-relaxed">
              Más que un corte, es tu firma personal. Precisión quirúrgica, ambiente exclusivo y los mejores productos del mercado.
            </p>
          </motion.div>

          <motion.div variants={textVariants} className="flex flex-col sm:flex-row gap-4">
            <button 
                  onClick={() => scrollToSection('booking')}
                  className="group relative px-8 py-4 bg-[var(--color-primary)] text-white text-sm font-bold uppercase tracking-widest overflow-hidden transition-transform active:scale-95">
                  <span className="relative z-10 flex items-center gap-2">
                      Reservar Cita <ArrowRight size={18} />
                  </span>
                  
                  <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </button>

           <button 
            onClick={() => scrollToSection('servicios')}
            className="px-8 py-4 border border-zinc-700 text-white text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors duration-300">
            Ver Servicios
              </button>
          </motion.div>

    
          <motion.div variants={textVariants} className="mt-16 flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-white">5k+</span>
              <span className="text-xs text-zinc-500 uppercase tracking-wider">Clientes Felices</span>
            </div>
            <div className="h-8 w-[1px] bg-zinc-800" />
            <div className="flex flex-col">
              <div className="flex text-[var(--color-primary)]">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span className="text-xs text-zinc-500 uppercase tracking-wider mt-1">5.0 Rating</span>
            </div>
          </motion.div>
        </motion.div>

    
        <motion.div 
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="relative h-[60vh] lg:h-[85vh] w-full flex items-center justify-center lg:justify-end"
        >
          
            <div className="absolute top-10 right-0 lg:right-10 w-[80%] h-[90%] border-2 border-[var(--color-secondary)] z-0 opacity-30" />
            
         
            <div className="relative w-[90%] h-full bg-zinc-800 overflow-hidden z-10 shadow-2xl shadow-black/50 grayscale hover:grayscale-0 transition-all duration-700">
        
                <Image 
                    src="/barber-hero.jpg" 
                    alt="Barbero trabajando"
                    fill
                    className="object-cover object-center"
                    priority
                />
                
        
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] via-transparent to-transparent opacity-60 lg:opacity-0" />
            </div>

            
            <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: "spring" }}
                className="absolute bottom-20 left-0 lg:-left-10 bg-[var(--color-surface)] p-6 border border-zinc-800 shadow-xl z-20 max-w-[200px]"
            >
                <p className="text-[var(--color-primary)] text-4xl font-bold mb-1">100%</p>
                <p className="text-white text-xs font-bold uppercase leading-tight">
                    Garantía de satisfacción.
                </p>
            </motion.div>
        </motion.div>

      </div>
    </section>
  );
}