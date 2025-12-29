// import React, { useState } from 'react';
// import Navbar from '@/components/Navbar';
// import Footer from '@/components/Footer';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Textarea } from '@/components/ui/textarea';
// import { toast } from '@/hooks/use-toast';
// import { MapPin, Mail, Phone, Send } from 'lucide-react';

// const ContactPage: React.FC = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     company: '',
//     message: '',
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     toast({
//       title: "Message Sent!",
//       description: "We'll get back to you as soon as possible.",
//     });
//     setFormData({ name: '', email: '', company: '', message: '' });
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       <Navbar />
      
//       <main className="pt-20">
//         {/* Hero Section */}
//         <section className="py-20 lg:py-32 gradient-hero">
//           <div className="container mx-auto px-4 lg:px-8">
//             <div className="max-w-4xl mx-auto text-center">
//               <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
//                 Contact Us
//               </h1>
//               <p className="text-xl text-muted-foreground">
//                 Ready to transform your business with AI? Let's talk.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Leaders Section */}
//         <section className="py-20 lg:py-32">
//           <div className="container mx-auto px-4 lg:px-8">
//             <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">About the Leaders</h2>
//             <div className="max-w-6xl mx-auto">
//               <div className="grid lg:grid-cols-2 gap-12 items-center">
//                 <div>
//                   <h3 className="text-2xl font-semibold text-foreground mb-4">Rajesh Kota - Principal at MHK TECH INC</h3>
//                   <p className="text-muted-foreground mb-6">
//                     Rajesh Kota is a seasoned Principal at MHK TECH INC, bringing over 9 years of expertise in developing and implementing cutting-edge Cloud, AI, ML, ETL, BI, and MDM solutions. 
//                     With a strong background from Monash University and extensive experience in IT Consulting, Outsourcing, Project Management, and Program Management, Rajesh has been instrumental in driving technological innovation and business transformation.
//                   </p>
//                   <p className="text-muted-foreground mb-6">
//                     As a key leader at MHK TECH INC since 2017, Rajesh has served as both Principal and MDM Consultant, focusing on delivering high-impact solutions across various industries. 
//                     His work in master data management and enterprise solutions has earned him recognition in the Greater Houston area and beyond, with a network of over 500 professional connections.
//                   </p>
//                   <p className="text-muted-foreground">
//                     Connect with Rajesh on LinkedIn to learn more about his insights and contributions to the tech industry.
//                   </p>
//                   <div className="mt-6">
//                     <a 
//                       href="https://www.linkedin.com/search/results/all/?keywords=mhk%20tech%20inc&origin=GLOBAL_SEARCH_HEADER&sid=5TV" 
//                       target="_blank" 
//                       rel="noopener noreferrer"
//                       className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
//                     >
//                       View LinkedIn Profile
//                       <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
//                         <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
//                       </svg>
//                     </a>
//                   </div>
//                 </div>
//                 <div className="flex justify-center lg:justify-end">
//                   <div className="relative">
//                     <img 
//                       src="/contact.jpeg" 
//                       alt="Rajesh Kota" 
//                       className="w-[28rem] h-[28rem] object-cover rounded-lg shadow-lg select-none" 
//                       onContextMenu={(e) => e.preventDefault()}
//                       onDragStart={(e) => e.preventDefault()}
//                       style={{ userSelect: 'none', pointerEvents: 'none' }}
//                     />
//                     <div className="absolute inset-0 bg-transparent pointer-events-none"></div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Contact Form & Info */}
//         <section className="py-20 gradient-purple">
//           <div className="container mx-auto px-4 lg:px-8">
//             <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
//               {/* Form */}
//               <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-primary/20">
//                 <h2 className="text-2xl font-bold text-foreground mb-6">Send us a message</h2>
//                 <form onSubmit={handleSubmit} className="space-y-6">
//                   <div>
//                     <label className="block text-sm font-medium text-foreground mb-2">Name</label>
//                     <Input
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       placeholder="Your name"
//                       required
//                       className="border-primary/20 focus:border-primary"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-foreground mb-2">Email</label>
//                     <Input
//                       name="email"
//                       type="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="your@email.com"
//                       required
//                       className="border-primary/20 focus:border-primary"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-foreground mb-2">Company</label>
//                     <Input
//                       name="company"
//                       value={formData.company}
//                       onChange={handleChange}
//                       placeholder="Your company"
//                       className="border-primary/20 focus:border-primary"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-foreground mb-2">Message</label>
//                     <Textarea
//                       name="message"
//                       value={formData.message}
//                       onChange={handleChange}
//                       placeholder="How can we help you?"
//                       rows={5}
//                       required
//                       className="border-primary/20 focus:border-primary"
//                     />
//                   </div>
//                   <Button type="submit" variant="gradient" size="xl" className="w-full gap-2">
//                     <Send className="w-4 h-4" />
//                     Send Message
//                   </Button>
//                 </form>
//               </div>

//               {/* Contact Info */}
//               <div>
//                 <h2 className="text-2xl font-bold text-foreground mb-6">Get in touch</h2>
//                 <div className="space-y-8">
//                   <div className="flex gap-4">
//                     <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
//                       <Mail className="w-5 h-5 text-primary" />
//                     </div>
//                     <div>
//                       <h3 className="font-semibold text-foreground mb-1">Email</h3>
//                       <a href="mailto:info@mhktechinc.com" className="text-muted-foreground hover:text-primary transition-colors">
//                         info@mhktechinc.com
//                       </a>
//                     </div>
//                   </div>

//                   <div className="flex gap-4">
//                     <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
//                       <Phone className="w-5 h-5 text-primary" />
//                     </div>
//                     <div>
//                       <h3 className="font-semibold text-foreground mb-1">Phone</h3>
//                       <p className="text-muted-foreground">+1 (713) 555-0123</p>
//                     </div>
//                   </div>

//                   <div className="space-y-6">
//                     <div className="flex gap-4">
//                       <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
//                         <MapPin className="w-5 h-5 text-primary" />
//                       </div>
//                       <div>
//                         <h3 className="font-semibold text-foreground mb-1">USA</h3>
//                         <p className="text-muted-foreground">
//                           12345 Jones Rd, STE 126<br />
//                           Houston, TX 77070 USA
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex gap-4">
//                       <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
//                         <MapPin className="w-5 h-5 text-primary" />
//                       </div>
//                       <div>
//                         <h3 className="font-semibold text-foreground mb-1">INDIA</h3>
//                         <p className="text-muted-foreground">
//                           Beside Madhapur Metro Station<br />
//                           Jubilee Hills, Hyderabad, 500033
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex gap-4">
//                       <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
//                         <MapPin className="w-5 h-5 text-primary" />
//                       </div>
//                       <div>
//                         <h3 className="font-semibold text-foreground mb-1">CANADA</h3>
//                         <p className="text-muted-foreground">
//                           132 Daylily Lane<br />
//                           Kitchener, Ontario, N2R 0L7
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Locations Map */}
//         <section className="py-20 lg:py-32 bg-muted/30">
//           <div className="container mx-auto px-4 lg:px-8">
//             <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Our Global Presence</h2>
//             <div className="max-w-6xl mx-auto">
//               <div className="relative">
//                 <img src="/worldmap2.jpg" alt="World Map" className="w-full h-auto rounded-lg shadow-lg" />
//                 {/* Markers */}
//                 <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-white rounded-full animate-pulse border-2 border-primary" title="USA - Houston, TX"></div>
//                 <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-white rounded-full animate-pulse border-2 border-primary" title="India - Hyderabad"></div>
//                 <div className="absolute top-1/3 right-1/3 w-4 h-4 bg-white rounded-full animate-pulse border-2 border-primary" title="Canada - Kitchener, Ontario"></div>
//               </div>
//               <div className="grid md:grid-cols-3 gap-8 mt-12">
//                 <div className="text-center">
//                   <h3 className="text-xl font-semibold text-foreground mb-2">USA</h3>
//                   <p className="text-muted-foreground">Houston, TX</p>
//                 </div>
//                 <div className="text-center">
//                   <h3 className="text-xl font-semibold text-foreground mb-2">India</h3>
//                   <p className="text-muted-foreground">Hyderabad</p>
//                 </div>
//                 <div className="text-center">
//                   <h3 className="text-xl font-semibold text-foreground mb-2">Canada</h3>
//                   <p className="text-muted-foreground">Kitchener, Ontario</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default ContactPage;


import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { MapPin, Mail, Phone, Send } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you as soon as possible.",
    });
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 gradient-hero">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Contact Us
              </h1>
              <p className="text-xl text-muted-foreground">
                Ready to transform your business with AI? Let's talk.
              </p>
            </div>
          </div>
        </section>

        {/* Leaders Section */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              {/* UPDATED: Left alignment and Gradient Heading */}
              <h2 className="text-4xl md:text-5xl font-bold mb-12 text-left bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-pink-500">
                About the Leaders
              </h2>
              
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-semibold text-foreground mb-4">Rajesh Kota - Principal at MHK TECH INC</h3>
                  <p className="text-muted-foreground mb-6">
                    Rajesh Kota is a seasoned Principal at MHK TECH INC, bringing over 9 years of expertise in developing and implementing cutting-edge Cloud, AI, ML, ETL, BI, and MDM solutions. 
                    With a strong background from Monash University and extensive experience in IT Consulting, Outsourcing, Project Management, and Program Management, Rajesh has been instrumental in driving technological innovation and business transformation.
                  </p>
                  <p className="text-muted-foreground mb-6">
                    As a key leader at MHK TECH INC since 2017, Rajesh has served as both Principal and MDM Consultant, focusing on delivering high-impact solutions across various industries. 
                    His work in master data management and enterprise solutions has earned him recognition in the Greater Houston area and beyond, with a network of over 500 professional connections.
                  </p>
                  <p className="text-muted-foreground">
                    Connect with Rajesh on LinkedIn to learn more about his insights and contributions to the tech industry.
                  </p>
                  <div className="mt-6">
                    <a 
                      href="https://www.linkedin.com/search/results/all/?keywords=mhk%20tech%20inc&origin=GLOBAL_SEARCH_HEADER&sid=5TV" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
                    >
                      View LinkedIn Profile
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="flex justify-center lg:justify-end">
                  <div className="relative">
                    <img 
                      src="/contact.jpeg" 
                      alt="Rajesh Kota" 
                      className="w-[28rem] h-[28rem] object-cover rounded-lg shadow-lg select-none" 
                      onContextMenu={(e) => e.preventDefault()}
                      onDragStart={(e) => e.preventDefault()}
                      style={{ userSelect: 'none', pointerEvents: 'none' }}
                    />
                    <div className="absolute inset-0 bg-transparent pointer-events-none"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-20 gradient-purple">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
              {/* Form */}
              <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-primary/20">
                <h2 className="text-2xl font-bold text-foreground mb-6">Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className="border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Company</label>
                    <Input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your company"
                      className="border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="How can we help you?"
                      rows={5}
                      required
                      className="border-primary/20 focus:border-primary"
                    />
                  </div>
                  <Button type="submit" variant="gradient" size="xl" className="w-full gap-2">
                    <Send className="w-4 h-4" />
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Contact Info */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Get in touch</h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Email</h3>
                      <a href="mailto:info@mhktechinc.com" className="text-muted-foreground hover:text-primary transition-colors">
                        info@mhktechinc.com
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                      <p className="text-muted-foreground">+1 (713) 555-0123</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">USA</h3>
                        <p className="text-muted-foreground">
                          12345 Jones Rd, STE 126<br />
                          Houston, TX 77070 USA
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">INDIA</h3>
                        <p className="text-muted-foreground">
                          Beside Madhapur Metro Station<br />
                          Jubilee Hills, Hyderabad, 500033
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">CANADA</h3>
                        <p className="text-muted-foreground">
                          132 Daylily Lane<br />
                          Kitchener, Ontario, N2R 0L7
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Locations Map */}
        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Our Global Presence</h2>
            <div className="max-w-6xl mx-auto">
              <div className="relative">
                <img src="/worldmap2.jpg" alt="World Map" className="w-full h-auto rounded-lg shadow-lg" />
                {/* Markers */}
                <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-white rounded-full animate-pulse border-2 border-primary" title="USA - Houston, TX"></div>
                <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-white rounded-full animate-pulse border-2 border-primary" title="India - Hyderabad"></div>
                <div className="absolute top-1/3 right-1/3 w-4 h-4 bg-white rounded-full animate-pulse border-2 border-primary" title="Canada - Kitchener, Ontario"></div>
              </div>
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-foreground mb-2">USA</h3>
                  <p className="text-muted-foreground">Houston, TX</p>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-foreground mb-2">India</h3>
                  <p className="text-muted-foreground">Hyderabad</p>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Canada</h3>
                  <p className="text-muted-foreground">Kitchener, Ontario</p>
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

export default ContactPage;