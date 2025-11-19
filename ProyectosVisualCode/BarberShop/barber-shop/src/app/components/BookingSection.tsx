'use client';

import { motion, Variants } from 'framer-motion';
import { CheckCircle2, Star } from 'lucide-react';
import React, { useState, useRef } from 'react';


interface ModalState {
    isVisible: boolean;
    message: string;
}



const topServices = [
    "Corte Clásico: Precisión y estilo atemporal.",
    "Skin Fade: Transición impecable de piel a cabello.",
    "Barba Ritual: Toalla caliente y afeitado de lujo.",
    "Full Service VIP: Corte, barba, y tratamiento facial.",
];


const generateAvailableTimes = (): string[] => {
    const times: string[] = [];
    
    const startMinutes = 10 * 60; 
    const endMinutes = 20 * 60; 

    for (let minutes = startMinutes; minutes <= endMinutes; minutes += 30) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        
        
        const timeString = `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
        times.push(timeString);
    }
    return times;
};

const availableTimes = generateAvailableTimes();

const textVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
        opacity: 1, 
        x: 0, 
        transition: { 
            duration: 0.8, 
            ease: "easeOut",
            staggerChildren: 0.2 
        } 
    },
};

const formVariants: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};


const getMinDate = () => new Date().toISOString().split('T')[0];

export default function BookingSection() {
    const [modal, setModal] = useState<ModalState>({ isVisible: false, message: '' });
    
    const dateInputRef = useRef<HTMLInputElement>(null);

    
 


    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        
        setModal({
            isVisible: true,
            message: '¡Cita reservada con éxito! Revisa tu WhatsApp para la confirmación.'
        });
        
        
    };

    
    const ConfirmationModal = () => (
        <div 
            className={`fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center transition-opacity duration-300 ${modal.isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={() => setModal({ isVisible: false, message: '' })}
        >
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: modal.isVisible ? 1 : 0.8, opacity: modal.isVisible ? 1 : 0 }}
                transition={{ duration: 0.2 }}
                className="bg-[var(--color-background)] p-8 border border-[var(--color-primary)] rounded-md shadow-2xl max-w-sm w-full mx-4"
                onClick={(e) => e.stopPropagation()} 
            >
                <div className="flex items-center mb-4">
                    <CheckCircle2 className="w-6 h-6 mr-3 text-[var(--color-primary)]" />
                    <h4 className="text-xl font-heading text-white">Confirmación</h4>
                </div>
                <p className="text-zinc-400 mb-6">{modal.message}</p>
                <button
                    onClick={() => setModal({ isVisible: false, message: '' })}
                    className="w-full bg-[var(--color-primary)] text-black text-sm font-bold uppercase py-3 transition-colors rounded-sm hover:bg-black hover:text-[var(--color-primary)] border border-transparent hover:border-[var(--color-primary)]"
                >
                    Entendido
                </button>
            </motion.div>
        </div>
    );

    
    const inputStyle = "w-full px-4 py-3 bg-zinc-900 text-white border border-zinc-700 rounded-sm focus:border-[var(--color-primary)] focus:ring-0 outline-none transition-colors appearance-none placeholder:text-zinc-600 cursor-pointer";

    return (
        <section id="booking" className="relative py-40 bg-[var(--color-surface)] overflow-hidden">
            
            <ConfirmationModal /> 
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                    <path d="M 80 0 L 0 0 0 80" fill="none" stroke="var(--color-primary)" strokeWidth="1" opacity="0.1" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                    
                    
                    <motion.div
                        variants={textVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="text-white pt-8"
                    >
                        <h2 className="text-5xl lg:text-7xl font-heading uppercase mb-6 border-b-4 border-[var(--color-primary)] inline-block pb-1">
                            Agenda Hoy
                        </h2>
                        <p className="text-zinc-400 text-lg mb-8 max-w-lg">
                            No esperes más. Un corte de precisión requiere tiempo y dedicación. Reserva tu hora con nuestros maestros barberos para asegurar tu lugar.
                        </p>

                        <div className="space-y-4">
                        {topServices.map((service, index) => (
                            <motion.div 
                                key={index}
                                variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 20 } }}
                                className="flex items-start text-lg text-white"
                            >
                            <CheckCircle2 className="w-6 h-6 mr-3 text-[var(--color-primary)] flex-shrink-0 mt-1" />
                            <span className="text-zinc-300">{service}</span>
                            </motion.div>
                        ))}
                        </div>
                        
                        <div className="mt-8 p-4 bg-zinc-900 border border-zinc-700 flex items-center rounded-sm">
                            <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 mr-3" />
                            <span className="text-sm text-zinc-400">
                                Garantía de Satisfacción: Más de 500 clientes satisfechos. 
                                <span className='text-[var(--color-primary)] font-semibold'> Tu estilo es nuestra reputación.</span>
                            </span>
                        </div>

                    </motion.div>

                    
                    <motion.div
                        variants={formVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="w-full"
                    >
                        
                        <form 
                            onSubmit={handleSubmit} 
                            className="p-8 lg:p-10 bg-[var(--color-background)] shadow-2xl shadow-black/60 border border-zinc-800 max-w-xl mx-auto rounded-md"
                        >
                            <h3 className="text-3xl font-heading text-white uppercase mb-6 border-b border-zinc-700 pb-3">
                                Confirma tu Cita
                            </h3>
                            
                            <div className="space-y-4">
                                
                                
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2 uppercase tracking-wider">Nombre</label>
                                    <input
                                        type="text"
                                        id="name"
                                        required
                                        placeholder="Tu Nombre Completo"
                                        className={inputStyle.replace('appearance-none', '')} 
                                    />
                                </div>

                                
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-zinc-400 mb-2 uppercase tracking-wider">WhatsApp (Contacto)</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        required
                                        placeholder="+52 55 1234 5678"
                                        className={inputStyle.replace('appearance-none', '')} 
                                    />
                                </div>
                                
                            
                                <div>
                                    <label htmlFor="service" className="block text-sm font-medium text-zinc-400 mb-2 uppercase tracking-wider">Servicio Requerido</label>
                                    <select
                                        id="service"
                                        required
                                        className={inputStyle}
                                    >
                                        <option value="">--- Selecciona un Servicio ---</option>
                                        <option value="corte-clasico">Corte Clásico ($25)</option>
                                        <option value="skin-fade">Skin Fade ($30)</option>
                                        <option value="barba-ritual">Barba Ritual Toalla Caliente ($25)</option>
                                        <option value="full-service">Full Service VIP ($50)</option>
                                    </select>
                                </div>

                                <div className="flex gap-4">
                                    
                                    <div 
                                        className="w-1/2 relative cursor-pointer"
                                        
                                    >
                                        <label htmlFor="date" className="block text-sm font-medium text-zinc-400 mb-2 uppercase tracking-wider">Fecha</label>
                                        <input
                                            ref={dateInputRef} 
                                            type="date"
                                            id="date"
                                            required
                                            
                                            min={getMinDate()} 
                                            
                                            className={`${inputStyle} text-white [color-scheme:dark] 
                                                         [&::-webkit-calendar-picker-indicator]:opacity-0 
                                                         [&::-webkit-calendar-picker-indicator]:absolute 
                                                         [&::-webkit-calendar-picker-indicator]:w-full 
                                                         [&::-webkit-calendar-picker-indicator]:h-full 
                                                         [&::-webkit-calendar-picker-indicator]:cursor-pointer`}
                                        />
                                        
                                        <svg 
                                            xmlns="http://www.w3.org/2000/svg" 
                                            fill="none" 
                                            viewBox="0 0 24 24" 
                                            strokeWidth={1.5} 
                                            stroke="currentColor" 
                                            className="w-6 h-6 absolute right-3 top-[42px] text-zinc-500 pointer-events-none"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                                        </svg>
                                    </div>
                                    
                                    <div className="w-1/2">
                                        <label htmlFor="time" className="block text-sm font-medium text-zinc-400 mb-2 uppercase tracking-wider">Hora</label>
                                        <select
                                            id="time"
                                            required
                                            className={inputStyle}
                                        >
                                            <option value="">---</option>
                                            {availableTimes.map(time => (
                                                <option key={time} value={time}>
                                                    {time}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                
                                <button
                                    type="submit"
                                    className="w-full mt-6 bg-[var(--color-primary)] text-white text-lg font-bold uppercase tracking-widest py-4 hover:bg-black hover:scale-[1.01] transition-all duration-300 active:scale-95 rounded-sm"
                                >
                                    Confirmar Cita
                                </button>
                                
                                <p className="text-center text-xs text-zinc-600 pt-2">
                                    Tu privacidad es importante. Solo usamos WhatsApp para la confirmación.
                                </p>
                            </div>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}