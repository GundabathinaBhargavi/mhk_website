
// import React from 'react';
// import { Link } from 'react-router-dom';
// import Navbar from '@/components/Navbar';
// import Footer from '@/components/Footer';
// import officeHeroImg from '@/assets/office-hero.jpg';
// import { ArrowRight, MapPin } from 'lucide-react';

// const CareersPage: React.FC = () => {
//   const jobs = [
//     { 
//       id: 'senior-ai-engineer',
//       title: 'Senior AI Engineer', 
//       location: 'Houston, TX', 
//       type: 'Full-time',
//       description: 'Lead the development of advanced AI models and machine learning algorithms. Collaborate with cross-functional teams to integrate AI solutions into enterprise applications. Requires 5+ years of experience in Python, TensorFlow, and cloud platforms.'
//     },
//     { 
//       id: 'data-scientist',
//       title: 'Data Scientist', 
//       location: 'Remote', 
//       type: 'Full-time',
//       description: 'Analyze complex datasets to extract actionable insights. Build predictive models and data visualizations. Experience with R, Python, SQL, and statistical analysis required. PhD in Data Science or related field preferred.'
//     },
//     { 
//       id: 'full-stack-developer',
//       title: 'Full Stack Developer', 
//       location: 'Hyderabad, India', 
//       type: 'Full-time',
//       description: 'Develop and maintain web applications using modern technologies. Work on both frontend (React, Angular) and backend (Node.js, Python) systems. 3+ years of experience in full-stack development and agile methodologies.'
//     },
//     { 
//       id: 'product-manager',
//       title: 'Product Manager', 
//       location: 'Houston, TX', 
//       type: 'Full-time',
//       description: 'Drive product strategy and roadmap for AI-powered solutions. Work closely with engineering, design, and business teams. MBA or equivalent experience with 4+ years in product management in tech industry.'
//     },
//     { 
//       id: 'devops-engineer',
//       title: 'DevOps Engineer', 
//       location: 'Remote', 
//       type: 'Full-time',
//       description: 'Implement and maintain CI/CD pipelines, infrastructure automation, and cloud deployments. Experience with AWS, Docker, Kubernetes, and monitoring tools. 3+ years in DevOps and scripting languages.'
//     },
//     { 
//       id: 'ux-designer',
//       title: 'UX Designer', 
//       location: 'Kitchener, Canada', 
//       type: 'Full-time',
//       description: 'Design intuitive user experiences for web and mobile applications. Create wireframes, prototypes, and conduct user research. Portfolio demonstrating UX/UI design skills and 3+ years of experience required.'
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-background">
//       <Navbar />
      
//       <main className="pt-20">
//         {/* Hero Section */}
//         <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
//           <img
//             src={officeHeroImg}
//             alt="The MHK Team"
//             className="absolute inset-0 w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-foreground/60" />
//           <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-primary-foreground px-4">
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">The MHK TEAM</h1>
//             <p className="text-lg md:text-xl max-w-2xl opacity-90">
//               Join our team of innovators and problem-solvers and be a part of our future.
//             </p>
//           </div>
//         </section>

//         {/* Job Openings */}
//         <section className="py-20 lg:py-32 gradient-hero">
//           <div className="container mx-auto px-4 lg:px-8">
//             <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
//               Current Openings
//             </h2>
//             <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
//               We're always looking for talented individuals to join our growing team.
//             </p>
            
//             <div className="max-w-4xl mx-auto flex flex-col gap-16">
//               {jobs.map((job, index) => (
//                 <Link key={index} to={`/careers/${job.id}`} className="block">
//                   <div 
//                     className="
//                       group relative flex flex-col md:flex-row md:items-center justify-between p-8 rounded-2xl 
//                       bg-card/80 backdrop-blur-md border-2 border-primary/20 
//                       shadow-lg cursor-pointer
                      
