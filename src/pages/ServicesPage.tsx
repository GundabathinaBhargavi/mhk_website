
// import React, { useState, useEffect, useRef } from 'react';
// import Navbar from '@/components/Navbar';
// import HeroSection from '@/components/HeroSection';
// import EnterpriseSolutions from '@/components/EnterpriseSolutions';
// import CTASection from '@/components/CTASection';
// import Footer from '@/components/Footer';
// import { Button } from '@/components/ui/button';
// import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
// import { Link } from 'react-router-dom';


// const ScrollAnimation: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ 
//   children, 
//   delay = 0,
//   className = "" 
// }) => {
//   const [isVisible, setIsVisible] = useState(false);
//   const domRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       entries => {
//         entries.forEach(entry => {
//           if (entry.isIntersecting) {
//             setIsVisible(true);
//             observer.unobserve(entry.target); // Only animate once
//           }
//         });
//       },
//       { threshold: 0.1 } // Trigger when 10% of element is visible
//     );

//     const currentElement = domRef.current;
//     if (currentElement) {
//       observer.observe(currentElement);
//     }

//     return () => {
//       if (currentElement) observer.unobserve(currentElement);
//     };
//   }, []);

//   return (
//     <div
//       ref={domRef}
//       className={`transition-all duration-700 ease-out transform ${
//         isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
//       } ${className}`}
//       style={{ transitionDelay: `${delay}ms` }}
//     >
//       {children}
//     </div>
//   );
// };

// const ServicesPage: React.FC = () => {
//   // State for the Accordion in Industries Section
//   const [openIndustry, setOpenIndustry] = useState<string | null>('finance');

//   const toggleIndustry = (id: string) => {
//     setOpenIndustry(openIndustry === id ? null : id);
//   };

//   const industries = [
//     {
//       id: 'finance',
//       title: 'Finance',
//       path: '/services/finance',
//       content: "The MHK Cloud Migration services helped a leading financial firm in establishing its cloud architecture and driving native and hybrid cloud solutions. With our expertise working along with their team, we could implement cloud-based security solutions and optimize their infrastructure thereby realizing the cost-saving benefits of moving to the cloud. Once fully migrated, their scalability options were fully configured, and that helped them manage their application resources effectively, and prepare for the future."
//     },
//     {
//       id: 'healthcare',
//       title: 'Healthcare',
//       path: '/services/healthcare',
//       content: "We empower healthcare providers with secure, compliant, and efficient data solutions. From patient record management to predictive analytics for treatment outcomes, our AI-driven tools help modernize healthcare infrastructure while ensuring HIPAA compliance and data integrity."
//     },
//     {
//       id: 'energy',
//       title: 'Energy',
//       path: '/services/energy',
//       content: "Optimizing energy distribution and consumption through smart analytics. We help energy companies leverage IoT data and machine learning to predict maintenance needs, balance grid loads, and drive sustainable energy initiatives."
//     },
//     {
//       id: 'entertainment',
//       title: 'Entertainment',
//       path: '/services/entertainment',
//       content: "Transforming the viewer experience through personalized recommendation engines and high-performance content delivery networks. We help media companies harness user data to create engaging, immersive digital experiences."
//     },
//     {
//       id: 'it-solutions',
//       title: 'IT Solutions',
//       path: '/services/it-solutions',
//       content: "Comprehensive IT solutions tailored to modern business needs. We provide end-to-end technology infrastructure, system integration, cybersecurity, and IT consulting services. Our expert team delivers scalable solutions that enhance operational efficiency and drive digital transformation across enterprises."
//     },
//     {
//       id: 'data-engineering',
//       title: 'Data Engineering',
//       path: '/services/data-engineering',
//       content: "Build robust data pipelines and infrastructure for your analytics needs. Our data engineering services include ETL/ELT pipeline development, data warehouse design, real-time streaming architectures, and big data processing solutions. We ensure your data is accessible, reliable, and ready for advanced analytics."
//     },
//     {
//       id: 'data-science-ai',
//       title: 'Data Science AI',
//       path: '/services/data-science-ai',
//       content: "Transform your business with cutting-edge AI and machine learning solutions. We develop predictive models, recommendation systems, natural language processing applications, and computer vision solutions. Our data science expertise helps you uncover insights and automate decision-making processes."
//     },
//     {
//       id: 'cloud-solutions',
//       title: 'Cloud Solutions',
//       path: '/services/cloud-solutions',
//       content: "Accelerate your business with scalable cloud infrastructure and migration services. We specialize in AWS, Azure, and GCP implementations, cloud-native application development, DevOps automation, and cloud security. Our solutions ensure high availability, cost optimization, and seamless scalability."
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-background overflow-x-hidden">
//       <Navbar />
      
