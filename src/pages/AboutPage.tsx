

import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';
import caseStudyHeroImg from '@/assets/case-study-hero.jpg';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
          <img
            src={caseStudyHeroImg}
            alt="Case Study"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/50" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-primary-foreground">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Case Study</h1>
            <Button variant="cta" size="xl" asChild>
              <Link to="/contact" className="flex items-center gap-2">
                TAKE THE LEAD
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Content Section (Who We Are) - Reduced bottom padding */}
        <section className="pt-20 lg:pt-32 pb-8">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Who We Are</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="mb-6">
                  MHK Tech Inc. is a leading technology company specializing in AI solutions, data science, and enterprise software development. Founded with a vision to transform businesses through cutting-edge technology, we have grown to become a trusted partner for organizations worldwide.
                </p>
                <p className="mb-6">
                  Our team of experts brings together decades of experience in artificial intelligence, machine learning, and software engineering. We are passionate about solving complex business challenges and delivering innovative solutions that drive real results.
                </p>
                <p>
                  With offices in the USA, India, and Canada, we serve clients across industries including healthcare, finance, retail, and manufacturing. Our commitment to excellence and customer satisfaction has earned us a reputation as a reliable technology partner.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Events Section - Reduced top padding */}
        <section className="pt-12 pb-20 lg:pb-32 bg-muted/30">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">Events</h2>
            
            <div className="max-w-4xl mx-auto mb-12 text-center text-muted-foreground">
              <p className="leading-relaxed">
                At MHK Tech, we believe that innovation thrives in community. Throughout the year, we host a variety of dynamic events designed to bring together industry leaders, aspiring developers, and tech enthusiasts from around the globe. Whether it is a deep-dive technical workshop, a high-level leadership summit, or a casual networking mixer, our events provide the perfect platform to share knowledge and spark new ideas. We are committed to fostering an environment where collaboration happens naturally and where the next big breakthrough in AI and software development can take root. Join us as we explore the future of technology together.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'Startup Pitch Event', desc: 'Showcase your innovative ideas and connect with investors.', img: '/ours4.jpeg' },
                { title: 'AI Innovation Summit 2025', desc: 'Join us for the latest in AI technology and networking opportunities.', img: '/ours1.jpeg' },
                { title: 'Tech Leadership Conference', desc: 'Insights from industry leaders on emerging technologies.', img: '/ours3.jpeg' },
                { title: 'Data Science Workshop', desc: 'Hands-on workshop covering advanced data analytics techniques.', img: '/ours2.jpeg' },
              ].map((event, index) => (
                <div key={index} className="bg-card rounded-2xl overflow-hidden shadow-card border-2 border-primary/20">
                  <div className="h-64 bg-muted">
                    <img src={event.img} alt={event.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2">{event.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{event.desc}</p>
                    <div className="text-muted-foreground text-xs space-y-1">
                      <p>Event Date: December 15, 2025</p>
                      <p>Location: Houston, TX</p>
                      <p>Time: 9:00 AM - 5:00 PM</p>
                      <p>Speakers: Industry Experts</p>
                      <p>Topics: AI, ML, Data Science</p>
                      <p>Registration: Open Now</p>
                      <p>Capacity: 200 attendees</p>
                      <p>Networking: Included</p>
                      <p>Workshops: Hands-on sessions</p>
                      <p>Certificates: Provided</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;