import { Button } from '@/components/ui/button';
import heroImage from '@assets/generated_images/Modern_clinic_interior_hero_c4e6153b.png';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern SK Clinic interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-6" data-testid="hero-title">
            SK Clinic
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl mb-4 font-medium" data-testid="hero-tagline">
            Your Health, Our Priority
          </p>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90" data-testid="hero-description">
            Experience compassionate, comprehensive healthcare with our team of dedicated medical professionals. 
            We're here to support your health journey every step of the way.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg"
              data-testid="button-book-appointment-hero"
            >
              Book Appointment
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white/20 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 px-8 py-4 text-lg"
              data-testid="button-emergency-contact"
            >
              Emergency Contact
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div className="text-center" data-testid="stat-experience">
              <div className="text-3xl md:text-4xl font-bold text-primary">15+</div>
              <div className="text-sm md:text-base opacity-90">Years Experience</div>
            </div>
            <div className="text-center" data-testid="stat-doctors">
              <div className="text-3xl md:text-4xl font-bold text-primary">25+</div>
              <div className="text-sm md:text-base opacity-90">Expert Doctors</div>
            </div>
            <div className="text-center" data-testid="stat-patients">
              <div className="text-3xl md:text-4xl font-bold text-primary">10K+</div>
              <div className="text-sm md:text-base opacity-90">Happy Patients</div>
            </div>
            <div className="text-center" data-testid="stat-services">
              <div className="text-3xl md:text-4xl font-bold text-primary">24/7</div>
              <div className="text-sm md:text-base opacity-90">Emergency Care</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}