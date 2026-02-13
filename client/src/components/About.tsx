/*
  DESIGN: Editorial Contemporâneo
  - Seção sobre o Pedro com layout assimétrico
  - Foto à esquerda com clip-path
  - Texto editorial à direita
*/
import { AnimatedSection } from "@/components/AnimatedSection";
import { Award, Clock, Users, Zap } from "lucide-react";

const IMG_PEDRO = "https://private-us-east-1.manuscdn.com/sessionFile/nVJCDL1uMMCkCng4s2RwtI/sandbox/hg7yUA4WU1XHhFn6H0msSl-img-5_1770992346000_na1fn_YWJvdXQtcGVkcm8.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvblZKQ0RMMXVNTUNrQ25nNHMyUnd0SS9zYW5kYm94L2hnN3lVQTRXVTFYSGhGbjZIMG1zU2wtaW1nLTVfMTc3MDk5MjM0NjAwMF9uYTFmbl9ZV0p2ZFhRdGNHVmtjbTguanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=vzsH~dHSVwihrIL4UzfRHqefUfRssIUXyOugOrHqY-Zgx-wJ8SJOjoxQdMDVNokhIkapckzqOQAH1x1Qczx7WAw9yVxfpXWOHeBwM3VuitqHn6OQtzXS~A54IBUFOWXFRG0PzwoS8E8Ek6jR5-Vwb5RUOY9ETYYSxr5PKbyvpQYJ2-ieaTAXZT5VvZNX17BaW1hFPV46vLdZI0tyhlUxyXfQ3fZh8I3yciYYskiJLjzE2X1sU96QvzPGIpLGQcJFigU1-oK~5Bgy5VcEyjrZOLF~wNgviQCvXArh~VtUr8sDgt1U1cmFrsHAl90mQO~09y~OL9ODsW-y5Zlc4DSTZw__";

const highlights = [
  { icon: Award, label: "5+ anos de experiência" },
  { icon: Users, label: "150+ clientes atendidos" },
  { icon: Clock, label: "Entregas sempre no prazo" },
  { icon: Zap, label: "Tecnologia de ponta" },
];

export function About() {
  return (
    <section className="relative py-24 lg:py-32 bg-cream overflow-hidden">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <AnimatedSection direction="left">
            <div className="relative">
              <div className="relative overflow-hidden rounded-sm shadow-2xl">
                <img
                  src={IMG_PEDRO}
                  alt="Pedro Tiago"
                  className="w-full h-[500px] lg:h-[600px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-coral/30 rounded-sm -z-10" />
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-coral/10 rounded-sm -z-10" />
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection direction="right">
            <div>
              <span className="font-body text-sm font-semibold text-coral uppercase tracking-[0.2em] mb-4 block">
                Sobre
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight mb-6">
                Prazer, sou{" "}
                <span className="text-coral italic">Pedro Tiago</span>
              </h2>
              <div className="space-y-4 mb-8">
                <p className="font-body text-charcoal/70 leading-relaxed">
                  Sou especialista em criação de conteúdo digital com mais de 5 anos de experiência
                  ajudando pequenas empresas e empreendedores a se destacarem no mercado.
                </p>
                <p className="font-body text-charcoal/70 leading-relaxed">
                  Acredito que todo negócio merece comunicação profissional. Por isso, criei um
                  serviço acessível e sob demanda, onde você pede e eu entrego — sem contratos
                  longos, sem burocracia.
                </p>
                <p className="font-body text-charcoal/70 leading-relaxed">
                  Utilizo as ferramentas mais modernas do mercado, incluindo inteligência artificial,
                  para entregar conteúdo de alta qualidade com agilidade e custo justo.
                </p>
              </div>

              {/* Highlights */}
              <div className="grid grid-cols-2 gap-4">
                {highlights.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-sm shadow-sm">
                    <item.icon className="w-5 h-5 text-coral shrink-0" />
                    <span className="font-body text-sm font-medium text-charcoal/80">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
