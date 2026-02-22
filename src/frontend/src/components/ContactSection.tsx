import { MessageCircle, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ContactSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Contact MEDIAFLUENT
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12">
            Have questions? Ready to buy or sell?
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {/* WhatsApp */}
            <Button
              variant="outline"
              size="lg"
              className="h-auto flex-col gap-3 p-6 hover:bg-primary hover:text-primary-foreground transition-colors"
              asChild
            >
              <a href="https://wa.me/6289545224" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-8 h-8" />
                <div>
                  <div className="font-semibold text-sm mb-1">WhatsApp</div>
                  <div className="text-base">6289545224</div>
                </div>
              </a>
            </Button>

            {/* Phone */}
            <Button
              variant="outline"
              size="lg"
              className="h-auto flex-col gap-3 p-6 hover:bg-primary hover:text-primary-foreground transition-colors"
              asChild
            >
              <a href="tel:6289545224">
                <Phone className="w-8 h-8" />
                <div>
                  <div className="font-semibold text-sm mb-1">Call</div>
                  <div className="text-base">6289545224</div>
                </div>
              </a>
            </Button>

            {/* Email */}
            <Button
              variant="outline"
              size="lg"
              className="h-auto flex-col gap-3 p-6 hover:bg-primary hover:text-primary-foreground transition-colors"
              asChild
            >
              <a href="mailto:bs5452631@gmail.com">
                <Mail className="w-8 h-8" />
                <div>
                  <div className="font-semibold text-sm mb-1">Email</div>
                  <div className="text-base break-all">bs5452631@gmail.com</div>
                </div>
              </a>
            </Button>
          </div>

          <p className="text-lg text-muted-foreground font-medium">
            We respond quickly on WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
