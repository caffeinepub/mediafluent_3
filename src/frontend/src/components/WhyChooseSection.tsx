import { Check } from 'lucide-react';

export default function WhyChooseSection() {
  const benefits = [
    '100% Verified Channel Details',
    'Revenue & Analytics Screenshot Verification',
    'Secure Channel Transfer Guidance',
    'Transparent Commission Structure',
    'Fast WhatsApp Support',
    'Professional Deal Handling'
  ];

  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-16">
            Why Choose MEDIAFLUENT?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="flex items-start gap-4 p-6 bg-card rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center mt-1">
                  <Check className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-lg font-medium text-card-foreground leading-relaxed">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
