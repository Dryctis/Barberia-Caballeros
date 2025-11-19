'use client';


import { motion, Variants } from 'framer-motion';
import { Beer, Gamepad2, Flame, Crown } from 'lucide-react';

const amenities = [
  {
    id: "01",
    icon: <Beer strokeWidth={1} />,
    title: "Barra Libre",
    description: "Tu corte viene con una cerveza artesanal bien fría o un whisky on the rocks. Relájate, estás en casa."
  },
  {
    id: "02",
    icon: <Flame strokeWidth={1} />,
    title: "Hot Towel Ritual",
    description: "Preparamos tu piel con toallas al vapor y aceites esenciales de eucalipto antes del afeitado."
  },
  {
    id: "03",
    icon: <Gamepad2 strokeWidth={1} />,
    title: "Zona Gamer",
    description: "La espera no aburre aquí. PS5 disponible con FIFA y NBA 2K para que juegues mientras llega tu turno."
  },
  {
    id: "04",
    icon: <Crown strokeWidth={1} />,
    title: "Productos Top",
    description: "Nada de genéricos. Usamos pomadas, ceras y tónicos de marcas premium importadas para tu cabello."
  }
];


const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};


const cardVariants: Variants = {
  hidden: { y: 50, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

export default function WhyUs() {
  return (
    <section id="por-que-elegirnos" className="py-24 bg-[var(--color-surface)] relative overflow-hidden">
      
      
      <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
      
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <span className="text-[var(--color-primary)] text-sm font-bold uppercase tracking-widest mb-4 block">
            Más que un corte
          </span>
          <h2 className="text-4xl md:text-5xl font-heading text-white uppercase leading-tight">
            La Experiencia <br />
            <span className="text-zinc-500">VIP Standard</span>
          </h2>
          <div className="h-1 w-20 bg-[var(--color-primary)] mx-auto mt-6" />
        </div>

       
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {amenities.map((item) => (
            <motion.div 
              key={item.id}
              variants={cardVariants}
              className="group relative bg-[var(--color-background)] p-8 border border-zinc-800 hover:border-[var(--color-primary)] transition-all duration-500 overflow-hidden"
            >
             
              <span className="absolute -bottom-4 -right-4 text-9xl font-heading font-bold text-zinc-800/50 group-hover:text-[var(--color-primary)]/10 transition-colors duration-500 select-none pointer-events-none">
                {item.id}
              </span>

              
              <div className="mb-6 text-[var(--color-primary)] group-hover:scale-110 transition-transform duration-300 origin-left">
                
                <div className="w-12 h-12 [&>svg]:w-full [&>svg]:h-full">
                  {item.icon}
                </div>
              </div>

            
              <h3 className="text-xl font-heading text-white uppercase mb-4 relative z-10">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-400 font-normal leading-relaxed relative z-10 group-hover:text-zinc-300 transition-colors">
                {item.description}
              </p>

              
              <div className="absolute top-0 left-0 w-0 h-1 bg-[var(--color-primary)] group-hover:w-full transition-all duration-500 ease-out" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}