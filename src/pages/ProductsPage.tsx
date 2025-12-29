import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import dataSyncHeroImg from '@/assets/data-sync-hero.jpg';

const ProductsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
          <img
            src={dataSyncHeroImg}
            alt="Data Connectors"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/60" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-primary-foreground px-4">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 max-w-3xl">
              Data Connectors for Effortless Data Synchronization
            </h1>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-20 lg:py-32 gradient-hero">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-left">
              Toreo Data
            </h2>
            
            <div className="mb-8 text-left">
              <img src="/image.png" alt="Toreo Data" className="w-48 h-48 object-contain rounded-lg shadow-lg" />
            </div>
            
            <div className="flex flex-col lg:flex-row gap-12 mb-16">
              <div className="flex-1">
                <video controls className="w-full rounded-lg shadow-lg">
                  <source src="/mhk_video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="flex-1">
                  <div className="p-8 rounded-2xl bg-card/80 backdrop-blur-sm border-2 border-primary/20 
                    shadow-lg transition-all duration-300">
                  <h3 className="text-2xl font-semibold text-foreground mb-4">About Toreo Data</h3>
                  <p className="text-muted-foreground text-lg">
                    Toreo Data is our comprehensive data integration platform that seamlessly connects, synchronizes, and manages data across multiple sources. 
                    Experience unparalleled data connectivity with real-time sync capabilities, advanced API management, and enterprise-grade security. 
                    Transform your data operations with intelligent automation and powerful analytics dashboards.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: 'Data Integration',
                  desc: 'Seamlessly connect and integrate data from multiple sources into a unified platform.',
                },
                {
                  title: 'Real-time Sync',
                  desc: 'Keep your data synchronized in real-time across all connected systems.',
                },
                {
                  title: 'API Management',
                  desc: 'Powerful API management tools for building and managing data pipelines.',
                },
                {
                  title: 'Data Quality',
                  desc: 'Automated data quality checks and cleansing to ensure accuracy.',
                },
                {
                  title: 'Security & Compliance',
                  desc: 'Enterprise-grade security with full compliance support.',
                },
                {
                  title: 'Analytics Dashboard',
                  desc: 'Visual dashboards for monitoring and analyzing data flows.',
                },
              ].map((product, index) => (
                <div 
                  key={index} 
                  className="group p-8 rounded-2xl bg-card/80 backdrop-blur-sm border-2 border-primary/20 
                    shadow-lg transition-all duration-300 cursor-pointer
                    bg-gradient-to-br from-card via-card to-primary/5"
                >
                  <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-muted-foreground">{product.desc}</p>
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

export default ProductsPage;