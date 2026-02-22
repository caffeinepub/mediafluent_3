import { Button } from '@/components/ui/button';
import { Check, Phone, MessageCircle } from 'lucide-react';

export default function HeroSection() {
  const valueProps = [
    'Verified Revenue Proof',
    'Safe Ownership Transfer',
    'Direct WhatsApp Support',
    'Transparent Commission'
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/generated/hero-background.dim_1920x800.png)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-accent/85" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <img 
            src="/assets/generated/mediafluent-logo.dim_400x100.png" 
            alt="MEDIAFLUENT" 
            className="h-16 md:h-20 w-auto drop-shadow-2xl"
          />
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Buy & Sell YouTube Channels<br />
          <span className="text-accent-foreground">Safely & Transparently</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
          Looking to buy a monetized YouTube channel or sell your existing channel for profit?
        </p>

        <p className="text-base md:text-lg text-white/80 mb-12 max-w-2xl mx-auto">
          We provide verified listings, real revenue proof, and a secure deal process.
        </p>

        {/* Value Propositions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12">
          {valueProps.map((prop, index) => (
            <div key={index} className="flex items-center justify-center md:justify-start gap-3 text-white">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                <Check className="w-4 h-4 text-accent-foreground" />
              </div>
              <span className="text-base md:text-lg font-medium">{prop}</span>
            </div>
          ))}
        </div>

        {/* Tagline */}
        <p className="text-2xl md:text-3xl font-semibold text-white mb-10">
          Start Your Deal Today!
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg px-8 py-6 shadow-xl"
          >
            Buy Channel
          </Button>
          <Button 
            size="lg" 
            variant="secondary"
            className="font-semibold text-lg px-8 py-6 shadow-xl"
          >
            Sell Channel
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="bg-white/10 hover:bg-white/20 text-white border-white/30 font-semibold text-lg px-8 py-6 shadow-xl backdrop-blur-sm"
            asChild
          >
            <a href="https://wa.me/6289545224" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat on WhatsApp
            </a>
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="bg-white/10 hover:bg-white/20 text-white border-white/30 font-semibold text-lg px-8 py-6 shadow-xl backdrop-blur-sm"
            asChild
          >
            <a href="tel:6289545224">
              <Phone className="w-5 h-5 mr-2" />
              Call Now
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
