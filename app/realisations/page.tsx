"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Building,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  Star,
  Filter,
} from "lucide-react";

export default function Realisations() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const projects = [
    {
      title: "Salle de Bain d'Exception - Appartement Haussmann",
      category: "Résidentiel Prestige",
      location: "Paris 16ème - Triangle d'Or",
      date: "2024",
      duration: "6 semaines d'excellence",
      description:
        "Rénovation d'exception d'une salle de bain de 15m² avec matériaux rares et finitions d'artisans.",
      features: [
        "Marbre Carrare exclusif",
        "Robinetterie Dornbracht",
        "Meubles sur-mesure ébène",
        "Miroir connecté intelligent",
      ],
      rating: 5,
    },
    {
      title: "Réseau Plomberie - Tour de Bureaux Premium",
      category: "Commercial Elite",
      location: "La Défense - CNIT",
      date: "2024",
      duration: "12 semaines de précision",
      description:
        "Installation réseau plomberie haute technologie pour immeuble de bureaux de luxe 8 étages avec système intelligent.",
      features: [
        "200 points d'eau connectés",
        "Système anti-légionellose IA",
        "Pompes haute pression silencieuses",
        "Gestion énergie optimisée",
      ],
      rating: 5,
    },
    {
      title: "Chauffage Innovant - Villa Contemporaine",
      category: "Résidentiel Prestige",
      location: "Neuilly-sur-Seine - Quartier Royal",
      date: "2023",
      duration: "4 semaines d'innovation",
      description:
        "Installation système chauffage révolutionnaire avec pompe à chaleur et plancher chauffant intelligent.",
      features: [
        "Pompe à chaleur Daikin Altherma",
        "Plancher chauffant connecté",
        "Thermostat IA Nest Pro",
        "Audit thermique premium",
      ],
      rating: 5,
    },
    {
      title: "Spa d'Exception - Hôtel 5 Étoiles",
      category: "Luxury Hospitality",
      location: "Cannes - La Croisette",
      date: "2023",
      duration: "8 semaines de perfection",
      description:
        "Création spa privatif avec technologies de pointe et matériaux nobles pour hôtel de luxe.",
      features: [
        "Système hydrothérapie",
        "Sauna finlandais premium",
        "Éclairage biodynamique",
        "Contrôle vocal intelligent",
      ],
      rating: 5,
    },
    {
      title: "Système Smart Water - Résidence de Services",
      category: "Commercial Smart",
      location: "Paris 8ème - Madeleine",
      date: "2023",
      duration: "10 semaines d'expertise",
      description:
        "Installation gestion eau intelligente pour résidence de services avec suivi consommation en temps réel.",
      features: [
        "Capteurs IoT connectés",
        "Tableau de bord digital",
        "Alertes prédictives",
        "Optimisation IA",
      ],
      rating: 5,
    },
    {
      title: "Piscine Intérieure - Mansion Privée",
      category: "Résidentiel Exceptionnel",
      location: "Versailles - Domaine Privé",
      date: "2022",
      duration: "14 semaines d'excellence",
      description:
        "Système filtration et traitement eau dernier cri pour piscine intérieure de collection privée.",
      features: [
        "Filtration UV avancée",
        "Chauffage solaire intégré",
        "Automatisation complète",
        "Qualité eau laboratoire",
      ],
      rating: 5,
    },
  ];

  const categories = [
    "Tous",
    "Résidentiel Prestige",
    "Commercial Elite",
    "Luxury Hospitality",
    "Smart Building",
  ];

  const filteredProjects =
    selectedCategory === "Tous"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="relative py-64 bg-gradient-to-br from-background via-secondary/50 to-accent/30">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold font-mono mb-8">
            Nos
            <span className="text-gradient"> Réalisations d'Exception</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light">
            Découvrez nos chefs-d'œuvre et l'excellence absolue de notre
            savoir-faire artisanal meets technologie de pointe.
          </p>
        </div>
      </section>

      <section className="py-32 bg-gradient-to-b from-accent/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-card/50 border border-border text-muted-foreground hover:bg-card hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card
                key={index}
                className="card-luxury group overflow-hidden hover:scale-105 transition-all duration-500"
              >
                <div className="relative h-48 bg-gradient-to-br from-primary/10 to-accent/20 flex items-center justify-center">
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                  <Building className="w-16 h-16 text-primary/30" />
                </div>

                <CardContent className="p-8">
                  <h3 className="text-xl font-bold font-mono text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-sm mb-6 font-light leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-3 text-primary" />
                      <span className="">{project.location}</span>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-3 text-primary" />
                      <span className="">
                        {project.date} • {project.duration}
                      </span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="flex mb-2">
                      {[...Array(project.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-primary fill-current"
                        />
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.features.slice(0, 2).map((feature, i) => (
                        <span
                          key={i}
                          className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                      {project.features.length > 2 && (
                        <span className="text-xs bg-muted/50 text-muted-foreground px-2 py-1 rounded-full">
                          +{project.features.length - 2}
                        </span>
                      )}
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full btn-luxury border-border/50 hover:bg-primary hover:text-primary-foreground font-semibold"
                  >
                    Découvrir le projet
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
