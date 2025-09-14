import { motion } from 'framer-motion';
import { Award, Users, Globe, Target, Heart, Lightbulb } from 'lucide-react';

const Company = () => {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in every project, delivering solutions that exceed expectations.'
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'We build trust through transparent communication and ethical business practices.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We embrace new technologies and creative approaches to solve complex challenges.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and foster strong partnerships with our clients.'
    }
  ];

  const certifications = [
    { name: 'ISO 9001:2015', type: 'Quality Management' },
    { name: 'ISO 27001:2013', type: 'Information Security' },
    { name: 'AWS Partner', type: 'Cloud Technology' },
    { name: 'Microsoft Gold Partner', type: 'Enterprise Solutions' }
  ];

  const offices = [
    { city: 'New York', country: 'USA', employees: '25+' },
    { city: 'London', country: 'UK', employees: '20+' },
    { city: 'Toronto', country: 'Canada', employees: '15+' },
    { city: 'Sydney', country: 'Australia', employees: '18+' },
    { city: 'Mumbai', country: 'India', employees: '50+' },
    { city: 'Dubai', country: 'UAE', employees: '12+' }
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
              Who We Are
            </h1>
            <p className="text-xl lg:text-2xl text-primary-foreground/90 leading-relaxed">
              We are a global technology company passionate about building 
              innovative solutions that transform businesses and improve lives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="sapphire-section">
        <div className="sapphire-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="sapphire-card"
            >
              <Target className="h-12 w-12 text-primary mb-6" />
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                To empower businesses worldwide with cutting-edge technology solutions 
                that drive growth, efficiency, and innovation. We are committed to 
                delivering exceptional value through our expertise in web development, 
                mobile applications, AI, and cloud technologies.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="sapphire-card"
            >
              <Globe className="h-12 w-12 text-accent mb-6" />
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                To be the world's most trusted technology partner, known for our 
                innovation, reliability, and commitment to client success. We envision 
                a future where technology seamlessly enhances human potential and 
                creates sustainable value for all stakeholders.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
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
              Our Core <span className="gradient-text">Values</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              These values guide everything we do and shape our culture of excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="sapphire-card text-center hover-lift"
              >
                <value.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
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
              Certifications & <span className="gradient-text">Awards</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our commitment to quality and excellence is recognized by industry leaders.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="sapphire-card text-center hover-lift"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{cert.name}</h3>
                <p className="text-muted-foreground text-sm">{cert.type}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Offices */}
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
              Global <span className="gradient-text">Presence</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              With offices across six countries, we provide 24/7 support and local expertise worldwide.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offices.map((office, index) => (
              <motion.div
                key={`${office.city}-${office.country}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="sapphire-card hover-lift"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold">{office.city}</h3>
                    <p className="text-muted-foreground">{office.country}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{office.employees}</div>
                    <div className="text-sm text-muted-foreground">Employees</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Globe className="h-4 w-4" />
                  <span>Full-service office</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Company;