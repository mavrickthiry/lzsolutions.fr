import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ui/ServiceCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Wrench,
  Droplets,
  Zap,
  Shield,
  Star,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  const services = [
    {
      title: "Plomberie d'Excellence",
      description:
        "Solutions sur-mesure avec matériaux premium et artisans certifiés. L'art de la plomberie au service de votre luxe.",
      features: [
        "Matériaux haut de gamme",
        "Artisans certifiés RGE",
        "Garantie décennale",
        "Design sur-mesure",
      ],
      icon: <Wrench className="w-8 h-8" />,
      delay: 0,
    },
    {
      title: "Intervention Prioritaire",
      description:
        "Service d'urgence 24/7 avec intervention garantie sous 90 minutes. Disponibilité absolue pour votre tranquillité.",
      features: [
        "Intervention < 90min",
        "Service 24/7/365",
        "Diagnostic immédiat",
        "Devis en ligne",
      ],
      icon: <Zap className="w-8 h-8" />,
      delay: 100,
    },
    {
      title: "Confort & Innovation",
      description:
        "Solutions intelligentes et éco-responsables pour un habitat moderne. Technologie de pointe et économies d'énergie.",
      features: [
        "Systèmes connectés",
        "Economies d'énergie",
        "Audit thermique",
        "Innovation verte",
      ],
      icon: <Droplets className="w-8 h-8" />,
      delay: 200,
    },
  ];

  const testimonials = [
    {
      name: "Alexandra Dubois",
      role: "Architecte d'intérieur - Paris 8ème",
      content:
        "Excellence absolue. LZ Solutions a transformé une rénovation complexe en chef-d'œuvre. Leur attention aux détails et leur savoir-faire exceptionnel dépassent toutes les attentes.",
      rating: 5,
    },
    {
      name: "Martin Laurent",
      role: "Directeur Restaurant étoilé",
      content:
        "Intervention d'urgence impeccable en pleine service du soir. Professionalisme, discrétion et efficacité. Un partenaire de confiance pour notre établissement premium.",
      rating: 5,
    },
    {
      name: "Sophie Valois",
      role: "Propriétaire Villa - Neuilly",
      content:
        "Rénovation complète de nos salles d'eau avec des matériaux d'exception. Équipe d'artisans remarquable, travail d'une précision chirurgicale. Luxe et perfection.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-secondary/90 z-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-muted/20 rounded-full blur-2xl animate-pulse delay-500"></div>
        </div>

        <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-bold text-gradient font-mono mb-6 leading-tight tracking-tight">
              L'excellence
            </h1>
            <h2 className="text-4xl md:text-6xl font-light text-foreground/90 font-mono mb-8 leading-tight">
              en plomberie
            </h2>
          </div>
          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed text-muted-foreground font-light">
            Service d'exception pour projets haut de gamme. Artisans certifiés,
            matériaux premium et garantie décennale pour votre tranquillité
            absolue.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              size="lg"
              className="btn-luxury bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg px-8 py-4"
            >
              <Phone className="w-5 h-5 mr-3" />
              Intervention Prioritaire
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-border/50 text-foreground hover:bg-accent hover:text-foreground font-semibold text-lg px-8 py-4"
            >
              Devis Personnalisé
              <ArrowRight className="w-5 h-5 ml-3" />
            </Button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center space-y-2">
            <div className="w-6 h-10 border border-foreground/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-foreground/60 rounded-full mt-2 animate-bounce"></div>
            </div>
            <span className="text-xs text-muted-foreground uppercase tracking-widest">
              Découvrir
            </span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-gradient-to-b from-background to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold font-mono mb-6">
              Services
              <span className="text-gradient"> Premium</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto font-light leading-relaxed">
              Solutions d'excellence conçues pour les exigences les plus
              élevées. L'art de la plomberie meets luxury living.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 bg-gradient-to-b from-secondary/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold font-mono text-foreground mb-8">
                15 ans d'excellence
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed font-light">
                Depuis 2010, LZ Solutions incarne l'excellence dans l'art de la
                plomberie haut de gamme. Notre maîtrise technique et notre sens
                esthétique transforment chaque projet en chef-d'œuvre.
              </p>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed font-light">
                L'engagement absolu : matériaux d'exception, garantie décennale,
                et service client premium. Votre satisfaction est notre
                signature.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary" />
                  <span className="text-foreground">15+ ans d'expertise</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary" />
                  <span className="text-foreground">
                    5000+ clients prestige
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary" />
                  <span className="text-foreground">
                    Intervention {"<"} 90min
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary" />
                  <span className="text-foreground">Garantie décennale</span>
                </div>
              </div>

              <Button
                size="lg"
                className="btn-luxury bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3"
              >
                Notre Histoire
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-primary/10 to-accent/20 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-border/30">
                <div className="text-center">
                  <Shield className="w-24 h-24 text-primary mx-auto mb-6" />
                  <p className="text-3xl font-bold font-mono text-foreground mb-3">
                    Qualité Certifiée
                  </p>
                  <p className="text-muted-foreground text-lg">
                    Artisans certifiés RGE et assurances professionnelles
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-gradient-to-b from-background to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold font-mono mb-6">
              Témoignages
              <span className="text-gradient"> d'Excellence</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto font-light leading-relaxed">
              La confiance de notre clientèle prestige est la meilleure preuve
              de notre savoir-faire exceptionnel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-luxury p-8 group">
                <CardContent className="p-0">
                  <div className="flex mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-primary fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-8 italic leading-relaxed font-light text-lg">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className="font-semibold font-mono text-foreground text-lg">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {testimonial.role}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-muted relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold font-mono mb-8">
            Transformez votre
            <span className="block text-gradient"> espace de vie</span>
          </h2>
          <p className="text-xl mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            Contactez nos experts pour un diagnostic complet et une solution
            sur-mesure. Votre projet haut de gamme mérite l'excellence absolue.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
            >
              <Phone className="w-5 h-5 mr-3" />
              01 23 45 67 89
            </Button>
            <Button
              variant="outline"
              size="lg"
            >
              <Mail className="w-5 h-5 mr-3" />
              Contact Premium
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
