

// const Index: React.FC = () => {
//   return (
//     <div className="min-h-screen">
//       <Navbar />
//       <main>
//         <HeroSection />
//         <EnterpriseSolutions />
//         <CTASection />
//       </main>
//       <Footer />
//     </div>
//   );
// };


import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Search, Zap, Users, Target, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Index: React.FC = () => {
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
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section with Gradient - Same as main page */}
        <section className="relative min-h-[calc(100vh-5rem)] gradient-hero flex items-center justify-center">
          <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
            <div className="max-w-4xl mx-auto text-center">
              {/* Main Heading */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                Your Intelligent AI Assistant<br />
                <span className="text-foreground">by MHK Tech</span>
              </h1>

              {/* Subheading */}
              <p className="text-lg md:text-xl text-muted-foreground mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                Search. Ask. Discover. Instantly.
              </p>

              {/* Search Bar */}
              <div 
                className="relative max-w-2xl mx-auto mb-10 animate-scale-in" 
                style={{ animationDelay: '0.3s' }}
              >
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

              {/* Features */}
              <div className="flex flex-wrap justify-center gap-6 md:gap-10 animate-fade-in" style={{ animationDelay: '0.4s' }}>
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
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};


export default Index;
