import { ArrowRight, MapPin, Clock, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useTheme } from "./ThemeProvider";
import heroImageLight from "@/assets/clean-tourism-hero.svg";
import heroImageDark from "@/assets/clean-tourism-hero-dark.svg";

const Hero = () => {
  const { theme } = useTheme();
  const heroImage = theme === "dark" ? heroImageDark : heroImageLight;
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-background mb-6 drop-shadow-lg">
            Escape the ordinary.
            <span className="block bg-sunset-gradient bg-clip-text text-transparent">
              Your next trip is a portal to the extraordinary
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-background/90 mb-8 max-w-2xl mx-auto drop-shadow-md">
            From packing checklists to currency conversion, destination guides to trip planning - 
            roaMate has everything you need for your next unforgettable journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button variant="hero" size="lg" className="group">
              Start Planning
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="bg-background/10 backdrop-blur-sm border-background/30 text-background hover:bg-background/20">
              Explore Destinations
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="p-6 bg-background/10 backdrop-blur-sm border-background/20 shadow-float hover:shadow-travel transition-smooth">
              <MapPin className="h-8 w-8 text-accent mb-4 mx-auto" />
              <h3 className="text-lg font-semibold text-background mb-2">Smart Planning</h3>
              <p className="text-background/80 text-sm">
                Get personalized itineraries and expense breakdowns for any destination
              </p>
            </Card>

            <Card className="p-6 bg-background/10 backdrop-blur-sm border-background/20 shadow-float hover:shadow-travel transition-smooth">
              <Clock className="h-8 w-8 text-secondary mb-4 mx-auto" />
              <h3 className="text-lg font-semibold text-background mb-2">Never Forget</h3>
              <p className="text-background/80 text-sm">
                Comprehensive packing checklists organized by category
              </p>
            </Card>

            <Card className="p-6 bg-background/10 backdrop-blur-sm border-background/20 shadow-float hover:shadow-travel transition-smooth">
              <Heart className="h-8 w-8 text-primary-glow mb-4 mx-auto" />
              <h3 className="text-lg font-semibold text-background mb-2">Easy Conversion</h3>
              <p className="text-background/80 text-sm">
                Real-time currency converter for budget planning
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;