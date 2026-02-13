/*
  DESIGN: Editorial Contemporâneo
  - Banner de consentimento de cookies em conformidade com LGPD
  - Aparece na parte inferior da tela
  - Armazena consentimento no localStorage
*/
import { useState, useEffect } from "react";
import { Cookie, X } from "lucide-react";
import { Link } from "wouter";
import { Button } from "./ui/button";

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if user has already given consent
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      // Show banner after a short delay for better UX
      const timer = setTimeout(() => setShowBanner(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setShowBanner(false);
    
    // Initialize Google Analytics if not already initialized
    if (typeof (window as any).gtag === "function") {
      (window as any).gtag("consent", "update", {
        analytics_storage: "granted",
      });
    }
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setShowBanner(false);
    
    // Disable Google Analytics
    if (typeof (window as any).gtag === "function") {
      (window as any).gtag("consent", "update", {
        analytics_storage: "denied",
      });
    }
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-in slide-in-from-bottom duration-500">
      <div className="bg-charcoal text-cream shadow-2xl border-t-2 border-coral">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
            {/* Icon */}
            <div className="flex-shrink-0">
              <Cookie className="w-10 h-10 text-coral" />
            </div>

            {/* Content */}
            <div className="flex-1 space-y-2">
              <h3 className="font-display text-lg font-bold">
                Este site usa cookies
              </h3>
              <p className="font-body text-sm text-cream/80 leading-relaxed">
                Utilizamos cookies essenciais e analíticos para melhorar sua experiência de navegação.
                Ao continuar navegando, você concorda com nossa{" "}
                <Link href="/privacidade" className="text-coral hover:underline font-semibold">
                  Política de Privacidade
                </Link>
                .
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Button
                onClick={handleAccept}
                className="bg-coral hover:bg-coral/90 text-white font-semibold"
              >
                Aceitar Cookies
              </Button>
              <Button
                onClick={handleDecline}
                variant="outline"
                className="border-cream/30 text-cream hover:bg-cream/10"
              >
                Apenas Essenciais
              </Button>
            </div>

            {/* Close button (mobile) */}
            <button
              onClick={handleDecline}
              className="absolute top-4 right-4 md:hidden text-cream/60 hover:text-cream transition-colors"
              aria-label="Fechar banner"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
