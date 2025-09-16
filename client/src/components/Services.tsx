import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Stethoscope, 
  Baby, 
  Activity, 
  Pill, 
  Phone,
  Clock,
  MapPin,
  Calendar
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Stethoscope,
      title: 'General Consultation',
      description: 'Comprehensive health assessments and preventive care for all ages.',
      features: ['Health screenings', 'Chronic disease management', 'Preventive care', 'Wellness counseling'],
      available: '24/7'
    },
    {
      icon: Baby,
      title: 'Pediatrics',
      description: 'Specialized care for infants, children, and adolescents.',
      features: ['Well-child visits', 'Vaccinations', 'Growth monitoring', 'Developmental assessments'],
      available: 'Mon-Fri 8AM-6PM'
    },
    {
      icon: Activity,
      title: 'Diagnostics',
      description: 'Advanced diagnostic services with state-of-the-art equipment.',
      features: ['Laboratory tests', 'X-rays', 'ECG', 'Ultrasound'],
      available: 'Mon-Sat 7AM-8PM'
    },
    {
      icon: Pill,
      title: 'Pharmacy',
      description: 'Full-service pharmacy with prescription and over-the-counter medications.',
      features: ['Prescription filling', 'Medication counseling', 'Health supplements', 'Medical supplies'],
      available: 'Daily 8AM-10PM'
    },
    {
      icon: Phone,
      title: 'Emergency Care',
      description: 'Immediate medical attention for urgent health conditions.',
      features: ['Trauma care', 'Cardiac emergencies', 'Urgent care', 'Stabilization'],
      available: '24/7/365'
    }
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-muted/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6" data-testid="services-title">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="services-description">
            We offer a comprehensive range of medical services designed to meet all your healthcare needs 
            under one roof. From routine check-ups to emergency care, our experienced team is here for you.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="group hover-elevate transition-all duration-300" data-testid={`service-card-${index}`}>
                <CardContent className="p-8">
                  {/* Icon and Title */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-xl text-foreground mb-2" data-testid={`service-title-${index}`}>
                        {service.title}
                      </h3>
                      <div className="flex items-center text-sm text-accent">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>{service.available}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6" data-testid={`service-description-${index}`}>
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-foreground" data-testid={`service-feature-${index}-${featureIndex}`}>
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button variant="outline" className="w-full" data-testid={`button-book-service-${index}`}>
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Appointment
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Emergency Contact */}
        <Card className="bg-destructive/5 border-destructive/20 p-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center">
              <Phone className="w-8 h-8 text-destructive" />
            </div>
          </div>
          <h3 className="font-heading font-semibold text-2xl text-foreground mb-2" data-testid="emergency-title">
            Medical Emergency?
          </h3>
          <p className="text-muted-foreground mb-6" data-testid="emergency-description">
            Our emergency department is available 24/7 for urgent medical situations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="destructive" size="lg" data-testid="button-emergency-call">
              <Phone className="w-5 h-5 mr-2" />
              Call Emergency: +1 (555) 911-HELP
            </Button>
            <Button variant="outline" size="lg" data-testid="button-find-location">
              <MapPin className="w-5 h-5 mr-2" />
              Find Our Location
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}