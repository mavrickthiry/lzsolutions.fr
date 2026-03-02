import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Wrench,
  Droplets,
  Zap,
  Shield,
  Home,
  Building,
  Factory,
  Thermometer,
  Wind,
  Cpu,
  Clock,
  CheckCircle,
  Phone,
  ArrowRight,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Plomberie Résidentielle d'Exception",
      description:
        "Solutions sur-mesure pour résidences de prestige. De la rénovation d'exception à l'installation de systèmes connectés dernier cri.",
      icon: <Home className="w-12 h-12" />,
      features: [
        "Installation sanitaires premium",
        "Rénovation salles de bain d'exception",
        "Réparation fuites haute précision",
        "Robinetterie luxe exclusif",
        "Détection fuites caméra thermique",
        "Curage canalisations haute technologie",
      ],
      price: "À partir de 250€ HT",
    },
    {
      title: "Plomberie Commerciale Elite",
      description:
        "Solutions adaptées aux établissements prestige. Respect des normes les plus strictes et interventions planifiées avec discrétion absolue.",
      icon: <Building className="w-12 h-12" />,
      features: [
        "Installation réseaux connectés",
        "Maintenance prédictive IA",
        "Conformité ERP luxury",
        "Diagnostic hydraulique avancé",
        "Optimisation consommation smart",
        "Interventions programmées discrètes",
      ],
      price: "Sur devis premium",
    },
    {
      title: "Plomberie Industrielle de Pointe",
      description:
        "Équipements industriels et process complexes. Notre équipe d'experts intervient sur installations critiques et réseaux haute pression.",
      icon: <Factory className="w-12 h-12" />,
      features: [
        "Réseaux ultra-haute pression",
        "Équipements process 4.0",
        "Maintenance industrielle prédictive",
        "Conformité sécurité maximale",
        "Optimisation énergétique IA",
        "Assistance technique 24/7/365",
      ],
      price: "Sur mesure expert",
    },
  ];

  const heatingServices = [
    {
      title: "Chauffage Central Intelligent",
      description:
        "Systèmes de chauffage révolutionnaires et économiques avec contrôle IA et optimisation énergétique automatique.",
      icon: <Thermometer className="w-10 h-10" />,
      features: [
        "Chaudières à condensation premium",
        "Pompes à chaleur dernière génération",
        "Radiateurs design connectés",
        "Thermostats IA auto-apprenants",
      ],
    },
    {
      title: "Climatisation Premium",
      description:
        "Solutions de climatisation réversibles ultra-silencieuses pour confort absolu été comme hiver.",
      icon: <Wind className="w-10 h-10" />,
      features: [
        "Clim réversibles inaudibles",
        "Systèmes gainables invisibles",
        "Multi-split design minimaliste",
        "Maintenance prédictive connectée",
      ],
    },
    {
      title: "VMC & Ventilation Smart",
      description:
        "Systèmes de ventilation dernière génération pour qualité d'air optimale et économies d'énergie intelligentes.",
      icon: <Wrench className="w-10 h-10" />,
      features: [
        "VMC double flux hygroréglable",
        "Puits canadien géothermique",
        "Purificateurs air médical",
        "Dépannage urgence 24/7",
      ],
    },
  ];

  const emergencyServices = [
    {
      title: "Fuite d'eau Critique",
      description:
        "Intervention immédiate avec localisation précise et réparation d'urgence pour limiter dégâts.",
      time: "15 min - 1h",
    },
    {
      title: "Débordement Majeur",
      description:
        "Gestion crise d'urgence absolue avec équipes spécialisées pour protection maximale.",
      time: "Immédiat",
    },
    {
      title: "Panne Chauffage Extrême",
      description:
        "Réparation système chauffage en période critique avec solution temporaire immédiate.",
      time: "30 min - 2h",
    },
    {
      title: "Canalisation Bloquée Complète",
      description:
        "Déblocage urgence avec hydrocureuse haute pression et caméra inspection.",
      time: "15 min - 45min",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-64 bg-gradient-to-br from-background via-secondary/50 to-accent/30">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold font-mono mb-8">
            Nos Services
            <span className="text-gradient"> d'Exception</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light">
            Une gamme complète de services plomberie d'excellence pour répondre
            aux exigences les plus élevées des projets résidentiels prestige,
            commerciaux elite et industriels de pointe.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-32 bg-gradient-to-b from-accent/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold font-mono mb-6">
              Services de
              <span className="text-gradient"> Plomberie d'Exception</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
              Solutions sur-mesure adaptées à chaque type d'établissement
              prestigieux et à chaque exigence spécifique.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="card-luxury relative overflow-hidden group hover:scale-105 transition-all duration-500"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors duration-500"></div>
                <CardContent className="p-8 relative">
                  <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold font-mono text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed font-light">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                        <span className="text-foreground/80 text-sm font-light">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-border/30 pt-4">
                    <p className="text-primary font-bold font-mono text-lg mb-4">
                      {service.price}
                    </p>
                    <Button className="w-full btn-luxury bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                      Demander un devis premium
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Heating Services */}
      <section className="py-32 bg-gradient-to-b from-background to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold font-mono mb-6">
              Chauffage &
              <span className="text-gradient"> Climatisation Premium</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
              Solutions intelligentes et éco-responsables avant-gardistes pour
              confort thermique absolu toute l'année.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {heatingServices.map((service, index) => (
              <Card
                key={index}
                className="card-luxury text-center group hover:scale-105 transition-all duration-500"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold font-mono text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed font-light">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li
                        key={i}
                        className="text-foreground/80 text-sm font-light"
                      >
                        • {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="py-32 bg-gradient-to-b from-secondary/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold font-mono mb-6">
              Intervention
              <span className="text-gradient"> d'Urgence Absolue</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
              Disponible 24/7/365 pour toutes situations critiques. Intervention
              garantie en moins de 90 minutes avec équipes d'élite.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {emergencyServices.map((service, index) => (
              <Card
                key={index}
                className="card-luxury hover:scale-105 transition-all duration-500"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-all duration-500 group-hover:scale-110">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold font-mono text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3 font-light">
                    {service.description}
                  </p>
                  <p className="text-primary font-bold font-mono">
                    {service.time}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg">
              <Phone className="w-5 h-5 mr-3" />
              01 23 45 67 89
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-r bg-primary">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold font-mono mb-8 text-primary-foreground">
            Besoin d'un conseil expert d'exception ?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            Notre équipe d'experts d'élite est à votre disposition absolue pour
            évaluer vos besoins et vous proposer la solution sur-mesure la plus
            adaptée à vos exigences prestige.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg">
              <Phone className="w-5 h-5 mr-3" />
              Appeler un Expert d'Élite
            </Button>
            <Button variant="outline" size="lg">
              <ArrowRight className="w-5 h-5 mr-3" />
              Demander un Diagnostic Premium
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
