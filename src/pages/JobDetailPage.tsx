import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MapPin, Clock, DollarSign } from 'lucide-react';

const JobDetailPage: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();

  const jobs = [
    {
      id: 'senior-ai-engineer',
      title: 'Senior AI Engineer',
      location: 'Houston, TX',
      type: 'Full-time',
      salary: '$120,000 - $160,000',
      description: 'Lead the development of advanced AI models and machine learning algorithms. Collaborate with cross-functional teams to integrate AI solutions into enterprise applications.',
      responsibilities: [
        'Design and implement machine learning models for various business use cases',
        'Collaborate with data scientists and engineers to deploy AI solutions',
        'Optimize model performance and scalability',
        'Stay updated with latest AI/ML technologies and best practices',
        'Mentor junior engineers and contribute to team knowledge sharing'
      ],
      requirements: [
        '5+ years of experience in Python, TensorFlow, and PyTorch',
        'Strong background in machine learning algorithms and deep learning',
        'Experience with cloud platforms (AWS, GCP, or Azure)',
        'PhD or Master\'s degree in Computer Science, AI, or related field',
        'Excellent problem-solving and communication skills'
      ],
      image: '/job-ai-engineer.jpeg'
    },
    {
      id: 'data-scientist',
      title: 'Data Scientist',
      location: 'Remote',
      type: 'Full-time',
      salary: '$100,000 - $140,000',
      description: 'Analyze complex datasets to extract actionable insights. Build predictive models and data visualizations.',
      responsibilities: [
        'Analyze large datasets to identify trends and patterns',
        'Develop predictive models using statistical and machine learning techniques',
        'Create data visualizations and reports for stakeholders',
        'Collaborate with business teams to understand requirements',
        'Present findings to technical and non-technical audiences'
      ],
      requirements: [
        '3+ years of experience in data science and analytics',
        'Proficiency in R, Python, SQL, and statistical analysis',
        'Experience with data visualization tools (Tableau, Power BI)',
        'Master\'s degree in Data Science, Statistics, or related field',
        'Strong analytical and problem-solving skills'
      ],
      image: '/job-ai-engineer.jpeg'
    },
    {
      id: 'full-stack-developer',
      title: 'Full Stack Developer',
      location: 'Hyderabad, India',
      type: 'Full-time',
      salary: '$80,000 - $110,000',
      description: 'Develop and maintain web applications using modern technologies. Work on both frontend and backend systems.',
      responsibilities: [
        'Develop responsive web applications using React and Node.js',
        'Design and implement RESTful APIs',
        'Collaborate with designers to implement UI/UX designs',
        'Write clean, maintainable, and well-documented code',
        'Participate in code reviews and agile development processes'
      ],
      requirements: [
        '3+ years of experience in full-stack development',
        'Proficiency in JavaScript, React, Node.js, and databases',
        'Experience with version control (Git) and CI/CD pipelines',
        'Knowledge of modern web development practices',
        'Bachelor\'s degree in Computer Science or related field'
      ],
      image: '/job-ai-engineer.jpeg'
    },
    {
      id: 'product-manager',
      title: 'Product Manager',
      location: 'Houston, TX',
      type: 'Full-time',
      salary: '$110,000 - $150,000',
      description: 'Drive product strategy and roadmap for AI-powered solutions. Work closely with engineering, design, and business teams.',
      responsibilities: [
        'Define product vision and strategy for AI solutions',
        'Work with engineering teams to prioritize features and roadmaps',
        'Conduct market research and competitive analysis',
        'Collaborate with design and marketing teams',
        'Analyze product metrics and user feedback'
      ],
      requirements: [
        '4+ years of product management experience in tech',
        'Experience with AI/ML products preferred',
        'Strong analytical and strategic thinking skills',
        'MBA or equivalent experience',
        'Excellent communication and leadership skills'
      ],
      image: '/job-ai-engineer.jpeg'
    },
    {
      id: 'devops-engineer',
      title: 'DevOps Engineer',
      location: 'Remote',
      type: 'Full-time',
      salary: '$95,000 - $130,000',
      description: 'Implement and maintain CI/CD pipelines, infrastructure automation, and cloud deployments.',
      responsibilities: [
        'Design and implement CI/CD pipelines',
        'Manage cloud infrastructure and deployments',
        'Automate infrastructure provisioning and configuration',
        'Monitor system performance and reliability',
        'Collaborate with development teams on deployment strategies'
      ],
      requirements: [
        '3+ years of DevOps experience',
        'Proficiency in AWS, Docker, Kubernetes, and scripting',
        'Experience with monitoring and logging tools',
        'Knowledge of infrastructure as code (Terraform, CloudFormation)',
        'Strong problem-solving and troubleshooting skills'
      ],
      image: '/job-ai-engineer.jpeg'
    },
    {
      id: 'ux-designer',
      title: 'UX Designer',
      location: 'Kitchener, Canada',
      type: 'Full-time',
      salary: '$70,000 - $95,000',
      description: 'Design intuitive user experiences for web and mobile applications. Create wireframes, prototypes, and conduct user research.',
      responsibilities: [
        'Create user-centered designs for web and mobile applications',
        'Conduct user research and usability testing',
        'Develop wireframes, prototypes, and design specifications',
        'Collaborate with product and engineering teams',
        'Maintain design systems and style guides'
      ],
      requirements: [
        '3+ years of UX design experience',
        'Proficiency in design tools (Figma, Sketch, Adobe XD)',
        'Strong portfolio demonstrating UX/UI design skills',
        'Knowledge of user research methodologies',
        'Bachelor\'s degree in Design, HCI, or related field'
      ],
      image: '/job-ai-engineer.jpeg'
    },
  ];

  const job = jobs.find(j => j.id === jobId);

  if (!job) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <div className="container mx-auto px-4 lg:px-8 py-20 text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Job Not Found</h1>
            <p className="text-muted-foreground mb-8">The job you're looking for doesn't exist.</p>
            <Link to="/careers">
              <Button>Back to Careers</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 gradient-hero">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                {job.title}
              </h1>
              <div className="flex flex-wrap justify-center gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{job.type}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  <span>{job.salary}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Job Details */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Job Description</h2>
                    <p className="text-muted-foreground text-lg">{job.description}</p>
                  </div>

                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Responsibilities</h2>
                    <ul className="space-y-3 text-muted-foreground">
                      {job.responsibilities.map((resp, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Requirements</h2>
                    <ul className="space-y-3 text-muted-foreground">
                      {job.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-4">
                    <Button size="lg">Apply Now</Button>
                    <Link to="/careers">
                      <Button variant="outline" size="lg">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Careers
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-1">
                  <div className="bg-card rounded-lg p-6 border-2 border-primary/20">
                    <img src={job.image} alt={job.title} className="w-full h-48 object-cover rounded-lg mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">Why Join MHK?</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Competitive salary and benefits</li>
                      <li>• Flexible work arrangements</li>
                      <li>• Professional development opportunities</li>
                      <li>• Innovative work environment</li>
                      <li>• Collaborative team culture</li>
                    </ul>
                  </div>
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

export default JobDetailPage;