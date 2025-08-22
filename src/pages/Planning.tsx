import { useState } from "react";
import { Calendar, MapPin, DollarSign, Car, Utensils, Bed, Camera } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const Planning = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [tripDays, setTripDays] = useState<string>("");
  const [showResults, setShowResults] = useState(false);

  const countries = [
    "Japan", "France", "Italy", "Thailand", "Spain", "Australia", "United States", "United Kingdom",
    "Germany", "Netherlands", "Switzerland", "Canada", "New Zealand", "South Korea", "Singapore"
  ];

  const generatePlan = () => {
    if (selectedCountry && tripDays) {
      setShowResults(true);
    }
  };

  // Mock data based on selected country and days
  const getMockData = () => {
    const days = parseInt(tripDays) || 7;
    const baseDaily = selectedCountry === "Switzerland" ? 120 : 
                     selectedCountry === "Japan" ? 100 :
                     selectedCountry === "Thailand" ? 50 : 80;

    const expenses = {
      accommodation: Math.round(baseDaily * 0.4 * days),
      food: Math.round(baseDaily * 0.3 * days),
      transportation: Math.round(baseDaily * 0.2 * days),
      activities: Math.round(baseDaily * 0.1 * days),
      total: Math.round(baseDaily * days)
    };

    const places = {
      "Japan": ["Senso-ji Temple", "Tokyo Skytree", "Meiji Shrine", "Shibuya Crossing", "Tsukiji Fish Market", "Imperial Palace", "Harajuku District"],
      "France": ["Eiffel Tower", "Louvre Museum", "Notre-Dame Cathedral", "Champs-Élysées", "Montmartre", "Palace of Versailles", "Arc de Triomphe"],
      "Italy": ["Colosseum", "Vatican Museums", "Trevi Fountain", "Pantheon", "Roman Forum", "Spanish Steps", "Castel Sant'Angelo"],
      "Thailand": ["Grand Palace", "Wat Pho Temple", "Chatuchak Market", "Floating Markets", "Khao San Road", "Jim Thompson House", "Lumpini Park"],
      "default": ["City Center", "Historical District", "Local Markets", "Cultural Sites", "Scenic Viewpoints", "Museums", "Parks & Recreation"]
    };

    return {
      expenses,
      places: places[selectedCountry as keyof typeof places] || places.default
    };
  };

  const mockData = showResults ? getMockData() : null;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Plan Your Perfect Trip
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get personalized itineraries and budget estimates tailored to your destination and trip duration.
          </p>
        </div>

        {/* Planning Form */}
        <Card className="p-8 mb-8 shadow-travel">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="country" className="text-base font-semibold">Destination Country</Label>
              <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                <SelectTrigger id="country">
                  <SelectValue placeholder="Choose your destination" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="days" className="text-base font-semibold">Trip Duration</Label>
              <div className="relative">
                <Input
                  id="days"
                  type="number"
                  min="1"
                  max="30"
                  value={tripDays}
                  onChange={(e) => setTripDays(e.target.value)}
                  placeholder="Number of days"
                  className="pr-16"
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground text-sm">
                  days
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Button 
              variant="hero" 
              size="lg"
              onClick={generatePlan}
              disabled={!selectedCountry || !tripDays}
            >
              <Calendar className="mr-2 h-5 w-5" />
              Generate Trip Plan
            </Button>
          </div>
        </Card>

        {/* Results */}
        {showResults && mockData && (
          <div className="space-y-8">
            {/* Budget Breakdown */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
                <DollarSign className="mr-2 h-6 w-6 text-primary" />
                Estimated Budget for {tripDays} Days in {selectedCountry}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <Card className="p-4 bg-primary/10 border-primary/20">
                  <Bed className="h-6 w-6 text-primary mb-2" />
                  <div className="text-sm text-muted-foreground">Accommodation</div>
                  <div className="text-xl font-bold text-foreground">${mockData.expenses.accommodation}</div>
                </Card>

                <Card className="p-4 bg-secondary/10 border-secondary/20">
                  <Utensils className="h-6 w-6 text-secondary mb-2" />
                  <div className="text-sm text-muted-foreground">Food & Dining</div>
                  <div className="text-xl font-bold text-foreground">${mockData.expenses.food}</div>
                </Card>

                <Card className="p-4 bg-accent/10 border-accent/20">
                  <Car className="h-6 w-6 text-accent mb-2" />
                  <div className="text-sm text-muted-foreground">Transportation</div>
                  <div className="text-xl font-bold text-foreground">${mockData.expenses.transportation}</div>
                </Card>

                <Card className="p-4 bg-primary-glow/10 border-primary-glow/20">
                  <Camera className="h-6 w-6 text-primary-glow mb-2" />
                  <div className="text-sm text-muted-foreground">Activities</div>
                  <div className="text-xl font-bold text-foreground">${mockData.expenses.activities}</div>
                </Card>
              </div>

              <Card className="p-6 bg-hero-gradient text-background">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Total Estimated Budget</h3>
                  <div className="text-4xl font-bold">${mockData.expenses.total}</div>
                  <p className="text-sm opacity-90 mt-2">
                    Approximately ${Math.round(mockData.expenses.total / parseInt(tripDays))} per day
                  </p>
                </div>
              </Card>
            </div>

            {/* Top Places to Visit */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
                <MapPin className="mr-2 h-6 w-6 text-accent" />
                Top Places to Visit in {selectedCountry}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockData.places.slice(0, parseInt(tripDays) > 7 ? 9 : 6).map((place, index) => (
                  <Card key={index} className="p-4 hover:shadow-card transition-smooth">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{place}</h4>
                        <Badge variant="outline" className="text-xs mt-1">
                          Must Visit
                        </Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <Card className="mt-6 p-6 bg-muted/50">
                <h4 className="font-semibold text-foreground mb-3">💡 Travel Tips for {selectedCountry}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                  <div>
                    <strong>Best time to visit:</strong> Check seasonal weather patterns
                  </div>
                  <div>
                    <strong>Local currency:</strong> Research exchange rates beforehand  
                  </div>
                  <div>
                    <strong>Transportation:</strong> Consider getting local transport passes
                  </div>
                  <div>
                    <strong>Language:</strong> Download translation apps if needed
                  </div>
                </div>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="default" size="lg">
                Save This Plan
              </Button>
              <Button variant="outline" size="lg">
                Share with Friends
              </Button>
              <Button variant="ghost" onClick={() => setShowResults(false)}>
                Plan Another Trip
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Planning;