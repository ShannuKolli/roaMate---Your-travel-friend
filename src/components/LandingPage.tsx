import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const [isClicked, setIsClicked] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState<Array<{ x: number; y: number; id: number; image: string; name: string; description: string }>>([]);
  const trailRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Must-see travel destinations with real photos
  const destinations = [
    { 
      name: "Machu Picchu", 
      image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=200&h=150&fit=crop&crop=center", 
      description: "Ancient Incan citadel" 
    },
    { 
      name: "Taj Mahal", 
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=200&h=150&fit=crop&crop=center", 
      description: "Symbol of eternal love" 
    },
    { 
      name: "Great Wall", 
      image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=200&h=150&fit=crop&crop=center", 
      description: "Ancient wonder of China" 
    },
    { 
      name: "Petra", 
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=200&h=150&fit=crop&crop=center", 
      description: "Rose-red city" 
    },
    { 
      name: "Colosseum", 
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=200&h=150&fit=crop&crop=center", 
      description: "Ancient Roman amphitheater" 
    },
    { 
      name: "Christ the Redeemer", 
      image: "https://images.unsplash.com/photo-1591134461163-221d6627b6e7?w=200&h=150&fit=crop&crop=center", 
      description: "Iconic statue in Rio" 
    },
    { 
      name: "Chichen Itza", 
      image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=200&h=150&fit=crop&crop=center", 
      description: "Mayan pyramid complex" 
    },
    { 
      name: "Eiffel Tower", 
      image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=200&h=150&fit=crop&crop=center", 
      description: "Iron lattice tower" 
    },
    { 
      name: "Santorini", 
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=200&h=150&fit=crop&crop=center", 
      description: "Greek island paradise" 
    },
    { 
      name: "Northern Lights", 
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=200&h=150&fit=crop&crop=center", 
      description: "Aurora borealis" 
    },
    { 
      name: "Mount Fuji", 
      image: "https://images.unsplash.com/photo-1570459027564-9c1c3c1c1c1c?w=200&h=150&fit=crop&crop=center", 
      description: "Sacred Japanese peak" 
    },
    { 
      name: "Angkor Wat", 
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=200&h=150&fit=crop&crop=center", 
      description: "Temple complex" 
    },
    { 
      name: "Stonehenge", 
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=150&fit=crop&crop=center", 
      description: "Ancient stone circle" 
    },
    { 
      name: "Acropolis", 
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=200&h=150&fit=crop&crop=center", 
      description: "Ancient Greek citadel" 
    },
    { 
      name: "Easter Island", 
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=200&h=150&fit=crop&crop=center", 
      description: "Mysterious moai statues" 
    }
  ];

  // Handle mouse movement for cursor trail
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Get random destination
      const randomDest = destinations[Math.floor(Math.random() * destinations.length)];
      
              // Add new position to trail
        setTrail(prev => {
          const newTrail = [...prev, { 
            x: e.clientX, 
            y: e.clientY, 
            id: Date.now(),
            image: randomDest.image,
            name: randomDest.name,
            description: randomDest.description
          }];
          // Keep only last 15 positions
          return newTrail.slice(-15);
        });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Clean up trail points after animation
  useEffect(() => {
    const interval = setInterval(() => {
      setTrail(prev => prev.filter(point => Date.now() - point.id < 2000));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    setIsClicked(true);
    // Add a small delay for the animation
    setTimeout(() => {
      navigate("/home");
    }, 500);
  };

  return (
    <div 
      className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center cursor-pointer overflow-hidden"
      onClick={handleClick}
    >
      {/* Expanding Circles Background */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Multiple expanding circles with different speeds and sizes */}
        <div className="absolute w-4 h-4 bg-purple-400 rounded-full animate-expand-circle-1 opacity-60"></div>
        <div className="absolute w-6 h-6 bg-purple-500 rounded-full animate-expand-circle-2 opacity-50"></div>
        <div className="absolute w-8 h-8 bg-purple-600 rounded-full animate-expand-circle-3 opacity-40"></div>
        <div className="absolute w-12 h-12 bg-purple-700 rounded-full animate-expand-circle-4 opacity-30"></div>
        <div className="absolute w-16 h-16 bg-purple-800 rounded-full animate-expand-circle-5 opacity-20"></div>
        <div className="absolute w-24 h-24 bg-purple-900 rounded-full animate-expand-circle-6 opacity-15"></div>
        <div className="absolute w-32 h-32 bg-purple-950 rounded-full animate-expand-circle-7 opacity-10"></div>
        <div className="absolute w-48 h-48 bg-purple-950 rounded-full animate-expand-circle-8 opacity-5"></div>
        
        {/* Additional circles with different colors for variety */}
        <div className="absolute w-5 h-5 bg-pink-400 rounded-full animate-expand-circle-1-delayed opacity-40"></div>
        <div className="absolute w-10 h-10 bg-pink-500 rounded-full animate-expand-circle-2-delayed opacity-30"></div>
        <div className="absolute w-20 h-20 bg-pink-600 rounded-full animate-expand-circle-3-delayed opacity-20"></div>
        <div className="absolute w-36 h-36 bg-pink-700 rounded-full animate-expand-circle-4-delayed opacity-10"></div>
        
        {/* Blue accent circles */}
        <div className="absolute w-7 h-7 bg-blue-400 rounded-full animate-expand-circle-1-slow opacity-35"></div>
        <div className="absolute w-14 h-14 bg-blue-500 rounded-full animate-expand-circle-2-slow opacity-25"></div>
        <div className="absolute w-28 h-28 bg-blue-600 rounded-full animate-expand-circle-3-slow opacity-15"></div>
        <div className="absolute w-56 h-56 bg-blue-700 rounded-full animate-expand-circle-4-slow opacity-8"></div>
      </div>

      {/* Floating particles for extra effect */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
              opacity: 0.3 + Math.random() * 0.4
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Enhanced Cursor Trail Effect with Travel Destinations */}
      <div ref={trailRef} className="fixed inset-0 pointer-events-none z-20">
        {trail.map((point, index) => (
          <div
            key={point.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: point.x,
              top: point.y,
              opacity: 1 - (index / trail.length) * 0.8,
              transform: `translate(-50%, -50%) scale(${1 - (index / trail.length) * 0.6})`,
              transition: 'all 0.1s ease-out',
              zIndex: trail.length - index
            } as React.CSSProperties}
          >
                         {/* Destination card */}
             <div className="bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-md rounded-lg p-3 border border-white/30 shadow-2xl min-w-[140px]">
               <div className="text-center">
                 <div className="w-16 h-12 mx-auto mb-2 rounded-lg overflow-hidden bg-white/10">
                   <img 
                     src={point.image} 
                     alt={point.name}
                     className="w-full h-full object-cover"
                     loading="lazy"
                   />
                 </div>
                 <div className="text-white text-xs font-semibold drop-shadow-lg">{point.name}</div>
                 <div className="text-white/70 text-xs mt-1">{point.description}</div>
               </div>
             </div>
            
            {/* Glowing effect */}
            <div 
              className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-lg blur-sm opacity-30 -z-10"
              style={{
                filter: 'drop-shadow(0 0 12px rgba(147, 51, 234, 0.8))'
              }}
            />
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className={`relative z-10 text-center transition-all duration-500 ${isClicked ? 'scale-110 opacity-0' : 'scale-100 opacity-100'}`}>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight drop-shadow-2xl">
          Reality is overrated.
        </h1>
        <p className="text-xl md:text-2xl text-white/80 mb-12 animate-pulse drop-shadow-lg">
          Click anywhere to enter your dream destination.
        </p>
        
        {/* Enhanced floating elements */}
        <div className="absolute -top-20 -left-20 w-40 h-40 border border-white/20 rounded-full animate-spin-slow backdrop-blur-sm"></div>
        <div className="absolute -bottom-20 -right-20 w-32 h-32 border border-white/20 rounded-full animate-spin-slow-reverse backdrop-blur-sm"></div>
        <div className="absolute -top-10 -right-10 w-24 h-24 border border-white/15 rounded-full animate-spin-slow backdrop-blur-sm"></div>
        <div className="absolute -bottom-10 -left-10 w-28 h-28 border border-white/15 rounded-full animate-spin-slow-reverse backdrop-blur-sm"></div>
      </div>

      {/* Click indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 text-sm animate-bounce drop-shadow-lg">
        Click to continue →
      </div>

      {/* Developer credit */}
      <div className="absolute bottom-4 right-4 text-white/40 text-xs drop-shadow-lg max-w-xs text-right">
        If you liked this site, blame{" "}
        <span className="font-semibold text-white/60">Kolli Shanmukh</span>
        . If not, blame the internet!
      </div>
    </div>
  );
};

export default LandingPage;
