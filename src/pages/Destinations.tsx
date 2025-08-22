import { useState } from "react";
import { Search, MapPin, Star, Users, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

// Import destination images
import japanImg from "@/assets/destinations/japan.jpg";
import franceImg from "@/assets/destinations/france.jpg";
import italyImg from "@/assets/destinations/italy.jpg";
import thailandImg from "@/assets/destinations/thailand.jpg";
import australiaImg from "@/assets/destinations/australia.jpg";
import indiaImg from "@/assets/destinations/india.jpg";
import philippinesImg from "@/assets/destinations/philippines.jpg";
import nepaleImg from "@/assets/destinations/nepal.jpg";
import myanmarImg from "@/assets/destinations/myanmar.jpg";
import singaporeImg from "@/assets/destinations/singapore.jpg";

const Destinations = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const countries = [
    // Asia
    {
      id: "japan",
      name: "Japan",
      flag: "🇯🇵",
      image: japanImg,
      continent: "Asia",
      capital: "Tokyo",
      currency: "JPY",
      bestTime: "Mar-May, Sep-Nov",
      highlights: ["Tokyo", "Kyoto", "Mount Fuji", "Osaka"],
      rating: 4.8,
      visitors: "31.9M",
      description: "Land of the rising sun with ancient traditions and modern marvels"
    },
    {
      id: "china",
      name: "China",
      flag: "🇨🇳",
      image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Beijing",
      currency: "CNY",
      bestTime: "Mar-May, Sep-Nov",
      highlights: ["Great Wall", "Shanghai", "Xi'an", "Guilin"],
      rating: 4.5,
      visitors: "65.7M",
      description: "Ancient civilization with modern cities and breathtaking landscapes"
    },
    {
      id: "south-korea",
      name: "South Korea",
      flag: "🇰🇷",
      image: "https://images.unsplash.com/photo-1538485399081-7c8ce013aeea?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Seoul",
      currency: "KRW",
      bestTime: "Mar-May, Sep-Nov",
      highlights: ["Seoul", "Busan", "Jeju Island", "Gyeongju"],
      rating: 4.6,
      visitors: "17.5M",
      description: "Dynamic blend of traditional culture and cutting-edge technology"
    },
    {
      id: "thailand",
      name: "Thailand",
      flag: "🇹🇭",
      image: thailandImg,
      continent: "Asia",
      capital: "Bangkok", 
      currency: "THB",
      bestTime: "Nov-Apr",
      highlights: ["Bangkok", "Phuket", "Chiang Mai", "Krabi"],
      rating: 4.5,
      visitors: "39.8M",
      description: "Tropical paradise with rich culture and warm hospitality"
    },
    {
      id: "vietnam",
      name: "Vietnam",
      flag: "🇻🇳",
      image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Hanoi",
      currency: "VND",
      bestTime: "Feb-Apr, Aug-Oct",
      highlights: ["Hanoi", "Ho Chi Minh City", "Ha Long Bay", "Hoi An"],
      rating: 4.4,
      visitors: "18.0M",
      description: "Stunning landscapes, rich history, and incredible cuisine"
    },
    {
      id: "malaysia",
      name: "Malaysia",
      flag: "🇲🇾",
      image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f11?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Kuala Lumpur",
      currency: "MYR",
      bestTime: "Mar-Oct",
      highlights: ["Kuala Lumpur", "Penang", "Langkawi", "Malacca"],
      rating: 4.3,
      visitors: "26.1M",
      description: "Diverse culture, modern cities, and pristine rainforests"
    },
    {
      id: "singapore",
      name: "Singapore",
      flag: "🇸🇬",
      image: singaporeImg,
      continent: "Asia",
      capital: "Singapore",
      currency: "SGD",
      bestTime: "Feb-Apr, Jul-Sep",
      highlights: ["Marina Bay", "Gardens by the Bay", "Sentosa", "Chinatown"],
      rating: 4.7,
      visitors: "19.1M",
      description: "Modern city-state with perfect blend of nature and urban life"
    },
    {
      id: "indonesia",
      name: "Indonesia",
      flag: "🇮🇩",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Jakarta",
      currency: "IDR",
      bestTime: "May-Sep",
      highlights: ["Bali", "Jakarta", "Yogyakarta", "Komodo Island"],
      rating: 4.4,
      visitors: "16.1M",
      description: "Island paradise with diverse cultures and stunning natural beauty"
    },
    {
      id: "philippines",
      name: "Philippines",
      flag: "🇵🇭",
      image: philippinesImg,
      continent: "Asia",
      capital: "Manila",
      currency: "PHP",
      bestTime: "Dec-May",
      highlights: ["Boracay", "Palawan", "Bohol", "Cebu"],
      rating: 4.4,
      visitors: "8.3M",
      description: "Tropical island paradise with pristine beaches and rich marine life"
    },
    {
      id: "india",
      name: "India",
      flag: "🇮🇳",
      image: indiaImg,
      continent: "Asia",
      capital: "New Delhi",
      currency: "INR",
      bestTime: "Oct-Mar",
      highlights: ["Delhi", "Mumbai", "Goa", "Rajasthan"],
      rating: 4.3,
      visitors: "17.9M",
      description: "Incredible diversity of culture, colors, and spiritual experiences"
    },
    {
      id: "sri-lanka",
      name: "Sri Lanka",
      flag: "🇱🇰",
      image: "https://images.unsplash.com/photo-1565967511849-76a60a516170?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Colombo",
      currency: "LKR",
      bestTime: "Dec-Mar",
      highlights: ["Colombo", "Kandy", "Galle", "Sigiriya"],
      rating: 4.2,
      visitors: "2.3M",
      description: "Tea plantations, ancient temples, and pristine beaches"
    },
    {
      id: "nepal",
      name: "Nepal",
      flag: "🇳🇵",
      image: nepaleImg,
      continent: "Asia",
      capital: "Kathmandu",
      currency: "NPR",
      bestTime: "Oct-Dec, Mar-May",
      highlights: ["Everest Base Camp", "Kathmandu", "Pokhara", "Annapurna"],
      rating: 4.6,
      visitors: "1.2M",
      description: "Home to the world's highest peaks and ancient Buddhist culture"
    },
    {
      id: "bangladesh",
      name: "Bangladesh",
      flag: "🇧🇩",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Dhaka",
      currency: "BDT",
      bestTime: "Nov-Mar",
      highlights: ["Dhaka", "Chittagong", "Sylhet", "Cox's Bazar"],
      rating: 3.8,
      visitors: "0.5M",
      description: "Rich cultural heritage and the world's longest natural sea beach"
    },
    {
      id: "myanmar",
      name: "Myanmar",
      flag: "🇲🇲",
      image: myanmarImg,
      continent: "Asia",
      capital: "Naypyidaw",
      currency: "MMK",
      bestTime: "Oct-Mar",
      highlights: ["Bagan", "Yangon", "Inle Lake", "Mandalay"],
      rating: 4.2,
      visitors: "4.4M",
      description: "Golden pagodas and untouched cultural treasures await discovery"
    },
    {
      id: "cambodia",
      name: "Cambodia",
      flag: "🇰🇭",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Phnom Penh",
      currency: "KHR",
      bestTime: "Nov-Mar",
      highlights: ["Angkor Wat", "Phnom Penh", "Siem Reap", "Sihanoukville"],
      rating: 4.3,
      visitors: "6.6M",
      description: "Ancient temples, rich history, and warm Khmer hospitality"
    },
    {
      id: "laos",
      name: "Laos",
      flag: "🇱🇦",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Vientiane",
      currency: "LAK",
      bestTime: "Nov-Mar",
      highlights: ["Luang Prabang", "Vientiane", "Vang Vieng", "Pakse"],
      rating: 4.1,
      visitors: "4.7M",
      description: "Serene Buddhist temples and untouched natural beauty"
    },
    {
      id: "mongolia",
      name: "Mongolia",
      flag: "🇲🇳",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Ulaanbaatar",
      currency: "MNT",
      bestTime: "Jun-Aug",
      highlights: ["Ulaanbaatar", "Gobi Desert", "Lake Khövsgöl", "Karakorum"],
      rating: 4.0,
      visitors: "0.5M",
      description: "Vast steppes, nomadic culture, and the legacy of Genghis Khan"
    },
    {
      id: "kazakhstan",
      name: "Kazakhstan",
      flag: "🇰🇿",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Nur-Sultan",
      currency: "KZT",
      bestTime: "May-Sep",
      highlights: ["Almaty", "Nur-Sultan", "Lake Balkhash", "Charyn Canyon"],
      rating: 3.9,
      visitors: "8.5M",
      description: "Vast landscapes from steppes to mountains and modern cities"
    },
    {
      id: "uzbekistan",
      name: "Uzbekistan",
      flag: "🇺🇿",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Tashkent",
      currency: "UZS",
      bestTime: "Mar-May, Sep-Nov",
      highlights: ["Samarkand", "Bukhara", "Tashkent", "Khiva"],
      rating: 4.2,
      visitors: "6.7M",
      description: "Silk Road cities with stunning Islamic architecture"
    },
    {
      id: "kyrgyzstan",
      name: "Kyrgyzstan",
      flag: "🇰🇬",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Bishkek",
      currency: "KGS",
      bestTime: "Jun-Aug",
      highlights: ["Bishkek", "Lake Issyk-Kul", "Song Kol", "Osh"],
      rating: 4.0,
      visitors: "8.7M",
      description: "Mountainous landscapes and nomadic traditions"
    },
    {
      id: "tajikistan",
      name: "Tajikistan",
      flag: "🇹🇯",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Dushanbe",
      currency: "TJS",
      bestTime: "May-Sep",
      highlights: ["Dushanbe", "Pamir Mountains", "Ismaili Centre", "Fann Mountains"],
      rating: 3.8,
      visitors: "1.3M",
      description: "Rugged mountains and ancient Silk Road heritage"
    },
    {
      id: "turkmenistan",
      name: "Turkmenistan",
      flag: "🇹🇲",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Ashgabat",
      currency: "TMT",
      bestTime: "Mar-May, Sep-Nov",
      highlights: ["Ashgabat", "Darvaza Gas Crater", "Merv", "Kunya-Urgench"],
      rating: 3.7,
      visitors: "0.3M",
      description: "Desert landscapes and ancient archaeological sites"
    },
    {
      id: "afghanistan",
      name: "Afghanistan",
      flag: "🇦🇫",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Kabul",
      currency: "AFN",
      bestTime: "Mar-May, Sep-Nov",
      highlights: ["Kabul", "Bamiyan", "Herat", "Kandahar"],
      rating: 3.5,
      visitors: "0.6M",
      description: "Ancient history and stunning mountain landscapes"
    },
    {
      id: "pakistan",
      name: "Pakistan",
      flag: "🇵🇰",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Islamabad",
      currency: "PKR",
      bestTime: "Oct-Mar",
      highlights: ["Lahore", "Karachi", "Islamabad", "Hunza Valley"],
      rating: 3.9,
      visitors: "1.0M",
      description: "Diverse landscapes from mountains to deserts and rich cultural heritage"
    },
    {
      id: "iran",
      name: "Iran",
      flag: "🇮🇷",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Tehran",
      currency: "IRR",
      bestTime: "Mar-May, Sep-Nov",
      highlights: ["Tehran", "Isfahan", "Shiraz", "Persepolis"],
      rating: 4.1,
      visitors: "7.9M",
      description: "Ancient Persian civilization with stunning architecture and rich culture"
    },
    {
      id: "iraq",
      name: "Iraq",
      flag: "🇮🇶",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Baghdad",
      currency: "IQD",
      bestTime: "Mar-May, Oct-Nov",
      highlights: ["Baghdad", "Basra", "Erbil", "Mosul"],
      rating: 3.4,
      visitors: "1.5M",
      description: "Cradle of civilization with ancient Mesopotamian heritage"
    },
    {
      id: "kuwait",
      name: "Kuwait",
      flag: "🇰🇼",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Kuwait City",
      currency: "KWD",
      bestTime: "Nov-Mar",
      highlights: ["Kuwait City", "Kuwait Towers", "Failaka Island", "Al Kout Beach"],
      rating: 3.8,
      visitors: "0.4M",
      description: "Modern Gulf state with rich oil heritage and cultural sites"
    },
    {
      id: "saudi-arabia",
      name: "Saudi Arabia",
      flag: "🇸🇦",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Riyadh",
      currency: "SAR",
      bestTime: "Nov-Mar",
      highlights: ["Mecca", "Medina", "Riyadh", "Jeddah"],
      rating: 4.0,
      visitors: "17.5M",
      description: "Holy sites of Islam and modern Arabian culture"
    },
    {
      id: "yemen",
      name: "Yemen",
      flag: "🇾🇪",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Sana'a",
      currency: "YER",
      bestTime: "Oct-Mar",
      highlights: ["Sana'a", "Aden", "Socotra", "Shibam"],
      rating: 3.3,
      visitors: "0.4M",
      description: "Ancient architecture and unique island biodiversity"
    },
    {
      id: "oman",
      name: "Oman",
      flag: "🇴🇲",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Muscat",
      currency: "OMR",
      bestTime: "Oct-Apr",
      highlights: ["Muscat", "Salalah", "Nizwa", "Wahiba Sands"],
      rating: 4.2,
      visitors: "4.1M",
      description: "Traditional Arabian culture with stunning desert and mountain landscapes"
    },
    {
      id: "uae",
      name: "United Arab Emirates",
      flag: "🇦🇪",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Abu Dhabi",
      currency: "AED",
      bestTime: "Nov-Mar",
      highlights: ["Dubai", "Abu Dhabi", "Sharjah", "Fujairah"],
      rating: 4.5,
      visitors: "22.2M",
      description: "Ultra-modern cities with traditional Arabian heritage"
    },
    {
      id: "qatar",
      name: "Qatar",
      flag: "🇶🇦",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Doha",
      currency: "QAR",
      bestTime: "Nov-Mar",
      highlights: ["Doha", "The Pearl", "Katara", "Souq Waqif"],
      rating: 4.1,
      visitors: "2.1M",
      description: "Modern Gulf state with rich cultural heritage and futuristic architecture"
    },
    {
      id: "bahrain",
      name: "Bahrain",
      flag: "🇧🇭",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Manama",
      currency: "BHD",
      bestTime: "Nov-Mar",
      highlights: ["Manama", "Muharraq", "Al Areen", "Bahrain Fort"],
      rating: 3.9,
      visitors: "12.1M",
      description: "Island nation with ancient history and modern development"
    },
    {
      id: "jordan",
      name: "Jordan",
      flag: "🇯🇴",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Amman",
      currency: "JOD",
      bestTime: "Mar-May, Sep-Nov",
      highlights: ["Petra", "Amman", "Dead Sea", "Wadi Rum"],
      rating: 4.4,
      visitors: "5.1M",
      description: "Ancient wonders including the legendary city of Petra"
    },
    {
      id: "lebanon",
      name: "Lebanon",
      flag: "🇱🇧",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Beirut",
      currency: "LBP",
      bestTime: "Mar-May, Sep-Nov",
      highlights: ["Beirut", "Byblos", "Baalbek", "Tyre"],
      rating: 4.0,
      visitors: "1.9M",
      description: "Mediterranean charm with ancient Phoenician heritage"
    },
    {
      id: "syria",
      name: "Syria",
      flag: "🇸🇾",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Damascus",
      currency: "SYP",
      bestTime: "Mar-May, Sep-Nov",
      highlights: ["Damascus", "Aleppo", "Palmyra", "Hama"],
      rating: 3.2,
      visitors: "0.8M",
      description: "Ancient cities and rich cultural heritage"
    },
    {
      id: "israel",
      name: "Israel",
      flag: "🇮🇱",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Jerusalem",
      currency: "ILS",
      bestTime: "Mar-May, Sep-Nov",
      highlights: ["Jerusalem", "Tel Aviv", "Haifa", "Dead Sea"],
      rating: 4.3,
      visitors: "4.5M",
      description: "Holy land with ancient history and modern innovation"
    },
    {
      id: "palestine",
      name: "Palestine",
      flag: "🇵🇸",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "East Jerusalem",
      currency: "ILS",
      bestTime: "Mar-May, Sep-Nov",
      highlights: ["Bethlehem", "Jericho", "Hebron", "Nablus"],
      rating: 3.8,
      visitors: "0.6M",
      description: "Ancient biblical sites and rich cultural heritage"
    },
    {
      id: "taiwan",
      name: "Taiwan",
      flag: "🇹🇼",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Taipei",
      currency: "TWD",
      bestTime: "Mar-May, Sep-Nov",
      highlights: ["Taipei", "Kaohsiung", "Taichung", "Tainan"],
      rating: 4.4,
      visitors: "11.9M",
      description: "Modern cities, stunning mountains, and rich cultural heritage"
    },
    {
      id: "hong-kong",
      name: "Hong Kong",
      flag: "🇭🇰",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Hong Kong",
      currency: "HKD",
      bestTime: "Oct-Dec",
      highlights: ["Victoria Peak", "Hong Kong Island", "Kowloon", "Lantau Island"],
      rating: 4.6,
      visitors: "55.9M",
      description: "Dynamic city with stunning skyline and rich cultural mix"
    },
    {
      id: "macau",
      name: "Macau",
      flag: "🇲🇴",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Macau",
      currency: "MOP",
      bestTime: "Oct-Dec",
      highlights: ["Historic Centre", "Cotai Strip", "Taipa", "Coloane"],
      rating: 4.3,
      visitors: "39.4M",
      description: "Portuguese heritage meets modern entertainment"
    },
    {
      id: "brunei",
      name: "Brunei",
      flag: "🇧🇳",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Bandar Seri Begawan",
      currency: "BND",
      bestTime: "Mar-Oct",
      highlights: ["Bandar Seri Begawan", "Ulu Temburong", "Kampong Ayer", "Jerudong"],
      rating: 3.9,
      visitors: "0.3M",
      description: "Tiny sultanate with pristine rainforests and Islamic architecture"
    },
    {
      id: "east-timor",
      name: "East Timor",
      flag: "🇹🇱",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&h=600&fit=crop",
      continent: "Asia",
      capital: "Dili",
      currency: "USD",
      bestTime: "May-Nov",
      highlights: ["Dili", "Atauro Island", "Jaco Island", "Mount Ramelau"],
      rating: 3.7,
      visitors: "0.1M",
      description: "Young nation with pristine beaches and mountain landscapes"
    },
  ];

  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.continent.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.capital.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const continents = [...new Set(countries.map(c => c.continent))];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Discover Amazing Destinations
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore the world's most incredible countries. Get detailed guides, recommendations, and travel insights.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search destinations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Continent Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          <Button
            variant={searchTerm === "" ? "default" : "outline"}
            size="sm"
            onClick={() => setSearchTerm("")}
          >
            All Destinations
          </Button>
          {continents.map((continent) => (
            <Button
              key={continent}
              variant={searchTerm.toLowerCase() === continent.toLowerCase() ? "default" : "outline"}
              size="sm"
              onClick={() => setSearchTerm(continent)}
            >
              {continent}
            </Button>
          ))}
        </div>

        {/* Countries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCountries.map((country) => (
            <Link key={country.id} to={`/destinations/${country.id}`}>
              <Card className="group cursor-pointer hover:shadow-travel transition-smooth overflow-hidden">
                {/* Destination Image */}
                <div 
                  className="h-48 bg-cover bg-center relative overflow-hidden"
                  style={{ backgroundImage: `url(${country.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 text-2xl">
                    {country.flag}
                  </div>
                </div>

                <div className="p-6">
                  {/* Country Info */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-smooth">
                      {country.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {country.description}
                    </p>
                    
                    <div className="flex items-center space-x-2 mb-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{country.capital}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 mb-2">
                      <Star className="h-4 w-4 text-secondary" />
                      <span className="text-sm font-medium">{country.rating}</span>
                      <span className="text-xs text-muted-foreground">rating</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 mb-3">
                      <Users className="h-4 w-4 text-accent" />
                      <span className="text-sm text-muted-foreground">{country.visitors} annual visitors</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="space-y-2">
                    <Badge variant="outline" className="text-xs">
                      <Clock className="h-3 w-3 mr-1" />
                      Best: {country.bestTime}
                    </Badge>
                    <div className="flex flex-wrap gap-1">
                      {country.highlights.slice(0, 3).map((highlight, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {highlight}
                        </Badge>
                      ))}
                      {country.highlights.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{country.highlights.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* No Results */}
        {filteredCountries.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🌍</div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No destinations found</h3>
            <p className="text-muted-foreground">Try searching for a different country or continent.</p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto p-8 bg-accent/10 border-accent/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Can't find your dream destination?
            </h3>
            <p className="text-muted-foreground mb-6">
              We're constantly adding new destinations. Let us know where you'd like to travel next!
            </p>
            <Button variant="accent">
              Suggest a Destination
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Destinations;