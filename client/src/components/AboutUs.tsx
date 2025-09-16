import { Card } from '@/components/ui/card';
import { Heart, Shield, Users, Award } from 'lucide-react';

export default function AboutUs() {
  const values = [
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'We treat every patient with empathy, respect, and genuine concern for their wellbeing.'
    },
    {
      icon: Shield,
      title: 'Medical Excellence',
      description: 'Our team maintains the highest standards of medical practice and continuous education.'
    },
    {
      icon: Users,
      title: 'Patient-Centered',
      description: 'Your health goals and comfort are at the center of everything we do.'
    },
    {
      icon: Award,
      title: 'Trusted Expertise',
      description: 'Years of experience and proven results make us a trusted healthcare partner.'
    }
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6" data-testid="about-title">
              About SK Clinic
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="about-description">
              For over 15 years, SK Clinic has been a cornerstone of healthcare excellence in our community. 
              We combine cutting-edge medical technology with personalized, compassionate care to ensure 
              every patient receives the attention and treatment they deserve.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our mission is simple: to provide accessible, high-quality healthcare that puts patients first. 
              From routine check-ups to specialized treatments, we're committed to supporting your health 
              journey with expertise, innovation, and heart.
            </p>
            
            {/* Mission Statement */}
            <Card className="p-6 bg-primary/5 border-primary/20">
              <h3 className="font-heading font-semibold text-xl mb-3 text-primary" data-testid="mission-title">
                Our Mission
              </h3>
              <p className="text-foreground leading-relaxed" data-testid="mission-statement">
                "To deliver exceptional healthcare services that improve lives, strengthen communities, 
                and advance the future of medicine through innovation, compassion, and unwavering commitment 
                to patient care."
              </p>
            </Card>
          </div>

          {/* Values Grid */}
          <div>
            <h3 className="text-2xl md:text-3xl font-heading font-semibold text-foreground mb-8" data-testid="values-title">
              Our Core Values
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <Card key={index} className="p-6 hover-elevate transition-all duration-300" data-testid={`value-card-${index}`}>
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-lg text-foreground mb-2" data-testid={`value-title-${index}`}>
                          {value.title}
                        </h4>
                        <p className="text-muted-foreground" data-testid={`value-description-${index}`}>
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}