//                       /* --- INTERACTIVE EFFECTS --- */
//                       transition-all duration-300 ease-out
//                       hover:-translate-y-2 
//                       hover:shadow-2xl hover:shadow-primary/20
//                       hover:border-primary/60
//                       hover:bg-card
//                     "
//                   >
//                     {/* Content Container */}
//                     <div className="mb-6 md:mb-0 flex items-center gap-4 z-10">
//                       <div className="flex-1">
//                         <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 mb-3">
//                           {job.title}
//                         </h3>
//                         <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
//                           <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded text-primary">
//                              <MapPin className="w-3.5 h-3.5" />
//                              <span className="font-medium">{job.location}</span>
//                           </div>
//                           <span>•</span>
//                           <span className="font-medium">{job.type}</span>
//                         </div>
//                         <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl">
//                           {job.description}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Arrow / CTA */}
//                     <div className="flex items-center gap-2 text-primary font-bold 
//                       transition-all duration-300 group-hover:gap-4 group-hover:translate-x-1">
//                       <span>View Position</span>
//                       <ArrowRight className="w-5 h-5" />
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Core Values */}
//         <section className="py-20 gradient-purple">
//           <div className="container mx-auto px-4 lg:px-8">
//             <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
//               Our Core Values
//             </h2>
//             <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
//               {[
//                 { title: 'Innovation', desc: "Let's push the envelope, Let's think outside the box!" },
//                 { title: 'Trustworthiness', desc: 'Dependability & trustworthiness in all facets of our business.' },
//                 { title: 'Agility', desc: 'Needs and technologies are always evolving, so are we!' },
//               ].map((value, index) => (
//                 <div 
//                   key={index} 
//                   className="text-center p-8 rounded-2xl bg-card/80 backdrop-blur-sm border-2 border-primary/20
//                     shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
//                 >
//                   <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
//                   <p className="text-muted-foreground">{value.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default CareersPage;


import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import officeHeroImg from '@/assets/office-hero.jpg';
import { 
  ArrowRight, 
  MapPin, 
  Lightbulb, 
  ShieldCheck, 
  Zap, 
  PenTool, 
  GraduationCap, 
  Heart, 
  Smile, 
  Briefcase, 
  Star 
} from 'lucide-react';

