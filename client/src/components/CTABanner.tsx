/*
  DESIGN: Editorial Contemporâneo
  - Banner CTA com fundo coral vibrante
  - Texto branco ousado
  - Botão escuro contrastante
*/
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { trackCTABanner } from "@/lib/analytics";

export function CTABanner() {
  return (
    <section className="relative py-20 lg:py-24 bg-coral overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10">
        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Pronto para transformar a comunicação do seu negócio?
            </h2>
            <p className="font-body text-lg text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
              Junte-se a mais de 150 empreendedores que já confiam no nosso trabalho.
              Comece hoje mesmo com um orçamento gratuito.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => {
                  trackCTABanner();
                  document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-charcoal hover:bg-charcoal-light text-white font-body font-semibold text-base px-8 py-6 rounded-sm shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                Solicitar Orçamento Gratuito
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  document.querySelector("#pacotes")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="border-white/40 text-white hover:bg-white/10 font-body font-medium text-base px-8 py-6 rounded-sm transition-all duration-300 bg-transparent"
              >
                Ver Pacotes
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
