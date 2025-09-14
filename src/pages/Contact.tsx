import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  Globe,
  MessageSquare,
  HeadphonesIcon
} from 'lucide-react';

const Contact = () => {
  const offices = [
    {
      country: 'United States',
      city: 'New York',
      address: '123 Broadway, Suite 456, New York, NY 10001',
      phone: '+1 (555) 123-4567',
      email: 'usa@sapphiresolutions.net',
      timezone: 'EST'
    },
    {
      country: 'United Kingdom',
      city: 'London',
      address: '45 King Street, London, WC2E 8JY',
      phone: '+44 20 1234 5678',
      email: 'uk@sapphiresolutions.net',
      timezone: 'GMT'
    },
    {
      country: 'Canada',
      city: 'Toronto',
      address: '100 Queen Street West, Toronto, ON M5H 2N1',
      phone: '+1 (416) 123-4567',
      email: 'canada@sapphiresolutions.net',
      timezone: 'EST'
    },
    {
      country: 'Australia',
      city: 'Sydney',
      address: '200 George Street, Sydney, NSW 2000',
      phone: '+61 2 1234 5678',
      email: 'australia@sapphiresolutions.net',
      timezone: 'AEST'
    },
    {
      country: 'India',
      city: 'Mumbai',
      address: 'Bandra Kurla Complex, Mumbai, Maharashtra 400051',
      phone: '+91 22 1234 5678',
      email: 'india@sapphiresolutions.net',
      timezone: 'IST'
    },
    {
      country: 'United Arab Emirates',
      city: 'Dubai',
      address: 'Dubai International Financial Centre, Dubai',
      phone: '+971 4 123 4567',
      email: 'uae@sapphiresolutions.net',
      timezone: 'GST'
    }
  ];

  const contactMethods = [
    {
      icon: MessageSquare,
      title: 'Live Chat',
      description: 'Chat with our team in real-time',
      action: 'Start Chat',
      available: '24/7'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us an email and we\'ll respond within 24 hours',
      action: 'Send Email',
      available: 'Always Open'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Call our support team directly',
      action: 'Call Now',
      available: 'Mon-Fri 9AM-6PM'
    },
    {
      icon: HeadphonesIcon,
      title: 'Technical Support',
      description: 'Get help with technical issues',
      action: 'Get Support',
      available: '24/7'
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
              Let's Talk
            </h1>
            <p className="text-xl lg:text-2xl text-primary-foreground/90 leading-relaxed">
              Ready to transform your business with cutting-edge technology? 
              Get in touch with our experts today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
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
              How Can We <span className="gradient-text">Help?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the best way to reach us. Our team is standing by to assist you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="sapphire-card text-center hover-lift"
              >
                <method.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{method.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {method.description}
                </p>
                <div className="text-xs text-accent mb-4 font-medium">
                  {method.available}
                </div>
                <Button className="btn-sapphire text-primary-foreground w-full">
                  {method.action}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="sapphire-section bg-secondary/30">
        <div className="sapphire-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="sapphire-card"
            >
              <h3 className="text-3xl font-bold mb-6">Send Us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <Input placeholder="Your first name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <Input placeholder="Your last name" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <Input type="email" placeholder="your.email@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <Input placeholder="How can we help?" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <Textarea 
                    placeholder="Tell us about your project or question..."
                    rows={6}
                  />
                </div>
                <Button className="btn-sapphire text-primary-foreground w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-3xl font-bold mb-6">Get in Touch</h3>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  We're here to help you bring your ideas to life. Whether you need a 
                  web application, mobile app, or AI solution, our team is ready to 
                  discuss your project.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email Us</h4>
                    <p className="text-muted-foreground">hello@sapphiresolutions.net</p>
                    <p className="text-sm text-muted-foreground">We respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Call Us</h4>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    <p className="text-sm text-muted-foreground">Mon-Fri 9AM-6PM EST</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Headquarters</h4>
                    <p className="text-muted-foreground">123 Broadway, Suite 456</p>
                    <p className="text-muted-foreground">New York, NY 10001</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Business Hours</h4>
                    <p className="text-muted-foreground">Monday - Friday: 9AM - 6PM</p>
                    <p className="text-muted-foreground">Saturday: 10AM - 4PM</p>
                    <p className="text-sm text-muted-foreground">Emergency support: 24/7</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Offices */}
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
              Global <span className="gradient-text">Offices</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We have offices around the world to serve you better. Find the location nearest to you.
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
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                    <Globe className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{office.city}</h3>
                    <p className="text-muted-foreground text-sm">{office.country}</p>
                  </div>
                </div>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{office.address}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{office.phone}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{office.email}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Timezone: {office.timezone}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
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
              Find Us on the <span className="gradient-text">Map</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="sapphire-card"
          >
            <div className="w-full h-96 bg-muted rounded-xl flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Interactive Map</h3>
                <p className="text-muted-foreground">
                  Headquarters: New York, NY
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;