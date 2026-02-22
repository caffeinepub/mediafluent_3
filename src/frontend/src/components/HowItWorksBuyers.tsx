export default function HowItWorksBuyers() {
  const steps = [
    'Browse Available Channels',
    'Review Revenue & Analytics Proof',
    'Connect With Us on WhatsApp',
    'Confirm Deal & Make Secure Payment',
    'Complete Channel Ownership Transfer'
  ];

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-4">
            HOW IT WORKS – FOR BUYERS
          </h2>
          <div className="mt-12 space-y-6">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className="flex items-start gap-6 p-6 bg-card rounded-lg shadow-sm border border-border hover:border-primary/50 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                </div>
                <div className="flex-1 pt-2">
                  <p className="text-lg md:text-xl font-medium text-card-foreground">
                    {step}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
