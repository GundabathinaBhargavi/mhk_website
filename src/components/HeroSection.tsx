
// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Search, Zap, Users, Target, ArrowRight } from 'lucide-react';
// import { Button } from '@/components/ui/button';

// const HeroSection: React.FC = () => {
//   const navigate = useNavigate();
//   const [searchQuery, setSearchQuery] = React.useState('');

//   const handleSearchClick = () => {
//     navigate('/chat', { state: { initialQuery: searchQuery } });
//   };

//   const handleKeyDown = (e: React.KeyboardEvent) => {
//     if (e.key === 'Enter') {
//       handleSearchClick();
//     }
//   };

//   return (
//     // UPDATED: Increased padding to 'pt-28 lg:pt-32' to clear the Navbar height
//     // Kept 'justify-start' so it doesn't float in the middle of the page
//     <section className="relative min-h-[80vh] gradient-hero flex flex-col items-center justify-start pt-20 lg:pt-40">
//       <div className="container mx-auto px-4 lg:px-8 pb-16">
//         <div className="max-w-4xl mx-auto text-center">
//           {/* Main Heading */}
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
//             Your Intelligent AI Assistant<br />
//             <span className="text-foreground">by MHK Tech</span>
//           </h1>

//           {/* Subheading */}
//           <p className="text-lg md:text-xl text-muted-foreground mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
//             Search. Ask. Discover. Instantly.
//           </p>

//           {/* Search Bar */}
//           <div 
//             className="relative max-w-2xl mx-auto mb-10 animate-scale-in" 
//             style={{ animationDelay: '0.3s' }}
//           >
//             <div 
//               className="flex items-center bg-card rounded-full border border-border shadow-search overflow-hidden cursor-pointer transition-all hover:shadow-lg"
//               onClick={handleSearchClick}
//             >
//               <div className="flex items-center flex-1 px-6 py-4">
//                 <Search className="w-5 h-5 text-muted-foreground mr-3" />
//                 <input
//                   type="text"
//                   placeholder="Ask MHK AI anything..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   onKeyDown={handleKeyDown}
//                   onClick={(e) => e.stopPropagation()}
//                   className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
//                 />
//               </div>
//               <Button 
//                 variant="search" 
//                 size="icon-lg" 
//                 className="mr-2"
//                 onClick={handleSearchClick}
//               >
//                 <ArrowRight className="w-5 h-5" />
//               </Button>
//             </div>
//           </div>

//           {/* Features */}
//           <div className="flex flex-wrap justify-center gap-6 md:gap-10 animate-fade-in" style={{ animationDelay: '0.4s' }}>
//             <div className="flex items-center gap-2 text-sm text-muted-foreground">
//               <Zap className="w-4 h-4 text-primary" />
//               <span>Instant Responses</span>
//             </div>
//             <div className="flex items-center gap-2 text-sm text-muted-foreground">
//               <Users className="w-4 h-4 text-primary" />
//               <span>24/7 Available</span>
//             </div>
//             <div className="flex items-center gap-2 text-sm text-muted-foreground">
//               <Target className="w-4 h-4 text-primary" />
//               <span>Highly Accurate</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;


import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Zap, Users, Target, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// --- HELPER COMPONENT FOR SMOOTH ANIMATIONS ---
// This is the same helper used in the ServicesPage for consistent loading behavior.
const ScrollAnimation: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ 
  children, 
  delay = 0,
  className = "" 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          // Trigger when even a tiny bit is visible for hero section immediate load
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01 } 
    );

    const currentElement = domRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) observer.unobserve(currentElement);
    };
  }, []);

  return (
    <div
      ref={domRef}
      // The actual animation classes: Start invisible and lower, move to visible and neutral position
      className={`transition-all duration-700 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearchClick = () => {
    navigate('/chat', { state: { initialQuery: searchQuery } });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearchClick();
    }
  };

  return (
    <section className="relative min-h-[80vh] gradient-hero flex flex-col items-center justify-start pt-20 lg:pt-40">
      <div className="container mx-auto px-4 lg:px-8 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* 1. Main Heading with Animation */}
          <ScrollAnimation delay={100}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Your Intelligent AI Assistant<br />
              <span className="text-foreground">by MHK Tech</span>
            </h1>
          </ScrollAnimation>

          {/* 2. Subheading with Animation */}
          <ScrollAnimation delay={200}>
            <p className="text-lg md:text-xl text-muted-foreground mb-10">
              Search. Ask. Discover. Instantly.
            </p>
          </ScrollAnimation>

          {/* 3. Search Bar with Animation */}
          <ScrollAnimation delay={300}>
            <div className="relative max-w-2xl mx-auto mb-10">
              <div 
                className="flex items-center bg-card rounded-full border border-border shadow-search overflow-hidden cursor-pointer transition-all hover:shadow-lg"
                onClick={handleSearchClick}
              >
                <div className="flex items-center flex-1 px-6 py-4">
                  <Search className="w-5 h-5 text-muted-foreground mr-3" />
                  <input
                    type="text"
                    placeholder="Ask MHK AI anything..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <Button 
                  variant="search" 
                  size="icon-lg" 
                  className="mr-2"
                  onClick={handleSearchClick}
                >
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </ScrollAnimation>

          {/* 4. Features with Animation */}
          <ScrollAnimation delay={400}>
            <div className="flex flex-wrap justify-center gap-6 md:gap-10">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Zap className="w-4 h-4 text-primary" />
                <span>Instant Responses</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="w-4 h-4 text-primary" />
                <span>24/7 Available</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Target className="w-4 h-4 text-primary" />
                <span>Highly Accurate</span>
              </div>
            </div>
          </ScrollAnimation>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;