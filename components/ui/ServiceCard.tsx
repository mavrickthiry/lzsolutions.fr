import { Card, CardContent, CardHeader } from "./card";
import { Button } from "./button";
import { Wrench, Droplets, Zap, Shield, Clock, CheckCircle, ArrowRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  delay?: number;
}

const ServiceCard = ({ title, description, features, icon, delay = 0 }: ServiceCardProps) => {
  return (
    <Card 
      className="card-luxury group relative overflow-hidden border-border/30 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/5"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors duration-500"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/5 rounded-full blur-xl group-hover:bg-accent/10 transition-colors duration-500"></div>
      
      <CardHeader className="text-center relative z-10 pb-6">
        <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
          <div className="text-primary group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
        </div>
        <h3 className="text-2xl font-bold font-mono text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed font-light">
          {description}
        </p>
      </CardHeader>
      
      <CardContent className="relative z-10">
        <ul className="space-y-4 mb-8">
          {features.map((feature, index) => (
            <li 
              key={index} 
              className="flex items-center space-x-3 group/item"
              style={{ animationDelay: `${delay + index * 100}ms` }}
            >
              <CheckCircle className="w-5 h-5 text-primary shrink-0 group-hover/item:scale-110 transition-transform duration-300" />
              <span className="text-foreground/80 group-hover/item:text-foreground transition-colors duration-300 font-light">
                {feature}
              </span>
            </li>
          ))}
        </ul>
        <Button 
          variant="outline" 
          className="w-full btn-luxury border-border/50 bg-background/50 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 font-semibold group-hover:shadow-lg group-hover:shadow-primary/20"
        >
          Découvrir le service
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default ServiceCard;
