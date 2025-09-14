import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { 
  Users, 
  Award, 
  Heart, 
  Briefcase, 
  GraduationCap, 
  Coffee,
  Mail,
  MapPin,
  Clock,
  Zap
} from 'lucide-react';

const Careers = () => {
  const benefits = [
    {
      icon: GraduationCap,
      title: 'Professional Growth',
      description: 'Continuous learning opportunities with training budgets and conference attendance.'
    },
    {
      icon: Heart,
      title: 'Work-Life Balance',
      description: 'Flexible working hours and remote work options to maintain healthy balance.'
    },
    {
      icon: Users,
      title: 'Collaborative Culture',
      description: 'Work with talented professionals in an inclusive and supportive environment.'
    },
    {
      icon: Award,
      title: 'Competitive Benefits',
      description: 'Comprehensive health coverage, retirement plans, and performance bonuses.'
    }
  ];

  const hiringProcess = [
    { step: 1, title: 'Application Review', description: 'We review your application and portfolio' },
    { step: 2, title: 'Phone Screening', description: 'Initial conversation about your background' },
    { step: 3, title: 'Technical Interview', description: 'Skills assessment and technical discussion' },
    { step: 4, title: 'Final Interview', description: 'Meet the team and discuss your fit' },
    { step: 5, title: 'Offer', description: 'Welcome to the Sapphire family!' }
  ];

  const team = [
    { name: 'Sarah Chen', role: 'Lead Developer', department: 'Engineering' },
    { name: 'Michael Rodriguez', role: 'UX Designer', department: 'Design' },
    { name: 'Emily Johnson', role: 'Project Manager', department: 'Operations' },
    { name: 'David Kim', role: 'AI Specialist', department: 'Innovation' },
    { name: 'Lisa Thompson', role: 'DevOps Engineer', department: 'Infrastructure' },
    { name: 'Alex Patel', role: 'Product Manager', department: 'Strategy' }
  ];

  const openings = [
    {
      title: 'Senior React Developer',
      department: 'Engineering',
      location: 'Remote / New York',
      type: 'Full-time',
      description: 'Build scalable web applications using React, TypeScript, and modern tools.'
    },
    {
      title: 'Mobile App Developer',
      department: 'Engineering',
      location: 'London / Remote',
      type: 'Full-time',
      description: 'Develop cross-platform mobile applications using React Native and Flutter.'
    },
    {
      title: 'AI/ML Engineer',
      department: 'Innovation',
      location: 'Mumbai / Remote',
      type: 'Full-time',
      description: 'Design and implement machine learning solutions for client projects.'
    },
    {
      title: 'UX/UI Designer',
      department: 'Design',
      location: 'Toronto / Remote',
      type: 'Full-time',
      description: 'Create beautiful and intuitive user experiences for web and mobile apps.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="sapphire-section bg-gradient-to-br from-primary via-primary-light to-accent text-primary-foreground">
        <div className="sapphire-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Build Your Future With Us
            </h1>
            <p className="text-xl lg:text-2xl text-primary-foreground/90 leading-relaxed mb-8">
              Join our global team of innovators and help shape the future of technology. 
              We're looking for passionate individuals ready to make an impact.
            </p>
            <Button 
              size="lg"
              className="bg-accent hover:bg-accent-light text-primary font-semibold px-8 py-4"
            >
              View Open Positions
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="sapphire-section">
        <div className="sapphire-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Who <span className="gradient-text">We Are</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Sapphire Solutions is a global technology company with over 15 years of experience 
              delivering innovative solutions. We combine cutting-edge technology with human creativity 
              to solve complex business challenges.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="sapphire-section bg-secondary/30">
        <div className="sapphire-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Why Work <span className="gradient-text">With Us</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="sapphire-card text-center hover-lift"
              >
                <benefit.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Life at Sapphire */}
      <section className="sapphire-section" id="life">
        <div className="sapphire-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Life at <span className="gradient-text">Sapphire</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience our vibrant culture, inspiring workspaces, and collaborative environment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Innovation Hub', description: 'State-of-the-art workspaces designed for creativity and collaboration.' },
              { title: 'Team Events', description: 'Regular team building activities, tech talks, and social gatherings.' },
              { title: 'Flexible Environment', description: 'Work from our offices or remotely - whatever suits you best.' }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="sapphire-card hover-lift"
              >
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="sapphire-section bg-secondary/30">
        <div className="sapphire-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Our Hiring <span className="gradient-text">Process</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {hiringProcess.map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="sapphire-card text-center hover-lift"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold">
                  {process.step}
                </div>
                <h3 className="font-semibold mb-2">{process.title}</h3>
                <p className="text-muted-foreground text-sm">{process.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our People */}
      <section className="sapphire-section">
        <div className="sapphire-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Our People, Our <span className="gradient-text">Pride</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="sapphire-card text-center hover-lift"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg">{member.name}</h3>
                <p className="text-primary text-sm">{member.role}</p>
                <p className="text-muted-foreground text-sm">{member.department}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="sapphire-section bg-secondary/30" id="apply">
        <div className="sapphire-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Current <span className="gradient-text">Openings</span>
            </h2>
          </motion.div>

          <div className="space-y-6">
            {openings.map((job, index) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="sapphire-card hover-lift"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                  <div className="flex-1 mb-4 lg:mb-0">
                    <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
                    <p className="text-muted-foreground mb-3">{job.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Briefcase className="h-4 w-4" />
                        <span>{job.department}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{job.type}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button className="btn-sapphire text-primary-foreground">
                      Apply Now
                    </Button>
                    <Button variant="outline" className="btn-sapphire-outline">
                      <Mail className="h-4 w-4 mr-2" />
                      Email
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Career CTA */}
      <section className="sapphire-section bg-gradient-to-br from-primary to-accent text-primary-foreground">
        <div className="sapphire-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Ready to Join Our Team?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Don't see the perfect position? Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center space-x-2 text-lg">
                <Mail className="h-5 w-5 text-accent" />
                <span className="font-semibold">Send Resume to:</span>
              </div>
              <a 
                href="mailto:jobs@sapphiresolutions.net"
                className="text-accent hover:text-accent-light font-semibold text-lg underline"
              >
                jobs@sapphiresolutions.net
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Subscription */}
      <section className="sapphire-section">
        <div className="sapphire-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="sapphire-card max-w-2xl mx-auto text-center"
          >
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="text-muted-foreground mb-6">
              Subscribe to get notified about new job openings and company updates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Input placeholder="Your Name" className="flex-1" />
              <Input placeholder="Email Address" type="email" className="flex-1" />
              <Input placeholder="Mobile Number" type="tel" className="flex-1" />
            </div>
            <Button className="btn-sapphire text-primary-foreground mt-4 w-full sm:w-auto">
              Subscribe
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Careers;