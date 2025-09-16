import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

export default function Testimonials() {
  // todo: remove mock functionality
  const testimonials = [
    {
      id: 1,
      name: 'Maria Rodriguez',
      location: 'New York, NY',
      rating: 5,
      comment: 'The care I received at SK Clinic was exceptional. Dr. Johnson took the time to listen to my concerns and provided a comprehensive treatment plan. The staff was friendly and professional throughout my visit.',
      treatment: 'Preventive Care',
      date: '2 months ago'
    },
    {
      id: 2,
      name: 'James Thompson',
      location: 'Brooklyn, NY',
      rating: 5,
      comment: 'I brought my daughter to Dr. Rodriguez for her check-up and was impressed by how gentle and patient she was. My daughter actually enjoyed her visit! The clinic is clean and well-organized.',
      treatment: 'Pediatric Care',
      date: '1 month ago'
    },
    {
      id: 3,
      name: 'Lisa Chen',
      location: 'Queens, NY',
      rating: 5,
      comment: 'Had an emergency situation and Dr. Chen was incredible. Quick, efficient, and reassuring during a stressful time. The emergency department is well-equipped and the response time was excellent.',
      treatment: 'Emergency Care',
      date: '3 weeks ago'
    },
    {
      id: 4,
      name: 'Robert Wilson',
      location: 'Manhattan, NY',
      rating: 5,
      comment: 'Comprehensive health screening revealed some issues I wasn\'t aware of. The preventive approach here potentially saved my life. Grateful for the thorough care and follow-up support.',
      treatment: 'Health Screening',
      date: '6 weeks ago'
    },
    {
      id: 5,
      name: 'Sarah Ahmed',
      location: 'Bronx, NY',
      rating: 5,
      comment: 'The pharmacy service is incredibly convenient. They explain everything clearly and have helped me manage my medications effectively. The consultation services are top-notch.',
      treatment: 'Pharmacy Services',
      date: '2 weeks ago'
    },
    {
      id: 6,
      name: 'David Martinez',
      location: 'Staten Island, NY',
      rating: 5,
      comment: 'From booking the appointment to the follow-up care, everything was seamless. The diagnostic services are comprehensive and results were available quickly. Highly recommend SK Clinic.',
      treatment: 'Diagnostic Services',
      date: '1 month ago'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonialsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / testimonialsPerPage);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const getCurrentTestimonials = () => {
    const start = currentIndex * testimonialsPerPage;
    return testimonials.slice(start, start + testimonialsPerPage);
  };

  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6" data-testid="testimonials-title">
            What Our Patients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="testimonials-description">
            Don't just take our word for it. Here's what our patients have to say about their experience 
            with SK Clinic and our dedicated healthcare team.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {getCurrentTestimonials().map((testimonial, index) => (
              <Card key={testimonial.id} className="hover-elevate transition-all duration-300" data-testid={`testimonial-card-${index}`}>
                <CardContent className="p-6">
                  {/* Quote Icon and Rating */}
                  <div className="flex items-center justify-between mb-4">
                    <Quote className="w-8 h-8 text-primary opacity-60" />
                    <div className="flex items-center space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  {/* Comment */}
                  <p className="text-foreground mb-6 leading-relaxed" data-testid={`testimonial-comment-${index}`}>
                    "{testimonial.comment}"
                  </p>

                  {/* Patient Info */}
                  <div className="border-t border-border pt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground" data-testid={`testimonial-name-${index}`}>
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-muted-foreground" data-testid={`testimonial-location-${index}`}>
                          {testimonial.location}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-primary" data-testid={`testimonial-treatment-${index}`}>
                          {testimonial.treatment}
                        </p>
                        <p className="text-xs text-muted-foreground" data-testid={`testimonial-date-${index}`}>
                          {testimonial.date}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center space-x-4">
            <Button 
              variant="outline" 
              size="icon"
              onClick={prevSlide}
              disabled={currentIndex === 0}
              data-testid="button-testimonials-prev"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            
            <div className="flex space-x-2">
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex ? 'bg-primary' : 'bg-border hover:bg-primary/50'
                  }`}
                  data-testid={`testimonials-dot-${index}`}
                />
              ))}
            </div>
            
            <Button 
              variant="outline" 
              size="icon"
              onClick={nextSlide}
              disabled={currentIndex === totalPages - 1}
              data-testid="button-testimonials-next"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Overall Stats */}
        <div className="mt-16">
          <Card className="bg-primary/5 border-primary/20 p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div data-testid="stat-reviews">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">4.9</div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </div>
              <div data-testid="stat-total-reviews">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">2,500+</div>
                <div className="text-sm text-muted-foreground">Patient Reviews</div>
              </div>
              <div data-testid="stat-satisfaction">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">98%</div>
                <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
              </div>
              <div data-testid="stat-recommendations">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">95%</div>
                <div className="text-sm text-muted-foreground">Would Recommend</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}