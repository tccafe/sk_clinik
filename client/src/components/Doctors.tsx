import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Award, Clock, MapPin } from 'lucide-react';
import drSarahImage from '@assets/generated_images/Female_doctor_professional_portrait_49e7ebd5.png';
import drMichaelImage from '@assets/generated_images/Male_doctor_professional_portrait_98eb8e68.png';
import drEmilyImage from '@assets/generated_images/Pediatrician_professional_portrait_83bc04cc.png';

export default function Doctors() {
  // todo: remove mock functionality
  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Internal Medicine',
      credentials: 'MD, FACP',
      experience: '12 years',
      image: drSarahImage,
      description: 'Specializes in comprehensive adult care with expertise in preventive medicine and chronic disease management.',
      qualifications: ['Harvard Medical School', 'Johns Hopkins Residency', 'Board Certified Internal Medicine'],
      availability: 'Mon, Wed, Fri',
      languages: ['English', 'Spanish'],
      rating: 4.9
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Emergency Medicine',
      credentials: 'MD, FACEP',
      experience: '15 years',
      image: drMichaelImage,
      description: 'Expert in emergency care and trauma medicine with extensive experience in critical care situations.',
      qualifications: ['Stanford Medical School', 'UCSF Emergency Medicine Residency', 'Advanced Trauma Life Support'],
      availability: '24/7 Emergency',
      languages: ['English', 'Mandarin'],
      rating: 4.8
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      specialty: 'Pediatrics',
      credentials: 'MD, FAAP',
      experience: '10 years',
      image: drEmilyImage,
      description: 'Dedicated to providing comprehensive healthcare for children from infancy through adolescence.',
      qualifications: ['UCLA Medical School', 'Children\'s Hospital Pediatric Residency', 'Adolescent Medicine Fellowship'],
      availability: 'Tue, Thu, Sat',
      languages: ['English', 'Spanish', 'Portuguese'],
      rating: 4.9
    }
  ];

  return (
    <section id="doctors" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6" data-testid="doctors-title">
            Meet Our Doctors
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="doctors-description">
            Our team of experienced physicians is committed to providing exceptional care with expertise, 
            compassion, and dedication to your health and wellbeing.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <Card key={doctor.id} className="group hover-elevate transition-all duration-300 overflow-hidden" data-testid={`doctor-card-${index}`}>
              <CardContent className="p-0">
                {/* Doctor Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={`Dr. ${doctor.name}`}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    data-testid={`doctor-image-${index}`}
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-foreground">
                      <Award className="w-3 h-3 mr-1" />
                      {doctor.rating} ★
                    </Badge>
                  </div>
                </div>

                {/* Doctor Info */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="font-heading font-semibold text-xl text-foreground mb-1" data-testid={`doctor-name-${index}`}>
                      {doctor.name}
                    </h3>
                    <p className="text-primary font-medium mb-1" data-testid={`doctor-specialty-${index}`}>
                      {doctor.specialty}
                    </p>
                    <p className="text-sm text-muted-foreground" data-testid={`doctor-credentials-${index}`}>
                      {doctor.credentials} • {doctor.experience} experience
                    </p>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed" data-testid={`doctor-description-${index}`}>
                    {doctor.description}
                  </p>

                  {/* Qualifications */}
                  <div className="mb-4">
                    <h4 className="font-medium text-foreground text-sm mb-2">Education & Training:</h4>
                    <ul className="space-y-1">
                      {doctor.qualifications.map((qual, qualIndex) => (
                        <li key={qualIndex} className="text-xs text-muted-foreground flex items-start" data-testid={`doctor-qualification-${index}-${qualIndex}`}>
                          <div className="w-1 h-1 bg-primary rounded-full mr-2 mt-2 flex-shrink-0"></div>
                          {qual}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Availability & Languages */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <div className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      <span data-testid={`doctor-availability-${index}`}>{doctor.availability}</span>
                    </div>
                    <div data-testid={`doctor-languages-${index}`}>
                      {doctor.languages.join(', ')}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col space-y-2">
                    <Button className="w-full" data-testid={`button-book-doctor-${index}`}>
                      <Calendar className="w-4 h-4 mr-2" />
                      Book Appointment
                    </Button>
                    <Button variant="outline" size="sm" className="w-full" data-testid={`button-view-profile-${index}`}>
                      View Full Profile
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Card className="max-w-2xl mx-auto p-8 bg-primary/5 border-primary/20">
            <h3 className="font-heading font-semibold text-2xl text-foreground mb-4" data-testid="doctors-cta-title">
              Can't Find the Right Specialist?
            </h3>
            <p className="text-muted-foreground mb-6" data-testid="doctors-cta-description">
              We have a network of trusted specialists and can help connect you with the right healthcare provider for your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button data-testid="button-find-specialist">
                <MapPin className="w-4 h-4 mr-2" />
                Find a Specialist
              </Button>
              <Button variant="outline" data-testid="button-consultation-request">
                Request Consultation
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}