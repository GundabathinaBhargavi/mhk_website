// import React from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { Button } from '@/components/ui/button';
// import { ArrowUpRight, Menu, X, ChevronDown } from 'lucide-react';

// const Navbar: React.FC = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
//   const [servicesDropdownOpen, setServicesDropdownOpen] = React.useState(false);
//   const location = useLocation();

//   const navLinks = [
//     { name: 'Who we are', path: '/about' },
//     { 
//       name: 'What we do', 
//       path: '/services',
//       hasDropdown: true,
//       dropdownItems: [
//         { name: 'IT Solutions', path: '/services/it-solutions' },
//         { name: 'Data Engineering', path: '/services/data-engineering' },
//         { name: 'Data Science AI', path: '/services/data-science-ai' },
//         { name: 'Cloud Solutions', path: '/services/cloud-solutions' },
//       ]
//     },
//     { name: 'Our Products', path: '/products' },
//     { name: 'Join Us', path: '/careers' },
//     { name: 'Contact Us', path: '/contact' },
//   ];

//   const isActive = (path: string) => location.pathname === path;

//   return (
//     <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
//       <div className="container mx-auto px-4 lg:px-8">
//         <div className="flex items-center justify-between h-24 lg:h-28">
//           {/* Logo */}
//           <Link to="/" className="flex-shrink-0">
//             <img src="/MHK logo1.svg" alt="MHK Logo" className="h-14 w-auto" />
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden lg:flex items-center gap-8">
//             {navLinks.map((link) => (
//               <div key={link.path} className="relative">
//                 {link.hasDropdown ? (
//                   <div
//                     className="relative"
//                     onMouseEnter={() => setServicesDropdownOpen(true)}
//                     onMouseLeave={() => setServicesDropdownOpen(false)}
//                   >
//                     <Link
//                       to={link.path}
//                       className={`text-lg font-medium transition-colors hover:text-primary flex items-center gap-1 ${
//                         isActive(link.path) || link.dropdownItems?.some(item => isActive(item.path)) ? 'text-primary' : 'text-foreground'
//                       }`}
//                     >
//                       {link.name}
//                       <ChevronDown className="w-4 h-4" />
//                     </Link>
                    
//                     {/* Dropdown Menu */}
//                     {servicesDropdownOpen && (
//                       <div className="absolute top-full left-0 mt-2 w-64 bg-card/95 backdrop-blur-md border border-border/50 rounded-lg shadow-lg py-2 z-50">
//                         {link.dropdownItems?.map((item) => (
//                           <Link
//                             key={item.path}
//                             to={item.path}
//                             className={`block px-4 py-3 text-sm transition-colors hover:bg-accent ${
//                               isActive(item.path) ? 'text-primary bg-accent/50' : 'text-foreground'
//                             }`}
//                             onClick={() => setServicesDropdownOpen(false)}
//                           >
//                             {item.name}
//                           </Link>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 ) : (
//                   <Link
//                     to={link.path}
//                     className={`text-lg font-medium transition-colors hover:text-primary ${
//                       isActive(link.path) ? 'text-primary' : 'text-foreground'
//                     }`}
//                   >
//                     {link.name}
//                   </Link>
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* CTA Button */}
//           <div className="hidden lg:flex items-center">
//             <Button variant="nav-cta" size="default" asChild>
//               <Link to="/contact" className="flex items-center gap-2">
//                 TAKE THE LEAD
//                 <ArrowUpRight className="w-4 h-4" />
//               </Link>
//             </Button>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             className="lg:hidden p-2"
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           >
//             {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {mobileMenuOpen && (
//           <div className="lg:hidden py-4 border-t border-border">
//             <div className="flex flex-col gap-4">
//               {navLinks.map((link) => (
//                 <div key={link.path}>
//                   <Link
//                     to={link.path}
//                     className={`text-lg font-medium py-2 transition-colors block ${
//                       isActive(link.path) || link.dropdownItems?.some(item => isActive(item.path)) ? 'text-primary' : 'text-foreground'
//                     }`}
//                     onClick={() => setMobileMenuOpen(false)}
//                   >
//                     {link.name}
//                   </Link>
//                   {link.hasDropdown && (
//                     <div className="ml-4 mt-2 space-y-2">
//                       {link.dropdownItems?.map((item) => (
//                         <Link
//                           key={item.path}
//                           to={item.path}
//                           className={`block text-sm py-1 transition-colors ${
//                             isActive(item.path) ? 'text-primary' : 'text-muted-foreground'
//                           }`}
//                           onClick={() => setMobileMenuOpen(false)}
//                         >
//                           {item.name}
//                         </Link>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               ))}
//               <Button variant="cta" size="default" className="mt-2" asChild>
//                 <Link to="/contact">
//                   TAKE THE LEAD <ArrowUpRight className="w-4 h-4 ml-2" />
//                 </Link>
//               </Button>
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
import React, { useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, Menu, X, ChevronDown } from 'lucide-react';

