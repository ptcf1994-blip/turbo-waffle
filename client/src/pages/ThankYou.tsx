/*
  DESIGN: Editorial Contemporâneo
  - Página de agradecimento pós-pagamento
  - Fundo charcoal com elementos decorativos
  - Animações de entrada suaves
  - Confirmação visual do pedido
  - Próximos passos claros
*/
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Clock, MessageSquare, Sparkles, Mail, Phone, Home } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import { useLocation } from "wouter";

export default function ThankYou() {
  const [, navigate] = useLocation();
  const [showContent, setShowContent] = useState(false);
  const [showSteps, setShowSteps] = useState(false);

  // Parse query params
  const params = useMemo(() => {
    const search = window.location.search;
    const urlParams = new URLSearchParams(search);
    return {
      pacote: urlParams.get("pacote") || "Seu pacote",
      metodo: urlParams.get("metodo") || "pagamento",
    };
  }, []);

  const metodoLabel = params.metodo === "pix" ? "Pix" : "Cartão de Crédito";

  useEffect(() => {
    const t1 = setTimeout(() => setShowContent(true), 400);
    const t2 = setTimeout(() => setShowSteps(true), 900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const steps = [
    {
      icon: Mail,
      title: "Confirmação por E-mail",
      description: "Você receberá um e-mail de confirmação com todos os detalhes do seu pedido em instantes.",
      time: "Imediato",
    },
    {
      icon: MessageSquare,
      title: "Contato da Equipe",
      description: "Entraremos em contato via WhatsApp ou e-mail para alinhar o briefing do seu projeto.",
      time: "Até 24h",
    },
    {
      icon: Sparkles,
      title: "Início da Produção",
      description: "Após o briefing aprovado, iniciamos a criação do seu conteúdo com dedicação total.",
      time: "Em até 48h",
    },
  ];

  return (
    <div className="min-h-screen bg-charcoal relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-charcoal via-charcoal to-charcoal-light/30" />
        {/* Diagonal accent */}
        <div
          className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03]"
          style={{
            background: "linear-gradient(135deg, transparent 0%, #FF6B35 100%)",
          }}
        />
        {/* Large decorative number */}
        <div className="absolute -top-20 -right-10 opacity-[0.02] select-none">
          <span className="font-display text-[30rem] font-black leading-none text-white">
            ✓
          </span>
        </div>
      </div>

      <div className="relative z-10 container max-w-3xl mx-auto px-4 py-16 lg:py-24">
        {/* Success animation */}
        <div className="flex flex-col items-center text-center">
          {/* Animated checkmark */}
          <div
            className={`transition-all duration-700 ease-out ${
              showContent
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-50 translate-y-8"
            }`}
          >
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-coral/10 flex items-center justify-center mb-8">
                <div className="w-16 h-16 rounded-full bg-coral/20 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-coral" />
                </div>
              </div>
              {/* Pulse ring */}
              <div className="absolute inset-0 w-24 h-24 rounded-full bg-coral/10 animate-ping" style={{ animationDuration: "2s" }} />
            </div>
          </div>

          {/* Heading */}
          <div
            className={`transition-all duration-700 delay-200 ease-out ${
              showContent
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
              Obrigado pela{" "}
              <span className="text-coral italic">confiança!</span>
            </h1>
            <p className="font-body text-lg text-white/60 leading-relaxed max-w-xl mx-auto mb-2">
              Seu pedido foi recebido com sucesso. Estamos animados para começar a trabalhar no seu projeto.
            </p>
          </div>

          {/* Order summary card */}
          <div
            className={`w-full mt-8 transition-all duration-700 delay-400 ease-out ${
              showContent
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-sm p-6 lg:p-8">
              <h3 className="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-coral rounded-full" />
                Resumo do Pedido
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-sm p-4">
                  <span className="font-body text-xs text-white/40 uppercase tracking-wider block mb-1">
                    Pacote
                  </span>
                  <span className="font-display text-lg font-bold text-coral">
                    {params.pacote}
                  </span>
                </div>
                <div className="bg-white/5 rounded-sm p-4">
                  <span className="font-body text-xs text-white/40 uppercase tracking-wider block mb-1">
                    Método de Pagamento
                  </span>
                  <span className="font-display text-lg font-bold text-white">
                    {metodoLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Next steps */}
          <div
            className={`w-full mt-10 transition-all duration-700 ease-out ${
              showSteps
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <h3 className="font-display text-xl font-bold text-white mb-6 text-left flex items-center gap-2">
              <span className="w-1.5 h-6 bg-coral rounded-full" />
              Próximos Passos
            </h3>

            <div className="space-y-4">
              {steps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div
                    key={i}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-sm p-5 flex items-start gap-4 hover:bg-white/[0.07] transition-colors duration-300"
                    style={{
                      transitionDelay: `${i * 150}ms`,
                    }}
                  >
                    <div className="w-10 h-10 rounded-sm bg-coral/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-coral" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-display text-sm font-bold text-white">
                          {step.title}
                        </h4>
                        <span className="font-body text-[10px] text-coral bg-coral/10 px-2 py-0.5 rounded-sm flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5" />
                          {step.time}
                        </span>
                      </div>
                      <p className="font-body text-sm text-white/50 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact info */}
          <div
            className={`w-full mt-8 transition-all duration-700 delay-500 ease-out ${
              showSteps
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="bg-coral/5 border border-coral/10 rounded-sm p-5 text-left">
              <p className="font-body text-sm text-white/60 mb-3">
                Tem alguma dúvida? Fale conosco:
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:ptcf1994@gmail.com"
                  className="flex items-center gap-2 font-body text-sm text-coral hover:text-coral-light transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  ptcf1994@gmail.com
                </a>
                <a
                  href="https://wa.me/5562996869970"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-body text-sm text-coral hover:text-coral-light transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  (62) 99686-9970
                </a>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div
            className={`mt-10 transition-all duration-700 delay-700 ease-out ${
              showSteps
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <Button
              onClick={() => navigate("/")}
              className="bg-coral hover:bg-coral-light text-white font-body font-semibold px-8 py-6 rounded-sm shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <Home className="mr-2 w-4 h-4" />
              Voltar ao Site
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Footer note */}
          <p className="font-body text-xs text-white/20 mt-12">
            Pedro Tiago — Criação de Conteúdo Sob Demanda
          </p>
        </div>
      </div>
    </div>
  );
}
