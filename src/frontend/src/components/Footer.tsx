import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'mediafluent-app';

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Copyright */}
          <div>
            <p className="text-lg font-semibold mb-2">
              MEDIAFLUENT © {currentYear}
            </p>
            <p className="text-sm opacity-90">
              All Rights Reserved.
            </p>
          </div>

          {/* Disclaimer */}
          <p className="text-sm opacity-80 max-w-2xl mx-auto leading-relaxed">
            We operate as a YouTube channel marketplace and facilitate safe communication 
            between buyers and sellers.
          </p>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a 
              href="#" 
              className="hover:underline opacity-90 hover:opacity-100 transition-opacity"
            >
              Terms & Conditions
            </a>
            <span className="opacity-50">|</span>
            <a 
              href="#" 
              className="hover:underline opacity-90 hover:opacity-100 transition-opacity"
            >
              Privacy Policy
            </a>
          </div>

          {/* Attribution */}
          <div className="pt-6 border-t border-primary-foreground/20">
            <p className="text-sm opacity-75 flex items-center justify-center gap-2">
              Built with <Heart className="w-4 h-4 fill-current text-accent" /> using{' '}
              <a 
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