//       <main className="pt-2">
//         <HeroSection />

//         {/* Enterprise Solutions with Animation */}
//         <div className="-mt-8 relative z-10">
//           <ScrollAnimation delay={100}>
//             <EnterpriseSolutions />
//           </ScrollAnimation>
//         </div>

//         {/* -----------------------------------------------------------------------
//             SECTION 1: Industries We Serve
//            ----------------------------------------------------------------------- */}
//         <section className="pt-10 pb-20 lg:pt-16 lg:pb-32 gradient-hero">
//           <div className="container mx-auto px-4 lg:px-8">
//             <ScrollAnimation>
//               <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
//                 <div>
//                   <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
//                     Industries we serve
//                   </h2>
//                   <p className="text-muted-foreground bg-muted-foreground/10 inline-block px-2 py-1 rounded text-sm">
//                     Your industry isn't here? That's not a problem!
//                   </p>
//                 </div>
//                 <Button variant="cta" size="lg" asChild>
//                   <Link to="/contact" className="flex items-center gap-2">
//                     TAKE THE LEAD
//                     <ArrowUpRight className="w-5 h-5" />
//                   </Link>
//                 </Button>
//               </div>
//             </ScrollAnimation>

//             <div className="grid lg:grid-cols-2 gap-12 items-start">
//               {/* Left Column: Finance Image (Animated) */}
//               <ScrollAnimation delay={200}>
//                 <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-primary/20 h-[500px] group">
//                   <img 
//                     src="/stock.jpeg" 
//                     alt="Finance and Technology" 
//                     className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
//                   <div className="absolute bottom-6 left-6 right-6">
//                      <p className="text-primary font-bold tracking-wider text-sm uppercase mb-2">Case Study</p>
//                      <h3 className="text-2xl font-bold text-white">Global Financial Migration</h3>
//                   </div>
//                 </div>
//               </ScrollAnimation>

//               {/* Right Column: Accordion (Animated) */}
//               <div className="space-y-4">
//                 {industries.map((item, index) => (
//                   <ScrollAnimation key={item.id} delay={300 + (index * 100)}>
//                     <div 
//                       className={`border-b border-border/50 pb-4 ${openIndustry === item.id ? 'bg-gradient-to-r from-card/60 to-card/30 rounded-xl p-6 border-none shadow-lg' : 'p-2'}`}
//                     >
//                       <div className="flex items-center justify-between w-full">
//                         <span className={`text-xl font-semibold transition-colors ${openIndustry === item.id ? 'text-primary' : 'text-foreground group-hover:text-primary'}`}>
//                           {item.title}
//                         </span>
//                         <button
//                           onClick={() => toggleIndustry(item.id)}
//                           className="focus:outline-none group"
//                         >
//                           {openIndustry === item.id ? (
//                             <ChevronUp className="w-5 h-5 text-primary" />
//                           ) : (
//                             <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
//                           )}
//                         </button>
//                       </div>
                      
//                       {openIndustry === item.id && (
//                         <div className="mt-4 text-muted-foreground leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
//                           {item.content}
//                         </div>
//                       )}
//                     </div>
//                   </ScrollAnimation>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* -----------------------------------------------------------------------
//             SECTION 2: How We Can Accelerate Your Transformation
//            ----------------------------------------------------------------------- */}
//         <section className="py-20 lg:py-32 gradient-purple">
//           <div className="container mx-auto px-4 lg:px-8">
//             <ScrollAnimation>
//               <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
//                 <div className="max-w-3xl">
//                   <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
//                     How we can <span className="text-primary italic">accelerate</span> your transformation
//                   </h2>
//                 </div>
//                 <Button variant="cta" size="lg" asChild className="shrink-0">
//                   <Link to="/contact" className="flex items-center gap-2">
//                     TAKE THE LEAD
//                     <ArrowUpRight className="w-5 h-5" />
//                   </Link>
//                 </Button>
//               </div>
//             </ScrollAnimation>

