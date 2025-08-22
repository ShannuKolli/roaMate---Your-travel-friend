import Hero from "@/components/Hero";
import { ArrowRight, CheckCircle, Globe, Calculator, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <Hero />
      
      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need to Travel Smart
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              roaMate brings together all the essential tools for modern travelers in one beautiful, easy-to-use platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link to="/checklist">
              <Card className="p-6 hover:shadow-travel transition-smooth cursor-pointer group">
                <CheckCircle className="h-12 w-12 text-accent mb-4 group-hover:scale-110 transition-bounce" />
                <h3 className="text-xl font-semibold mb-2">Smart Checklist</h3>
                <p className="text-muted-foreground mb-4">
                  Never forget essentials with our comprehensive, categorized packing lists.
                </p>
                <Button variant="ghost" size="sm" className="group-hover:text-primary">
                  Start Packing <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Card>
            </Link>

            <Link to="/currency">
              <Card className="p-6 hover:shadow-travel transition-smooth cursor-pointer group">
                <Calculator className="h-12 w-12 text-secondary mb-4 group-hover:scale-110 transition-bounce" />
                <h3 className="text-xl font-semibold mb-2">Currency Converter</h3>
                <p className="text-muted-foreground mb-4">
                  Get real-time exchange rates for accurate budget planning.
                </p>
                <Button variant="ghost" size="sm" className="group-hover:text-primary">
                  Convert Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Card>
            </Link>

            <Link to="/destinations">
              <Card className="p-6 hover:shadow-travel transition-smooth cursor-pointer group">
                <Globe className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-bounce" />
                <h3 className="text-xl font-semibold mb-2">Destinations</h3>
                <p className="text-muted-foreground mb-4">
                  Discover amazing places with detailed guides and recommendations.
                </p>
                <Button variant="ghost" size="sm" className="group-hover:text-primary">
                  Explore <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Card>
            </Link>

            <Link to="/planning">
              <Card className="p-6 hover:shadow-travel transition-smooth cursor-pointer group">
                <MapPin className="h-12 w-12 text-primary-glow mb-4 group-hover:scale-110 transition-bounce" />
                <h3 className="text-xl font-semibold mb-2">Trip Planning</h3>
                <p className="text-muted-foreground mb-4">
                  Get personalized itineraries and budget estimates for your trip.
                </p>
                <Button variant="ghost" size="sm" className="group-hover:text-primary">
                  Plan Trip <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-hero-gradient">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-background mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-background/90 mb-8 max-w-2xl mx-auto">
            Join thousands of travelers who trust roaMate to make their adventures seamless and unforgettable.
          </p>
          <Button variant="secondary" size="lg" className="shadow-float">
            Get Started Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </>
  );
};

export default Home;