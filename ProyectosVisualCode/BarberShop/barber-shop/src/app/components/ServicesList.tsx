'use client';

import { motion } from 'framer-motion';
import { Scissors, Sparkles } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    category: "Cortes & Estilo",
    items: [
      { name: "Corte Clásico", price: "$25", desc: "Tijera y máquina, acabado natural con lavado incluido." },
      { name: "Skin Fade", price: "$30", desc: "Degradado a navaja, precisión milimétrica." },
      { name: "Corte a Tijera (Largo)", price: "$35", desc: "Estructura y textura para cabellos medios y largos." },
      { name: "Diseño / Hair Tattoo", price: "+$15", desc: "Líneas y geometría freestyle." },
    ]
  },
  {
    category: "Barba & Ritual",
    items: [
      { name: "Perfilado Express", price: "$15", desc: "Alineación de contornos y rebaje de volumen." },
      { name: "Ritual Toalla Caliente", price: "$25", desc: "Afeitado tradicional, vapor y aceites esenciales." },
      { name: "Full Service", price: "$50", desc: "Corte Premium + Barba Ritual + Masaje Capilar." },
      { name: "Color / Camuflaje", price: "$20", desc: "Disimula canas con un tono natural mate." },
    ]
  }
];

export default function ServicesList() {
  return (
    <section id="servicios" className="py-24 bg-[var(--color-background)] relative overflow-hidden">
      
     
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.03] select-none">
        <span className="text-[15vw] font-bold font-heading text-white leading-none">
          SERVICIOS
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
      
        <div className="mb-20 md:flex md:justify-between md:items-end border-b border-zinc-700 pb-8"> {/* Borde más visible */}
          <div>
            <span className="text-[var(--color-primary)] text-sm font-bold uppercase tracking-widest mb-2 block">
              Nuestro Menú
            </span>
            <h2 className="text-4xl md:text-6xl font-heading text-white uppercase">
              Precios & <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500">Estilos</span>
            </h2>
          </div>
          <p className="text-zinc-400 text-base max-w-xs mt-4 md:mt-0 text-right hidden md:block font-medium"> {/* Texto más claro y grande */}
            Precios sujetos a diagnóstico inicial del barbero.
          </p>
        </div>

       
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {services.map((group, idx) => (
            <div key={idx}>
              <h3 className="text-2xl font-heading text-white mb-8 flex items-center gap-3 tracking-wide">
                {idx === 0 ? <Scissors size={24} className="text-[var(--color-primary)]" /> : <Sparkles size={24} className="text-[var(--color-primary)]" />}
                {group.category}
              </h3>
              
              <div className="space-y-0">
                {group.items.map((service, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group relative py-6 border-b border-zinc-800 hover:border-[var(--color-primary)] transition-colors duration-300"
                  >
                    <div className="flex justify-between items-baseline mb-3"> {/* Más espacio vertical */}
                      <h4 className="text-xl font-heading text-zinc-200 group-hover:text-white transition-colors tracking-wide"> {/* Texto casi blanco */}
                        {service.name}
                      </h4>
                      <span className="text-xl font-bold text-[var(--color-primary)]">
                        {service.price}
                      </span>
                    </div>
                   
                    <p className="text-base text-zinc-400 font-normal group-hover:text-zinc-300 transition-colors leading-relaxed">
                      {service.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}

        </div>

      
        <div className="mt-20 text-center">
          <Link 
            href="#booking" 
            className="inline-block bg-white text-black font-heading text-lg px-12 py-5 font-bold uppercase tracking-wider hover:bg-[var(--color-primary)] hover:text-white transition-colors duration-300 skew-x-[-10deg]"
          >
            <span className="block skew-x-[10deg]">Reservar Cita Ahora</span>
          </Link>
          <p className="mt-4 text-zinc-500 text-sm uppercase tracking-widest font-medium"> {/* Texto más visible */}
            Plazas limitadas por día
          </p>
        </div>

      </div>
    </section>
  );
}