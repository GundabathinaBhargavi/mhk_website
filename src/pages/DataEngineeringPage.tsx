import React, { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUpRight, Database, Zap, BarChart3, Workflow } from 'lucide-react';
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

const DataEngineeringPage: React.FC = () => {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      title: "ETL/ELT Pipelines",
      description: "Design and implement robust data pipelines for efficient extraction, transformation, and loading.",
      icon: <Workflow className="w-8 h-8 text-primary" />,
      gradient: "from-blue-500/10 to-cyan-500/10"
    },
    {
      title: "Data Warehousing",
      description: "Build scalable data warehouses optimized for high-speed analytics and business intelligence.",
      icon: <Database className="w-8 h-8 text-primary" />,
      gradient: "from-purple-500/10 to-pink-500/10"
    },
    {
      title: "Real-time Streaming",
      description: "Implement real-time architectures using Kafka and Kinesis for instant data processing.",
      icon: <Zap className="w-8 h-8 text-primary" />,
      gradient: "from-orange-500/10 to-red-500/10"
    },
    {
      title: "Big Data Processing",
      description: "Handle massive datasets with distributed computing frameworks like Spark and Hadoop.",
      icon: <BarChart3 className="w-8 h-8 text-primary" />,
      gradient: "from-emerald-500/10 to-teal-500/10"
    }
  ];

  const technologies = [
    "Apache Spark", "Apache Kafka", "AWS Glue", "Azure Data Factory",
    "Google Cloud Dataflow", "Snowflake", "Databricks", "Airflow"
  ];

  const benefits = [
    "Accelerated data processing and analytics capabilities",
    "Scalable infrastructure that grows with your data needs",
    "Real-time insights for faster decision making",
    "Cost-effective data storage and processing solutions",
    "Improved data quality and governance"
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      <main>
        {/* --- HERO SECTION --- */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 gradient-hero relative overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Column: Text */}
              <ScrollAnimation>
                <div className="text-left">
                  <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
                    {/* Fixed: Removed 'italic' class, keeping text-primary for green color */}
                    Data <span className="text-primary">Engineering</span> & Infrastructure
                  </h1>
                  <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                    Build robust, scalable data pipelines and architectures that turn raw data 
                    into actionable business intelligence.
                  </p>
                  <Button variant="cta" size="lg" asChild>
                    <Link to="/contact" className="flex items-center gap-2">
                      START YOUR PROJECT
                      <ArrowUpRight className="w-5 h-5" />
                    </Link>
                  </Button>
                </div>
              </ScrollAnimation>

              {/* Right Column: Effective Image Card Structure */}
              <ScrollAnimation delay={200}>
                <div className="relative group rounded-3xl overflow-hidden shadow-2xl border-2 border-primary/20">
                  <img 
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop" 
                    alt="Data Engineering Servers" 
                    className="w-full h-[400px] lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                   {/* Gradient Overlay for depth */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-background/80 via-background/20 to-primary/10 mix-blend-overlay pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-background/90 to-transparent">
                    <p className="text-primary font-semibold tracking-wider uppercase mb-2">Scalable Architecture</p>
                    <h3 className="text-2xl font-bold text-white">Next-Gen Data Pipelines</h3>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
          {/* Subtle background glowing orb effect */}
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 opacity-50" />
        </section>

        {/* --- SERVICES GRID --- */}
        <section className="py-20 lg:py-32 relative z-20">
          <div className="container mx-auto px-4 lg:px-8">
            <ScrollAnimation>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Data Engineering Services
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Comprehensive data infrastructure solutions for modern analytics and business intelligence
                </p>
              </div>
            </ScrollAnimation>

            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <ScrollAnimation key={index} delay={index * 100} className="h-full">
                  <Card className={`
                    h-full group relative overflow-hidden
                    border-primary/20 transition-all duration-500
                    bg-gradient-to-br from-card to-card/50
                    hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2
                    before:absolute before:inset-0 before:bg-gradient-to-br ${service.gradient} before:opacity-0 before:transition-opacity before:duration-500 group-hover:before:opacity-100
                  `}>
                    <CardHeader className="relative z-10">
                      <div className="flex items-center gap-4 mb-4">
                        {/* RESTORED ICON HERE: {service.icon} was missing in your snippet */}
                        <div className={`
                          p-4 rounded-2xl transition-all duration-500
                          bg-gradient-to-br from-primary/20 to-primary/5
                          group-hover:from-primary/30 group-hover:to-primary/10 group-hover:shadow-lg group-hover:shadow-primary/20
                        `}>
                          {service.icon}
                        </div>
                        <CardTitle className="text-2xl">{service.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <CardDescription className="text-base leading-relaxed text-muted-foreground group-hover:text-foreground/90 transition-colors">
                        {service.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>

        {/* Technologies Section */}
        <section className="py-20 lg:py-32 gradient-purple">
          <div className="container mx-auto px-4 lg:px-8">
            <ScrollAnimation>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Technologies We Use
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Cutting-edge tools and platforms for building scalable data solutions
                </p>
              </div>
            </ScrollAnimation>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {technologies.map((tech, index) => (
                <ScrollAnimation key={index} delay={index * 50}>
                  <Card className="text-center hover:shadow-lg transition-all duration-300 border-primary/20 hover:border-primary/50 hover:-translate-y-1 cursor-default bg-card/50 backdrop-blur-sm">
                    <CardContent className="pt-6 pb-6">
                      <div className="text-sm font-semibold text-foreground group-hover:text-primary leading-tight">
                        {tech}
                      </div>
                    </CardContent>
                  </Card>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits and Image Section */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <ScrollAnimation>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                    Transform Your Data Infrastructure
                  </h2>
                  <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                    Our data engineering expertise helps organizations unlock the full potential of their data
                    through modern, scalable, and efficient data architectures.
                  </p>
                  <ul className="space-y-4">
                    {benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                         <div className="mt-1 bg-primary/10 p-1 rounded-full">
                          <Database className="w-4 h-4 text-primary flex-shrink-0" />
                        </div>
                        <span className="text-muted-foreground leading-relaxed">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={200}>
                <div className="relative group">
                  <img
                    src="https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=2074&auto=format&fit=crop"
                    alt="Data Engineering Infrastructure"
                    className="rounded-2xl shadow-2xl border-2 border-primary/20 w-full object-cover h-[400px] transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent rounded-2xl pointer-events-none" />
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* Case Study Section */}
        <section className="py-20 lg:py-32 gradient-hero">
          <div className="container mx-auto px-4 lg:px-8">
            <ScrollAnimation>
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
                  Data Pipeline Success
                </h2>
                <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-2xl text-primary">Real-time Analytics Platform</CardTitle>
                    <CardDescription className="text-lg">
                      Building a scalable data pipeline for a leading e-commerce company
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed mb-8">
                      We designed and implemented a comprehensive data pipeline that processes millions of
                      transactions daily, providing real-time insights and enabling data-driven decision making.
                      The solution reduced processing time by 80% and improved data accuracy significantly.
                    </p>
                    <div className="grid md:grid-cols-3 gap-6 text-center divide-x divide-border/50">
                      <div className="px-4">
                        <div className="text-4xl font-bold text-primary mb-2">80%</div>
                        <div className="text-sm font-medium text-muted-foreground">Faster Processing</div>
                      </div>
                      <div className="px-4">
                        <div className="text-4xl font-bold text-primary mb-2">99.5%</div>
                        <div className="text-sm font-medium text-muted-foreground">Data Accuracy</div>
                      </div>
                      <div className="px-4">
                        <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                        <div className="text-sm font-medium text-muted-foreground">Real-time Updates</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default DataEngineeringPage;