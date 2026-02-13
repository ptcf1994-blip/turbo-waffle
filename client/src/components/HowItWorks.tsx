/*
  DESIGN: Editorial Contemporâneo
  - Seção "Como Funciona" com fundo escuro (charcoal)
  - Passos numerados com números grandes estilizados
  - Layout horizontal em desktop, vertical em mobile
  - Linhas conectoras entre passos
*/
import { AnimatedSection } from "@/components/AnimatedSection";
import { MessageSquare, Palette, Rocket, ThumbsUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Briefing",
    description:
      "Você nos conta o que precisa. Entendemos seu negócio, público-alvo e objetivos para criar um briefing detalhado.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Criação",
    description:
      "Nossa equipe desenvolve o conteúdo com qualidade profissional, seguindo as melhores práticas do mercado.",
  },
  {
    number: "03",
    icon: ThumbsUp,
    title: "Revisão",
    description:
      "Você revisa e solicita ajustes. Garantimos que o resultado final esteja exatamente como você imaginou.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Entrega",
    description:
      "Conteúdo finalizado e pronto para uso. Entregamos nos formatos ideais para cada plataforma.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="relative py-24 lg:py-32 bg-charcoal overflow-hidden">
      {/* Large section number */}
      <div className="absolute top-8 right-4 lg:right-16 opacity-[0.04] select-none pointer-events-none">
        <span className="font-display text-[16rem] lg:text-[22rem] font-black leading-none text-white">
          04
        </span>
      </div>

      {/* Diagonal top */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[1px]">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 0L1440 0L1440 60L0 0Z" className="fill-cream" />
        </svg>
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
            <span className="font-body text-sm font-semibold text-coral uppercase tracking-[0.2em] mb-4 block">
              Como Funciona
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Simples, rápido e{" "}
              <span className="text-coral italic">sem complicação</span>
            </h2>
            <p className="font-body text-lg text-white/50 leading-relaxed">
              Do briefing à entrega em poucos dias. Nosso processo é transparente e focado em resultados.
            </p>
          </div>
        </AnimatedSection>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map((step, i) => (
            <AnimatedSection key={i} delay={i * 200}>
              <div className="relative group">
                {/* Connector line (desktop only) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[calc(50%+2rem)] w-[calc(100%-2rem)] h-px bg-gradient-to-r from-coral/40 to-coral/10 z-0" />
                )}

                <div className="relative z-10 text-center">
                  {/* Number */}
                  <div className="relative inline-block mb-6">
                    <span className="font-display text-6xl font-black text-white/[0.06] absolute -top-4 -left-4 select-none">
                      {step.number}
                    </span>
                    <div className="w-16 h-16 rounded-sm bg-coral/10 border border-coral/20 flex items-center justify-center group-hover:bg-coral/20 group-hover:border-coral/40 transition-all duration-300">
                      <step.icon className="w-7 h-7 text-coral" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm text-white/50 leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Diagonal bottom cut */}
      <div className="absolute bottom-0 left-0 right-0 translate-y-[1px]">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 60L1440 60L1440 0L0 60Z" className="fill-cream" />
        </svg>
      </div>
    </section>
  );
}
