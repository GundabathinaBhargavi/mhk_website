import React from 'react';
import aiChatbotImg from '@/assets/ai-chatbot.png';
import enterpriseAiImg from '@/assets/enterprise-ai.png';
import resumeAiImg from '@/assets/resume-ai.png';
import searchSystemsImg from '@/assets/search-systems.png';
import customAiImg from '@/assets/custom-ai.png';

interface SolutionProps {
  number: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  reverse?: boolean;
}

const Solution: React.FC<SolutionProps> = ({ number, title, description, tags, image, reverse }) => {
  return (
    <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 lg:gap-16 py-12 lg:py-16`}>
      {/* Content */}
      <div className="flex-1 w-full">
        <div className="flex items-start gap-4 mb-4">
          <span className="text-6xl lg:text-8xl font-light text-primary">{number}</span>
          <h3 className="text-2xl lg:text-3xl font-semibold text-foreground pt-4">{title}</h3>
        </div>
        <p className="text-muted-foreground mb-6 max-w-xl">{description}</p>
        <div className="flex flex-wrap gap-3">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-4 py-2 text-sm font-medium text-primary border border-primary/30 rounded-full bg-primary/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Image */}
      {number !== '01' || true ? (
        <div className="flex-1 w-full">
          <div className="rounded-2xl overflow-hidden shadow-card">
            <img
              src={image}
              alt={title}
              className="w-full h-64 lg:h-80 object-cover"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
};

const EnterpriseSolutions: React.FC = () => {
  const solutions = [
    {
      number: '01',
      title: 'AI Chatbots',
      description: 'Intelligent conversational AI that transforms customer engagement with 24/7 automated support and natural language understanding.',
      tags: ['Natural Language Processing', '24/7 Availability', 'Multi-channel Integration'],
      image: aiChatbotImg,
    },
    {
      number: '02',
      title: 'Enterprise AI Solutions',
      description: 'Comprehensive AI implementations for business automation, process optimization, and intelligent decision-making systems.',
      tags: ['Process Automation', 'Predictive Analytics', 'Custom Integration'],
      image: enterpriseAiImg,
    },
    {
      number: '03',
      title: 'Resume Screening',
      description: 'Advanced machine learning systems that streamline recruitment by intelligently analyzing and ranking candidate applications.',
      tags: ['ML Algorithms', 'Skills Matching', 'Bias Reduction'],
      image: resumeAiImg,
    },
    {
      number: '04',
      title: 'Intelligent Search Systems',
      description: 'Powerful AI-driven search solutions that understand context and deliver precise results across enterprise data.',
      tags: ['Semantic Search', 'Context Understanding', 'Real-time Results'],
      image: searchSystemsImg,
    },
    {
      number: '05',
      title: 'Custom AI Development',
      description: 'Tailored AI solutions designed specifically for your business needs, from concept to deployment and beyond.',
      tags: ['Bespoke Solutions', 'Full Stack Development', 'Ongoing Support'],
      image: customAiImg,
    },
  ];

  return (
    <section className="py-20 lg:py-32 gradient-section">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Enterprise AI Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transforming businesses through cutting-edge AI technology and dedicated partnership
          </p>
        </div>

        {/* Solutions List */}
        <div className="space-y-8">
          {solutions.map((solution, index) => (
            <Solution
              key={solution.number}
              {...solution}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnterpriseSolutions;
