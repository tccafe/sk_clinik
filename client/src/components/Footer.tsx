import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Heart
} from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Our Services', href: '#services' },
    { name: 'Meet Our Doctors', href: '#doctors' },
    { name: 'Patient Portal', href: '#portal' },
    { name: 'Insurance & Billing', href: '#billing' },
    { name: 'Careers', href: '#careers' }
  ];

  const services = [
    { name: 'General Consultation', href: '#services' },
    { name: 'Pediatrics', href: '#services' },
    { name: 'Emergency Care', href: '#services' },
    { name: 'Diagnostics', href: '#services' },
    { name: 'Pharmacy', href: '#services' },
    { name: 'Preventive Care', href: '#services' }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:text-blue-600' },
    { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-blue-400' },
    { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:text-pink-600' },
    { name: 'LinkedIn', icon: Linkedin, href: '#', color: 'hover:text-blue-700' }
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-heading font-bold text-primary mb-4" data-testid="footer-clinic-name">
              SK Clinic
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="footer-clinic-description">
              Your trusted healthcare partner for over 15 years. Providing comprehensive, 
              compassionate medical care to our community.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3" data-testid="footer-address">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground">123 Medical Center Drive, New York, NY 10001</span>
              </div>
              <div className="flex items-center space-x-3" data-testid="footer-phone">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3" data-testid="footer-email">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground">info@skclinic.com</span>
              </div>
              <div className="flex items-center space-x-3" data-testid="footer-hours">
                <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground">24/7 Emergency Care Available</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4" data-testid="footer-quick-links-title">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`footer-quick-link-${index}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4" data-testid="footer-services-title">
              Our Services
            </h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`footer-service-link-${index}`}
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4" data-testid="footer-newsletter-title">
              Stay Connected
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe to our newsletter for health tips and clinic updates.
            </p>
            
            {/* Newsletter Signup */}
            <div className="space-y-3 mb-6">
              <Input
                type="email"
                placeholder="Enter your email"
                className="text-sm"
                data-testid="input-newsletter-email"
              />
              <Button className="w-full" size="sm" data-testid="button-newsletter-subscribe">
                Subscribe
              </Button>
            </div>

            {/* Social Links */}
            <div>
              <h5 className="font-medium text-foreground mb-3" data-testid="footer-social-title">
                Follow Us
              </h5>
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      className={`w-8 h-8 bg-muted rounded-lg flex items-center justify-center text-muted-foreground transition-colors ${social.color}`}
                      data-testid={`footer-social-${social.name.toLowerCase()}`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span data-testid="footer-copyright">© 2024 SK Clinic. All rights reserved.</span>
            </div>
            
            <div className="flex items-center space-x-6">
              <a href="#privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="footer-privacy-link">
                Privacy Policy
              </a>
              <a href="#terms" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="footer-terms-link">
                Terms of Service
              </a>
              <a href="#hipaa" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="footer-hipaa-link">
                HIPAA Compliance
              </a>
            </div>

            <div className="flex items-center space-x-1 text-sm text-muted-foreground" data-testid="footer-made-with-love">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>for better health</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}