const CareersPage: React.FC = () => {
  const jobs = [
    { 
      id: 'senior-ai-engineer',
      title: 'Senior AI Engineer', 
      location: 'Houston, TX', 
      type: 'Full-time',
      description: 'Lead the development of advanced AI models and machine learning algorithms. Collaborate with cross-functional teams to integrate AI solutions into enterprise applications. Requires 5+ years of experience in Python, TensorFlow, and cloud platforms.'
    },
    { 
      id: 'data-scientist',
      title: 'Data Scientist', 
      location: 'Remote', 
      type: 'Full-time',
      description: 'Analyze complex datasets to extract actionable insights. Build predictive models and data visualizations. Experience with R, Python, SQL, and statistical analysis required. PhD in Data Science or related field preferred.'
    },
    { 
      id: 'full-stack-developer',
      title: 'Full Stack Developer', 
      location: 'Hyderabad, India', 
      type: 'Full-time',
      description: 'Develop and maintain web applications using modern technologies. Work on both frontend (React, Angular) and backend (Node.js, Python) systems. 3+ years of experience in full-stack development and agile methodologies.'
    },
    { 
      id: 'product-manager',
      title: 'Product Manager', 
      location: 'Houston, TX', 
      type: 'Full-time',
      description: 'Drive product strategy and roadmap for AI-powered solutions. Work closely with engineering, design, and business teams. MBA or equivalent experience with 4+ years in product management in tech industry.'
    },
    { 
      id: 'devops-engineer',
      title: 'DevOps Engineer', 
      location: 'Remote', 
      type: 'Full-time',
      description: 'Implement and maintain CI/CD pipelines, infrastructure automation, and cloud deployments. Experience with AWS, Docker, Kubernetes, and monitoring tools. 3+ years in DevOps and scripting languages.'
    },
    { 
      id: 'ux-designer',
      title: 'UX Designer', 
      location: 'Kitchener, Canada', 
      type: 'Full-time',
      description: 'Design intuitive user experiences for web and mobile applications. Create wireframes, prototypes, and conduct user research. Portfolio demonstrating UX/UI design skills and 3+ years of experience required.'
    },
  ];

  const coreValues = [
    { 
      icon: Lightbulb, 
      title: 'Innovation', 
      desc: "Let's push the envelope, Let's think outside the box!" 
    },
    { 
      icon: ShieldCheck, 
      title: 'Trustworthiness', 
      desc: 'Dependability & trustworthiness in all facets of our business.' 
    },
    { 
      icon: Zap, 
      title: 'Agility', 
      desc: 'Needs and technologies are always evolving, so are we!' 
    },
    { 
      icon: PenTool, 
      title: 'Creativity', 
      desc: 'Transforming complex challenges into elegant, creative solutions.' 
    },
    { 
      icon: GraduationCap, 
      title: 'Learning', 
      desc: 'Continuous growth through knowledge sharing and curiosity.' 
    },
    { 
      icon: Heart, 
      title: 'Fun', 
      desc: 'Fostering a joyful, inclusive, and positive work environment.' 
    },
    { 
      icon: Smile, 
      title: 'Customer Satisfaction', 
      desc: 'Our clients’ success and happiness are our ultimate goals.' 
    },
    { 
      icon: Briefcase, 
      title: 'Professionalism', 
      desc: 'Upholding the highest standards of integrity and conduct.' 
    },
    { 
      icon: Star, 
      title: 'Quality over Quantity', 
      desc: 'Excellence in every detail matters more than volume.' 
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
          <img
            src={officeHeroImg}
            alt="The MHK Team"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/60" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-primary-foreground px-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">The MHK TEAM</h1>
            <p className="text-lg md:text-xl max-w-2xl opacity-90">
              Join our team of innovators and problem-solvers and be a part of our future.
            </p>
          </div>
        </section>

        {/* Job Openings */}
        <section className="py-20 lg:py-32 gradient-hero">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
              Current Openings
            </h2>
            <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
              We're always looking for talented individuals to join our growing team.
            </p>
            
            <div className="max-w-4xl mx-auto flex flex-col gap-16">
              {jobs.map((job, index) => (
                <Link key={index} to={`/careers/${job.id}`} className="block">
                  <div 
                    className="
                      group relative flex flex-col md:flex-row md:items-center justify-between p-8 rounded-2xl 
                      bg-card/80 backdrop-blur-md border-2 border-primary/20 
                      shadow-lg cursor-pointer
                      
                      /* --- INTERACTIVE EFFECTS --- */
                      transition-all duration-300 ease-out
                      hover:-translate-y-2 
                      hover:shadow-2xl hover:shadow-primary/20
                      hover:border-primary/60
                      hover:bg-card
                    "
                  >
                    {/* Content Container */}
                    <div className="mb-6 md:mb-0 flex items-center gap-4 z-10">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 mb-3">
                          {job.title}
                        </h3>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded text-primary">
                             <MapPin className="w-3.5 h-3.5" />
                             <span className="font-medium">{job.location}</span>
                          </div>
                          <span>•</span>
                          <span className="font-medium">{job.type}</span>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl">
                          {job.description}
                        </p>
                      </div>
                    </div>

                    {/* Arrow / CTA */}
                    <div className="flex items-center gap-2 text-primary font-bold 
                      transition-all duration-300 group-hover:gap-4 group-hover:translate-x-1">
                      <span>View Position</span>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 gradient-purple">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              Our Core Values
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {coreValues.map((value, index) => (
                <div 
                  key={index} 
                  className="
                    flex flex-col items-center text-center p-8 rounded-2xl 
                    bg-card/80 backdrop-blur-sm border-2 border-primary/10
                    shadow-lg transition-all duration-300 
                    hover:scale-105 hover:shadow-xl hover:border-primary/40
                  "
                >
                  <div className="w-14 h-14 mb-5 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <value.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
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

export default CareersPage;