const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = React.useState(false);
  const location = useLocation();
  
  // Ref to hold the timeout ID so we can clear it if the user comes back
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const navLinks = [
    { name: 'Who we are', path: '/about' },
    { 
      name: 'What we do', 
      path: '/services',
      hasDropdown: true,
      dropdownItems: [
        { name: 'IT Solutions', path: '/services/it-solutions' },
        { name: 'Data Engineering', path: '/services/data-engineering' },
        { name: 'Data Science AI', path: '/services/data-science-ai' },
        { name: 'Cloud Solutions', path: '/services/cloud-solutions' },
      ]
    },
    { name: 'Our Products', path: '/products' },
    { name: 'Join Us', path: '/careers' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  // 1. OPEN HANDLER
  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setServicesDropdownOpen(true);
  };

  // 2. CLOSE HANDLER
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-24 lg:h-28">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img src="/MHK logo1.svg" alt="MHK Logo" className="h-14 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div key={link.path} className="relative h-full flex items-center">
                {link.hasDropdown ? (
                  <div
                    className="relative h-full flex items-center group"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link
                      to={link.path}
                      className={`text-lg font-medium transition-colors hover:text-primary flex items-center gap-1 ${
                        isActive(link.path) || link.dropdownItems?.some(item => isActive(item.path)) ? 'text-primary' : 'text-foreground'
                      }`}
                      // FIX: Removed e.preventDefault() so clicking works now
                      onClick={() => setServicesDropdownOpen(false)} 
                    >
                      {link.name}
                      <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                    </Link>
                    
                    {/* Dropdown Menu */}
                    {servicesDropdownOpen && (
                      <div 
                        className="absolute top-full left-0 w-64 pt-4" 
                        onMouseEnter={handleMouseEnter} 
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="bg-card/95 backdrop-blur-md border border-border/50 rounded-lg shadow-xl py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                          {link.dropdownItems?.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              className={`block px-4 py-3 text-sm transition-colors hover:bg-primary/10 hover:text-primary ${
                                isActive(item.path) ? 'text-primary bg-primary/5' : 'text-foreground'
                              }`}
                              onClick={() => setServicesDropdownOpen(false)}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className={`text-lg font-medium transition-colors hover:text-primary ${
                      isActive(link.path) ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center">
            <Button variant="nav-cta" size="default" asChild>
              <Link to="/contact" className="flex items-center gap-2">
                TAKE THE LEAD
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border bg-background">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <div key={link.path}>
                  {link.hasDropdown ? (
                    <>
                       <div className="flex items-center justify-between pr-4">
                        <Link
                          to={link.path}
                          className={`text-lg font-medium py-2 transition-colors block ${
                            isActive(link.path) ? 'text-primary' : 'text-foreground'
                          }`}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {link.name}
                        </Link>
                       </div>
                       <div className="ml-4 mt-2 space-y-2 border-l-2 border-border pl-4">
                          {link.dropdownItems?.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              className={`block text-sm py-2 transition-colors ${
                                isActive(item.path) ? 'text-primary font-medium' : 'text-muted-foreground'
                              }`}
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                    </>
                  ) : (
                    <Link
                      to={link.path}
                      className={`text-lg font-medium py-2 transition-colors block ${
                        isActive(link.path) ? 'text-primary' : 'text-foreground'
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <Button variant="cta" size="default" className="mt-4 w-full" asChild>
                <Link to="/contact">
                  TAKE THE LEAD <ArrowUpRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;