"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Instagram, ArrowUp } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    "Plomberie d'excellence",
    "Intervention prioritaire",
    "Solutions connectées",
    "Rénovation haut de gamme",
    "Design sur-mesure",
    "Audit thermique premium",
  ];

  const contactInfo = [
    { icon: Phone, label: "Téléphone", value: "01 23 45 67 89", href: "tel:0123456789" },
    { icon: Mail, label: "Email", value: "contact@lz-solutions.fr", href: "mailto:contact@lz-solutions.fr" },
    { icon: MapPin, label: "Showroom", value: "123 Avenue des Champs-Élysées, 75008 Paris", href: "#" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-secondary/50 to-background border-t border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <span className="font-bold text-xl font-mono text-background">LZ</span>
              </div>
              <span className="text-2xl font-bold font-mono text-gradient">Solutions</span>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-8 font-light">
              L'excellence en plomberie depuis 2010. Service premium pour projets haut de gamme 
              et clientèle exigeante. Votre satisfaction, notre signature.
            </p>
            <div className="flex space-x-4 mb-8">
              <a 
                href="#" 
                className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-all duration-300 hover:scale-110"
              >
                <Facebook className="w-5 h-5 text-primary" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-all duration-300 hover:scale-110"
              >
                <Instagram className="w-5 h-5 text-primary" />
              </a>
            </div>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="text-sm">Retour en haut</span>
            </button>
          </div>

          {/* Services */}
          <div className="col-span-1">
            <h3 className="text-xl font-bold font-mono text-foreground mb-8">Services Premium</h3>
            <ul className="space-y-4">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    href="/services"
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 font-light"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="col-span-1">
            <h3 className="text-xl font-bold font-mono text-foreground mb-8">Navigation</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors duration-300 font-light">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors duration-300 font-light">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/realisations" className="text-muted-foreground hover:text-primary transition-colors duration-300 font-light">
                  Réalisations
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="text-muted-foreground hover:text-primary transition-colors duration-300 font-light">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors duration-300 font-light">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1">
            <h3 className="text-xl font-bold font-mono text-foreground mb-8">Contact Exclusif</h3>
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                      <a
                        href={info.href}
                        className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
                      >
                        {info.value}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/30 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm font-light">
              © {currentYear} LZ Solutions. Tous droits réservés. Excellence en plomberie premium.
            </p>
            <div className="flex space-x-8 mt-6 md:mt-0">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm font-light">
                Mentions légales
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm font-light">
                Politique de confidentialité
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm font-light">
                CGV
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
