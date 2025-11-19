import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

 
  const navLinks = [
    { title: 'Inicio', href: '#hero' },
    { title: 'Servicios', href: '#services' },
    { title: 'Barberos', href: '#barbers' },
    { title: 'Reservar Cita', href: '#booking' },
  ];


  const contactInfo = [
    { icon: MapPin, text: 'Av. Libertador #123, Ciudad', detail: 'Ver en Mapa' },
    { icon: Phone, text: '+52 55 1234 5678', detail: 'Llamar o WhatsApp' },
    { icon: Mail, text: 'info@barberiaclassic.com', detail: 'Enviar Correo' },
  ];

  
  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ];

  return (
    <footer className="bg-zinc-900 border-t border-zinc-800 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        
      
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-zinc-800 pb-12 mb-10">
          
   
          <div className="md:col-span-1">
            <h4 className="text-4xl font-heading uppercase text-[var(--color-primary)] mb-4">
              CLASSIC
            </h4>
            <p className="text-zinc-400 text-sm italic max-w-xs">
              "Donde el arte de la barbería se encuentra con el estilo atemporal."
            </p>
          </div>

        
          <div className="md:col-span-1">
            <h5 className="text-xl font-semibold uppercase mb-6 border-b border-zinc-700 pb-2">
              Enlaces Rápidos
            </h5>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.title}>
                  <a 
                    href={link.href} 
                    className="text-zinc-400 hover:text-[var(--color-primary)] transition-colors duration-200 text-sm"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

  
          <div className="md:col-span-1">
            <h5 className="text-xl font-semibold uppercase mb-6 border-b border-zinc-700 pb-2">
              Contáctanos
            </h5>
            <ul className="space-y-4">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start">
                  <item.icon className="w-5 h-5 text-[var(--color-primary)] mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-zinc-300 text-sm font-medium">{item.text}</p>
                    <p className="text-zinc-500 text-xs">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

       
          <div className="md:col-span-1">
            <h5 className="text-xl font-semibold uppercase mb-6 border-b border-zinc-700 pb-2">
              Horarios y Social
            </h5>
            <p className="text-zinc-400 text-sm mb-4">
              <span className="font-bold text-white">Lunes a Sábado:</span> 9:00 AM - 8:00 PM
            </p>
            <p className="text-zinc-400 text-sm mb-6">
              <span className="font-bold text-white">Domingo:</span> Cerrado
            </p>

            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a 
                  key={social.label}
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-3 border border-zinc-700 text-zinc-400 rounded-full hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        
        <div className="text-center text-zinc-500 text-xs pt-4">
          &copy; {currentYear} Classic Barbershop. Todos los derechos reservados. | Diseñado con estilo y precisión.
        </div>
      </div>
    </footer>
  );
}