//             {/* Transformation Cards Grid - Staggered Animations */}
//             <div className="grid md:grid-cols-2 gap-8 w-full">
//               {[
//                 {
//                   title: "Consulting",
//                   desc: "We excel in delivering efficient and custom-made solutions to specific business requirements of our clients.",
//                   gradient: "from-blue-500/20 via-indigo-500/10 to-transparent"
//                 },
//                 {
//                   title: "Collaboration",
//                   desc: "MHK teams collaborate with the client’s team, to align business requirements and achieve shared goals.",
//                   gradient: "from-purple-500/20 via-pink-500/10 to-transparent"
//                 },
//                 {
//                   title: "End to End Solutions",
//                   desc: "Our end-to-end solutions offer comprehensive data management, analysis, and ML/AI engineering services to clients.",
//                   gradient: "from-indigo-500/20 via-cyan-500/10 to-transparent"
//                 },
//                 {
//                   title: "Adaptive Model",
//                   desc: "You may be looking for an idea that’s not out there, yet! Let’s talk.",
//                   gradient: "from-fuchsia-500/20 via-rose-500/10 to-transparent"
//                 }
//               ].map((card, index) => (
//                 <ScrollAnimation key={index} delay={index * 150} className="h-full">
//                   <div 
//                     className={`
//                       p-8 lg:p-10 rounded-3xl h-full
//                       bg-gradient-to-br ${card.gradient}
//                       backdrop-blur-md 
//                       border border-primary/20 shadow-lg 
//                       hover:shadow-primary/20 hover:border-primary/50 hover:-translate-y-2 
//                       transition-all duration-300
//                       flex flex-col justify-center min-h-[280px]
//                     `}
//                   >
//                     <h3 className="text-2xl font-bold text-foreground mb-4">{card.title}</h3>
//                     <p className="text-lg text-muted-foreground leading-relaxed">
//                       {card.desc}
//                     </p>
//                   </div>
//                 </ScrollAnimation>
//               ))}
//             </div>
//           </div>
//         </section>

//         <CTASection />
//       </main>
//       <Footer />
//     </div>
//   );
// };


