'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';


const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};


const navLinks = [
    { name: 'Inicio', id: 'inicio' },
    { name: 'Servicios', id: 'servicios' },
    { name: 'Por Qué Elegirnos', id: 'por-que-elegirnos' },
    { name: 'Reservar', id: 'booking' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const handleLinkClick = (id) => {
        setIsOpen(false); 
        scrollToSection(id);
    };

    
    const linkClasses = "text-white text-base font-medium uppercase tracking-widest hover:text-[var(--color-primary)] transition-colors duration-300 py-2 lg:py-0 cursor-pointer";

    return (
        <nav className="fixed top-0 left-0 w-full z-40 bg-[var(--color-background)] border-b border-zinc-800 shadow-lg">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-center h-16">
                 
                    <div className="text-2xl font-heading text-[var(--color-primary)] uppercase tracking-widest">
                        The Barbers
                    </div>

                  
                    <div className="hidden lg:flex space-x-8">
                        {navLinks.map((link) => (
                            <motion.div
                                key={link.id}
                                className={linkClasses}
                                onClick={() => handleLinkClick(link.id)}
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {link.name}
                            </motion.div>
                        ))}
                    </div>

                  
                    <button
                        className="lg:hidden text-white p-2 border border-zinc-700 rounded-md hover:bg-zinc-800 transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle Menu"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

          
            <motion.div
                initial={false}
                animate={isOpen ? "open" : "closed"}
                variants={{
                    open: { opacity: 1, height: "auto", transition: { duration: 0.3 } },
                    closed: { opacity: 0, height: 0, transition: { duration: 0.3 } }
                }}
                className={`lg:hidden overflow-hidden bg-[var(--color-background)] border-t border-zinc-800`}
            >
                <div className="flex flex-col space-y-2 py-4 px-6">
                    {navLinks.map((link) => (
                        <motion.div
                            key={link.id}
                            className={`${linkClasses} block w-full text-center border-b border-zinc-800 last:border-b-0`}
                            onClick={() => handleLinkClick(link.id)}
                            whileTap={{ scale: 0.98 }}
                        >
                            {link.name}
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </nav>
    );
}