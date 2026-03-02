import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  Award,
  Shield,
  Phone,
  CheckCircle,
  ArrowRight,
  Target,
  Heart,
} from "lucide-react";

export default function APropos() {
  const team = [
    {
      name: "Marc Dubois",
      role: "Fondateur & Directeur Excellence",
      experience: "20 ans d'expertise",
      description:
        "Visionnaire de l'excellence en plomberie. Diplômé Arts et Métiers, spécialiste des systèmes complexes et solutions haut de gamme.",
      specialties: [
        "Plomberie d'excellence",
        "Conception premium",
        "Audit thermique expert",
      ],
    },
    {
      name: "Sophie Martin",
      role: "Directrice Opérations Premium",
      experience: "15 ans d'expertise",
      description:
        "Architecte de la satisfaction client. Certifiée PMP et RGE, experte en gestion de projets d'exception et optimisation des processus.",
      specialties: [
        "Management projet",
        "Certification RGE",
        "Qualité premium",
      ],
    },
    {
      name: "Thomas Bernard",
      role: "Responsable Innovation Technique",
      experience: "12 ans d'expertise",
      description:
        "Pionnier des solutions intelligentes. Expert en systèmes connectés et éco-responsables, formateur certifié pour l'excellence technique.",
      specialties: [
        "Innovation connectée",
        "Formation expert",
        "Éco-responsabilité",
      ],
    },
    {
      name: "Marie Laurent",
      role: "Responsable Expérience Client",
      experience: "10 ans d'expertise",
      description:
        "Garante de l'excellence relationnelle. Spécialiste en service client premium et gestion des situations d'exception avec discrétion absolue.",
      specialties: [
        "Relation premium",
        "Urgences prioritaires",
        "Accompagnement sur-mesure",
      ],
    },
  ];

  const values = [
    {
      title: "Excellence Absolue",
      description:
        "L'engagement d'un travail d'exception avec matériaux premium et finition irréprochable. Chaque projet est une chef-d'œuvre.",
      icon: <Award className="w-8 h-8" />,
    },
    {
      title: "Fiabilité Premium",
      description:
        "Nos engagements sont sacrés. Respect des délais, transparence absolue des prix et garantie décennale sur tous travaux d'exception.",
      icon: <Shield className="w-8 h-8" />,
    },
    {
      title: "Innovation d'Exception",
      description:
        "Intégration des technologies de pointe et solutions écologiques avant-gardistes pour performances optimales et durabilité.",
      icon: <Target className="w-8 h-8" />,
    },
    {
      title: "Service Client d'Elite",
      description:
        "Votre satisfaction est notre raison d'être. Disponibilité 24/7 et accompagnement personnalisé pour une expérience d'exception.",
      icon: <Heart className="w-8 h-8" />,
    },
  ];

  const certifications = [
    "Qualification RGE Excellence",
    "Certification ISO 9001 Premium",
    "Garantie Décennale Absolue",
    "Assurance Professionnelle Elite",
    "Normes ERP Conformité",
    "Certification HACCP Expert",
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
            L'Excellence
            <span className="text-gradient"> LZ Solutions</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light">
            Depuis 2010, l'art de la plomberie meets luxury living. Expertise
            d'exception pour projets haut de gamme et clientèle exigeante.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 bg-gradient-to-b from-accent/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold font-mono text-foreground mb-8">
                Notre
                <span className="text-gradient"> Histoire d'Excellence</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed font-light">
                Fondée en 2010 par Marc Dubois, LZ Solutions est née d'une
                vision révolutionnaire : transcender l'art de la plomberie vers
                l'excellence absolue, avec une approche client centrée sur le
                luxe et la perfection.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed font-light">
                Au fil des années, notre expertise s'est affirmée pour couvrir
                tous les aspects de la plomberie d'exception : résidentiel
                prestige, commercial premium et industriel de pointe.
                Aujourd'hui, notre équipe de 25 artisans d'élite intervient sur
                toute la région parisienne et au-delà.
              </p>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed font-light">
                Notre engagement pour l'innovation et l'excellence nous a hissés
                au rang de référence absolue, avec plus de 500 projets
                d'exception et un taux de satisfaction client de 99%.
              </p>

              <div className="grid grid-cols-2 gap-8">
                <div className="text-center p-6 bg-card/50 rounded-2xl border border-border/30">
                  <div className="text-4xl font-bold font-mono text-primary mb-2">
                    2010
                  </div>
                  <p className="text-muted-foreground font-light">
                    Année de création
                  </p>
                </div>
                <div className="text-center p-6 bg-card/50 rounded-2xl border border-border/30">
                  <div className="text-4xl font-bold font-mono text-primary mb-2">
                    500+
                  </div>
                  <p className="text-muted-foreground font-light">
                    Projets d'exception
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-primary/10 to-accent/20 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-border/30">
                <div className="text-center">
                  <Users className="w-24 h-24 text-primary mx-auto mb-6" />
                  <p className="text-3xl font-bold font-mono text-foreground mb-3">
                    15 Ans d'Excellence
                  </p>
                  <p className="text-muted-foreground text-lg font-light">
                    L'art de la plomberie meets perfection
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 bg-gradient-to-b from-background to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold font-mono mb-6">
              Nos
              <span className="text-gradient"> Valeurs d'Exception</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
              Les principes fondateurs qui guident notre action et définissent
              notre engagement absolu envers notre clientèle d'exception.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="card-luxury text-center group hover:scale-105 transition-all duration-500"
              >
                <CardContent className="p-8">
                  <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                      {value.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold font-mono text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed font-light">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 bg-gradient-to-b from-secondary/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold font-mono mb-6">
              Notre
              <span className="text-gradient"> Équipe d'Élite</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
              Des experts passionnés dédiés à l'excellence absolue et à la
              réussite de vos projets d'exception.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card
                key={index}
                className="card-luxury text-center group hover:scale-105 transition-all duration-500"
              >
                <CardContent className="p-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary/10 to-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold font-mono text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-primary font-semibold mb-2">
                    {member.role}
                  </p>
                  <p className="text-sm text-muted-foreground mb-4 font-light">
                    {member.experience}
                  </p>
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed font-light">
                    {member.description}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.specialties.map((specialty, i) => (
                      <span
                        key={i}
                        className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-32 bg-gradient-to-b from-background to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold font-mono mb-6">
              Nos
              <span className="text-gradient">
                {" "}
                Certifications d'Excellence
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
              Les garanties de qualité absolue et de conformité parfaite pour
              votre tranquillité d'esprit totale.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="card-luxury bg-card/50 rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300"
              >
                <CheckCircle className="w-8 h-8 text-primary mx-auto mb-4" />
                <p className="text-sm font-semibold text-foreground font-light">
                  {cert}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-primary">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold font-mono mb-8 text-primary-foreground">
            Rejoignez notre histoire d'excellence
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            Confiez-nous votre projet d'exception et découvrez pourquoi des
            centaines de clients prestige nous font confiance depuis plus de 15
            ans pour réaliser leurs rêves.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg">
              <Phone className="w-5 h-5 mr-3" />
              Contactez-nous
            </Button>
            <Button variant="outline" size="lg">
              <ArrowRight className="w-5 h-5 mr-3" />
              Devis personnalisé
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
