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

const FinancePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[500px] overflow-hidden gradient-hero">
          <img
            src="/stock.jpeg"
            alt="Finance Industry"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <ScrollAnimation>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">Finance Solutions</h1>
              <p className="text-lg md:text-xl max-w-2xl opacity-90">
                Transforming financial services with cutting-edge AI and cloud technologies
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
                  Our Financial Services Expertise
                </h2>
                <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
                  <div>
                    <img
                      src="/stock.jpeg"
                      alt="Financial Technology Solutions"
                      className="rounded-2xl shadow-2xl border-2 border-primary/20"
                    />
                  </div>
                  <div className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed">
                      Transform your financial operations with our cutting-edge AI solutions. We specialize in algorithmic trading, risk assessment, fraud detection, and automated compliance systems. Our cloud migration services help financial institutions modernize their infrastructure while ensuring regulatory compliance and data security.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      From real-time analytics to predictive modeling, we help you stay ahead in the competitive financial landscape. Our solutions include blockchain integration, automated reporting systems, and AI-powered investment strategies that maximize returns while minimizing risks.
                    </p>
                  </div>
                </div>

                {/* Service Cards */}
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "Algorithmic Trading",
                      desc: "AI-powered trading systems with real-time market analysis and automated execution.",
                      gradient: "from-blue-500/20 via-indigo-500/10 to-transparent"
                    },
                    {
                      title: "Risk Management",
                      desc: "Advanced risk assessment models and portfolio optimization tools.",
                      gradient: "from-purple-500/20 via-pink-500/10 to-transparent"
                    },
                    {
                      title: "Fraud Detection",
                      desc: "Machine learning systems that identify and prevent financial fraud in real-time.",
                      gradient: "from-indigo-500/20 via-cyan-500/10 to-transparent"
                    },
                    {
                      title: "Regulatory Compliance",
                      desc: "Automated compliance monitoring and reporting for financial regulations.",
                      gradient: "from-fuchsia-500/20 via-rose-500/10 to-transparent"
                    },
                    {
                      title: "Blockchain Integration",
                      desc: "Secure blockchain solutions for payments, smart contracts, and asset management.",
                      gradient: "from-green-500/20 via-emerald-500/10 to-transparent"
                    },
                    {
                      title: "Investment Analytics",
                      desc: "Predictive analytics for investment strategies and market forecasting.",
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
                Ready to Transform Your Finance Operations?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Let's discuss how our AI-powered finance solutions can accelerate your digital transformation.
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

export default FinancePage;