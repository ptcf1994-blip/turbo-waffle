/*
  DESIGN: Editorial Contemporâneo
  - Seção de depoimentos com fundo escuro (charcoal)
  - Cards com aspas estilizadas
  - Avatares com iniciais
  - Layout em grid
*/
import { AnimatedSection } from "@/components/AnimatedSection";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Mariana Costa",
    role: "CEO, Bloom Digital",
    text: "O Pedro transformou completamente nossa presença nas redes sociais. Em 3 meses, nosso engajamento aumentou 340%. O conteúdo é sempre criativo, estratégico e entregue no prazo.",
    rating: 5,
    initials: "MC",
  },
  {
    name: "Rafael Mendes",
    role: "Fundador, TechStart",
    text: "A apresentação que o Pedro criou para nosso pitch foi decisiva para fecharmos uma rodada de investimento. Profissionalismo e qualidade impressionantes.",
    rating: 5,
    initials: "RM",
  },
  {
    name: "Ana Beatriz Silva",
    role: "Diretora, Studio AB",
    text: "Trabalhar com o Pedro é ter a tranquilidade de saber que o conteúdo vai ser entregue com excelência. Os vídeos com IA que ele produz são incríveis e nossos clientes adoram.",
    rating: 5,
    initials: "AS",
  },
  {
    name: "Lucas Ferreira",
    role: "Empreendedor",
    text: "Eu não tinha tempo nem habilidade para criar conteúdo profissional. O Pedro resolveu isso com um pacote sob medida. Meu negócio nunca esteve tão bem posicionado online.",
    rating: 5,
    initials: "LF",
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="relative py-24 lg:py-32 bg-charcoal overflow-hidden">
      {/* Large section number */}
      <div className="absolute top-8 right-4 lg:right-16 opacity-[0.04] select-none pointer-events-none">
        <span className="font-display text-[16rem] lg:text-[22rem] font-black leading-none text-white">
          06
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
              Depoimentos
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              O que nossos clientes{" "}
              <span className="text-coral italic">dizem</span>
            </h2>
            <p className="font-body text-lg text-white/50 leading-relaxed">
              Resultados reais de empreendedores que confiaram no nosso trabalho.
            </p>
          </div>
        </AnimatedSection>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, i) => (
            <AnimatedSection key={i} delay={i * 150}>
              <div className="relative bg-white/[0.04] border border-white/[0.08] rounded-sm p-8 lg:p-10 hover:bg-white/[0.07] transition-all duration-500 h-full">
                {/* Quote icon */}
                <Quote className="w-8 h-8 text-coral/30 mb-6" />

                {/* Rating */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-coral fill-coral" />
                  ))}
                </div>

                {/* Text */}
                <p className="font-body text-white/70 leading-relaxed mb-8 text-sm lg:text-base">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-coral/20 flex items-center justify-center shrink-0">
                    <span className="font-display text-sm font-bold text-coral">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-white">
                      {testimonial.name}
                    </p>
                    <p className="font-body text-xs text-white/40">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Diagonal bottom */}
      <div className="absolute bottom-0 left-0 right-0 translate-y-[1px]">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 60L1440 60L1440 0L0 60Z" className="fill-cream" />
        </svg>
      </div>
    </section>
  );
}
