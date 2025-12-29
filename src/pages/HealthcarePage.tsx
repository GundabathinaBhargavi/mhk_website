import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';

// ScrollAnimation component (copied from ServicesPage)
const ScrollAnimation: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
  children,
  delay = 0,
  className = ""
}) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const domRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => setIsVisible(entry.isIntersecting));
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

const HealthcarePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[500px] overflow-hidden gradient-hero">
          <img
            src="/ours1.jpeg"
            alt="Healthcare Industry"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <ScrollAnimation>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">Healthcare Solutions</h1>
              <p className="text-lg md:text-xl max-w-2xl opacity-90">
                Revolutionizing healthcare with AI-driven patient care and medical innovation
              </p>
            </ScrollAnimation>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20 lg:py-32 gradient-purple">
          <div className="container mx-auto px-4 lg:px-8">
            <ScrollAnimation>
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
                  Our Healthcare & Life Sciences Expertise
                </h2>
                <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
                  <div>
                    <img
                      src="/contact.jpeg"
                      alt="Healthcare Technology Solutions"
                      className="rounded-2xl shadow-2xl border-2 border-primary/20"
                    />
                  </div>
                  <div className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed">
                      Revolutionize patient care with our AI-powered healthcare solutions. We develop secure, compliant systems for electronic health records, telemedicine platforms, and predictive diagnostics. Our machine learning models help healthcare providers make data-driven decisions, optimize treatment plans, and improve patient outcomes.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      We ensure HIPAA compliance while delivering innovative solutions that save lives and reduce costs. Our expertise spans medical imaging analysis, drug discovery acceleration, personalized medicine, and healthcare data analytics that transform the way healthcare is delivered.
                    </p>
                  </div>
                </div>

                {/* Service Cards */}
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "Electronic Health Records",
                      desc: "Secure, interoperable EHR systems with AI-powered clinical decision support.",
                      gradient: "from-blue-500/20 via-indigo-500/10 to-transparent"
                    },
                    {
                      title: "Medical Imaging AI",
                      desc: "Advanced image analysis for radiology, pathology, and diagnostic accuracy.",
                      gradient: "from-purple-500/20 via-pink-500/10 to-transparent"
                    },
                    {
                      title: "Telemedicine Platforms",
                      desc: "Comprehensive virtual care solutions with integrated AI assistance.",
                      gradient: "from-indigo-500/20 via-cyan-500/10 to-transparent"
                    },
                    {
                      title: "Predictive Analytics",
                      desc: "Patient outcome prediction and hospital resource optimization.",
                      gradient: "from-fuchsia-500/20 via-rose-500/10 to-transparent"
                    },
                    {
                      title: "Drug Discovery",
                      desc: "AI-accelerated drug development and clinical trial optimization.",
                      gradient: "from-green-500/20 via-emerald-500/10 to-transparent"
                    },
                    {
                      title: "Personalized Medicine",
                      desc: "Genomic analysis and treatment personalization platforms.",
                      gradient: "from-orange-500/20 via-yellow-500/10 to-transparent"
                    }
                  ].map((service, index) => (
                    <ScrollAnimation key={index} delay={index * 100}>
                      <div className={`p-6 rounded-2xl bg-gradient-to-br ${service.gradient} backdrop-blur-md border border-primary/20 shadow-lg hover:shadow-primary/20 hover:border-primary/50 hover:-translate-y-1 transition-all duration-300`}>
                        <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                        <p className="text-muted-foreground">{service.desc}</p>
                      </div>
                    </ScrollAnimation>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 gradient-hero">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <ScrollAnimation>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Ready to Transform Healthcare?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Let's discuss how our AI-powered healthcare solutions can improve patient outcomes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="cta" size="lg" asChild>
                  <Link to="/contact" className="flex items-center gap-2">
                    GET STARTED
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/services" className="flex items-center gap-2">
                    <ArrowLeft className="w-5 h-5" />
                    BACK TO SERVICES
                  </Link>
                </Button>
              </div>
            </ScrollAnimation>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HealthcarePage;