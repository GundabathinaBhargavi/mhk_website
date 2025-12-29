import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src="/MHK logo1.svg" alt="MHK Logo" className="h-8 w-auto filter brightness-0 invert" />
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Transforming businesses through cutting-edge AI technology and dedicated partnership.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/about" className="hover:text-primary-foreground transition-colors">Who we are</Link></li>
              <li><Link to="/services" className="hover:text-primary-foreground transition-colors">What we do</Link></li>
              <li><Link to="/products" className="hover:text-primary-foreground transition-colors">Our Products</Link></li>
              <li><Link to="/careers" className="hover:text-primary-foreground transition-colors">Join Us</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-semibold mb-4">Locations</h4>
            <div className="space-y-4 text-sm text-primary-foreground/70">
              <div>
                <p className="font-medium text-primary-foreground">USA</p>
                <p>12345 Jones Rd, STE 126</p>
                <p>Houston, TX 77070</p>
              </div>
              <div>
                <p className="font-medium text-primary-foreground">INDIA</p>
                <p>Beside Madhapur Metro Station</p>
                <p>Hyderabad, 500033</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/contact" className="hover:text-primary-foreground transition-colors">Contact Us</Link></li>
              <li><a href="mailto:info@mhktechinc.com" className="hover:text-primary-foreground transition-colors">info@mhktechinc.com</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-sm text-primary-foreground/50">
          <p>© {new Date().getFullYear()} MHK Tech INC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