import React, { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import EnterpriseSolutions from '@/components/EnterpriseSolutions';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';

// --- HELPER COMPONENT FOR ANIMATIONS ---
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
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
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
      className={`transition-all duration-700 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const ServicesPage: React.FC = () => {
  // Ensure page starts at top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // State for the Accordion in Industries Section
  const [openIndustry, setOpenIndustry] = useState<string | null>('finance');

  const toggleIndustry = (id: string) => {
    setOpenIndustry(openIndustry === id ? null : id);
  };

  // ONLY THE ORIGINAL 4 INDUSTRIES (Finance, Healthcare, Energy, Entertainment)
  const industries = [
    {
      id: 'finance',
      title: 'Finance',
      content: "The MHK Cloud Migration services helped a leading financial firm in establishing its cloud architecture and driving native and hybrid cloud solutions. With our expertise working along with their team, we could implement cloud-based security solutions and optimize their infrastructure thereby realizing the cost-saving benefits of moving to the cloud. Once fully migrated, their scalability options were fully configured, and that helped them manage their application resources effectively, and prepare for the future."
    },
    {
      id: 'healthcare',
      title: 'Healthcare',
      content: "We empower healthcare providers with secure, compliant, and efficient data solutions. From patient record management to predictive analytics for treatment outcomes, our AI-driven tools help modernize healthcare infrastructure while ensuring HIPAA compliance and data integrity."
    },
    {
      id: 'energy',
      title: 'Energy',
      content: "Optimizing energy distribution and consumption through smart analytics. We help energy companies leverage IoT data and machine learning to predict maintenance needs, balance grid loads, and drive sustainable energy initiatives."
    },
    {
      id: 'entertainment',
      title: 'Entertainment',
      content: "Transforming the viewer experience through personalized recommendation engines and high-performance content delivery networks. We help media companies harness user data to create engaging, immersive digital experiences."
    }
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      
      {/* 1. HERO SECTION */}
      <main className="pt-2">
        <HeroSection />

        {/* 2. ENTERPRISE SOLUTIONS (Overlapping/Animated) */}
        <div className="-mt-8 relative z-10">
          <ScrollAnimation delay={100}>
            <EnterpriseSolutions />
          </ScrollAnimation>
        </div>

        {/* 3. INDUSTRIES WE SERVE (The original 4) */}
        <section className="pt-10 pb-20 lg:pt-16 lg:pb-32 gradient-hero">
          <div className="container mx-auto px-4 lg:px-8">
            <ScrollAnimation>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                    Industries we serve
                  </h2>
                  <p className="text-muted-foreground bg-muted-foreground/10 inline-block px-2 py-1 rounded text-sm">
                    Your industry isn't here? That's not a problem!
                  </p>
                </div>
                <Button variant="cta" size="lg" asChild>
                  <Link to="/contact" className="flex items-center gap-2">
                    TAKE THE LEAD
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                </Button>
              </div>
            </ScrollAnimation>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left Column: Finance Image (Animated) */}
              <ScrollAnimation delay={200}>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-primary/20 h-[500px] group sticky top-32">
                  <img 
                    src="/stock.jpeg" 
                    alt="Finance and Technology" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                     <p className="text-primary font-bold tracking-wider text-sm uppercase mb-2">Case Study</p>
                     <h3 className="text-2xl font-bold text-white">Global Financial Migration</h3>
                  </div>
                </div>
              </ScrollAnimation>

              {/* Right Column: Accordion (Animated) */}
              <div className="space-y-4">
                {industries.map((item, index) => (
                  <ScrollAnimation key={item.id} delay={300 + (index * 50)}>
                    <div 
                      className={`border-b border-border/50 pb-4 ${openIndustry === item.id ? 'bg-gradient-to-r from-card/60 to-card/30 rounded-xl p-6 border-none shadow-lg' : 'p-2'}`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className={`text-xl font-semibold transition-colors ${openIndustry === item.id ? 'text-primary' : 'text-foreground group-hover:text-primary'}`}>
                          {item.title}
                        </span>
                        <button
                          onClick={() => toggleIndustry(item.id)}
                          className="focus:outline-none group p-2"
                        >
                          {openIndustry === item.id ? (
                            <ChevronUp className="w-5 h-5 text-primary" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
                          )}
                        </button>
                      </div>
                      
                      {openIndustry === item.id && (
                        <div className="mt-4 text-muted-foreground leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                          {item.content}
                        </div>
                      )}
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. TRANSFORMATION SECTION */}
        <section className="py-20 lg:py-32 gradient-purple">
          <div className="container mx-auto px-4 lg:px-8">
            <ScrollAnimation>
              <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div className="max-w-3xl">
                  <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                    How we can <span className="text-primary italic">accelerate</span> your transformation
                  </h2>
                </div>
                <Button variant="cta" size="lg" asChild className="shrink-0">
                  <Link to="/contact" className="flex items-center gap-2">
                    TAKE THE LEAD
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                </Button>
              </div>
            </ScrollAnimation>

            {/* Transformation Cards Grid - Staggered Animations */}
            <div className="grid md:grid-cols-2 gap-8 w-full">
              {[
                {
                  title: "Consulting",
                  desc: "We excel in delivering efficient and custom-made solutions to specific business requirements of our clients.",
                  gradient: "from-blue-500/20 via-indigo-500/10 to-transparent"
                },
                {
                  title: "Collaboration",
                  desc: "MHK teams collaborate with the client’s team, to align business requirements and achieve shared goals.",
                  gradient: "from-purple-500/20 via-pink-500/10 to-transparent"
                },
                {
                  title: "End to End Solutions",
                  desc: "Our end-to-end solutions offer comprehensive data management, analysis, and ML/AI engineering services to clients.",
                  gradient: "from-indigo-500/20 via-cyan-500/10 to-transparent"
                },
                {
                  title: "Adaptive Model",
                  desc: "You may be looking for an idea that’s not out there, yet! Let’s talk.",
                  gradient: "from-fuchsia-500/20 via-rose-500/10 to-transparent"
                }
              ].map((card, index) => (
                <ScrollAnimation key={index} delay={index * 150} className="h-full">
                  <div 
                    className={`
                      p-8 lg:p-10 rounded-3xl h-full
                      bg-gradient-to-br ${card.gradient}
                      backdrop-blur-md 
                      border border-primary/20 shadow-lg 
                      hover:shadow-primary/20 hover:border-primary/50 hover:-translate-y-2 
                      transition-all duration-300
                      flex flex-col justify-center min-h-[280px]
                    `}
                  >
                    <h3 className="text-2xl font-bold text-foreground mb-4">{card.title}</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;