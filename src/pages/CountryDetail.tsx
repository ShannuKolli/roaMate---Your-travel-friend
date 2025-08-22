import { useParams, Navigate } from "react-router-dom";
import { MapPin, Star, Clock, Camera, Utensils, Bed, Car } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const CountryDetail = () => {
  const { countryId } = useParams();

  const countryData: { [key: string]: any } = {
    japan: {
      name: "Japan",
      flag: "🇯🇵",
      capital: "Tokyo",
      currency: "JPY (¥)",
      language: "Japanese",
      timezone: "JST (UTC+9)",
      bestTime: "March-May (Spring) & September-November (Autumn)",
      description: "Japan seamlessly blends ancient traditions with cutting-edge technology. From the bustling streets of Tokyo to the serene temples of Kyoto, this island nation offers unforgettable experiences.",
      highlights: [
        "Experience the famous cherry blossom season",
        "Visit ancient temples and shrines in Kyoto",
        "Enjoy world-class cuisine including sushi and ramen",
        "Witness the efficiency of Japanese bullet trains",
        "Explore the pop culture hub of Harajuku"
      ],
      places: [
        { name: "Tokyo", description: "Capital city with modern skyscrapers and traditional neighborhoods", rating: 4.8 },
        { name: "Kyoto", description: "Former capital famous for temples, gardens, and geishas", rating: 4.9 },
        { name: "Mount Fuji", description: "Iconic snow-capped volcano and spiritual symbol", rating: 4.7 },
        { name: "Osaka", description: "Food capital known for street food and vibrant nightlife", rating: 4.6 },
        { name: "Hiroshima", description: "Historic city with Peace Memorial Park and nearby Miyajima", rating: 4.5 },
        { name: "Nara", description: "Ancient capital with friendly deer roaming freely", rating: 4.6 }
      ],
      restaurants: [
        { name: "Sukiyabashi Jiro", type: "Sushi", location: "Tokyo", rating: 4.9, price: "$$$$" },
        { name: "Ramen Yashichi", type: "Ramen", location: "Tokyo", rating: 4.7, price: "$$" },
        { name: "Kikunoi", type: "Kaiseki", location: "Kyoto", rating: 4.8, price: "$$$$" },
        { name: "Okonomiyaki Mizuno", type: "Okonomiyaki", location: "Osaka", rating: 4.6, price: "$$" },
        { name: "Tempura Daikou", type: "Tempura", location: "Tokyo", rating: 4.5, price: "$$$" }
      ]
    },
    france: {
      name: "France",
      flag: "🇫🇷",
      capital: "Paris",
      currency: "EUR (€)",
      language: "French", 
      timezone: "CET (UTC+1)",
      bestTime: "April-June & September-October",
      description: "France captivates with its romantic cities, world-renowned cuisine, and rich cultural heritage. From the Eiffel Tower to the French Riviera, every corner tells a story.",
      highlights: [
        "Marvel at iconic landmarks like the Eiffel Tower",
        "Explore world-class museums including the Louvre",
        "Savor exquisite French cuisine and wine",
        "Stroll through charming villages in Provence",
        "Experience the glamour of the French Riviera"
      ],
      places: [
        { name: "Paris", description: "City of Light with iconic landmarks and museums", rating: 4.8 },
        { name: "Nice", description: "French Riviera gem with beautiful beaches", rating: 4.7 },
        { name: "Lyon", description: "Gastronomic capital with Renaissance architecture", rating: 4.6 },
        { name: "Bordeaux", description: "Wine capital with stunning 18th-century architecture", rating: 4.5 },
        { name: "Marseille", description: "Historic port city with Mediterranean charm", rating: 4.4 },
        { name: "Strasbourg", description: "European capital with German influences", rating: 4.5 }
      ],
      restaurants: [
        { name: "Le Jules Verne", type: "French Fine Dining", location: "Paris", rating: 4.8, price: "$$$$" },
        { name: "L'As du Fallafel", type: "Middle Eastern", location: "Paris", rating: 4.6, price: "$" },
        { name: "Paul Bocuse", type: "French Cuisine", location: "Lyon", rating: 4.9, price: "$$$$" },
        { name: "La Petite Maison", type: "Mediterranean", location: "Nice", rating: 4.7, price: "$$$" },
        { name: "Le Comptoir du Relais", type: "Bistro", location: "Paris", rating: 4.5, price: "$$" }
      ]
    }
    // Add more countries as needed...
  };

  const country = countryData[countryId || ""];

  if (!country) {
    return <Navigate to="/destinations" replace />;
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-8xl mb-4">{country.flag}</div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {country.name}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
            {country.description}
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center text-sm">
            <Badge variant="outline" className="px-3 py-1">
              <MapPin className="h-3 w-3 mr-1" />
              Capital: {country.capital}
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              Currency: {country.currency}
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              Language: {country.language}
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              <Clock className="h-3 w-3 mr-1" />
              {country.timezone}
            </Badge>
          </div>
        </div>

        {/* Key Info */}
        <Card className="p-6 mb-8 bg-hero-gradient text-background">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Clock className="mr-2 h-5 w-5" />
            Best Time to Visit
          </h2>
          <p className="text-lg">{country.bestTime}</p>
        </Card>

        {/* Highlights */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Why Visit {country.name}?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {country.highlights.map((highlight: string, index: number) => (
              <Card key={index} className="p-4 hover:shadow-card transition-smooth">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Star className="h-3 w-3 text-accent" />
                  </div>
                  <p className="text-sm text-foreground">{highlight}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Places to Visit */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
            <Camera className="mr-2 h-6 w-6 text-primary" />
            Must-Visit Places
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {country.places.map((place: any, index: number) => (
              <Card key={index} className="p-6 hover:shadow-travel transition-smooth">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground">{place.name}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-secondary fill-current" />
                    <span className="text-sm font-medium">{place.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{place.description}</p>
                <Button variant="outline" size="sm" className="w-full">
                  Learn More
                </Button>
              </Card>
            ))}
          </div>
        </div>

        {/* Restaurants */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
            <Utensils className="mr-2 h-6 w-6 text-secondary" />
            Top Restaurants
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {country.restaurants.map((restaurant: any, index: number) => (
              <Card key={index} className="p-6 hover:shadow-card transition-smooth">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-foreground">{restaurant.name}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-secondary fill-current" />
                    <span className="text-sm font-medium">{restaurant.rating}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                  <span>{restaurant.type}</span>
                  <span>•</span>
                  <span>{restaurant.location}</span>
                  <span>•</span>
                  <span className="font-medium">{restaurant.price}</span>
                </div>
                <Button variant="ghost" size="sm">
                  View Details
                </Button>
              </Card>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg">
              <MapPin className="mr-2 h-5 w-5" />
              Plan Trip to {country.name}
            </Button>
            <Button variant="travel" size="lg">
              <Bed className="mr-2 h-5 w-5" />
              Find Hotels
            </Button>
            <Button variant="accent" size="lg">
              <Car className="mr-2 h-5 w-5" />
              Book Transportation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetail;