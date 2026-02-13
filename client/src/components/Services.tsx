/*
  DESIGN: Editorial Contemporâneo
  - Seção de serviços com fundo creme
  - Cards com imagens geradas e clip-path
  - Número de seção grande como marcador
  - Animação de entrada ao scroll
*/
import { AnimatedSection } from "@/components/AnimatedSection";
import { Globe, BarChart3, Presentation, Video, Share2 } from "lucide-react";

const IMG_SOCIAL = "https://private-us-east-1.manuscdn.com/sessionFile/nVJCDL1uMMCkCng4s2RwtI/sandbox/hg7yUA4WU1XHhFn6H0msSl-img-2_1770992353000_na1fn_c2VydmljZXMtc29jaWFs.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvblZKQ0RMMXVNTUNrQ25nNHMyUnd0SS9zYW5kYm94L2hnN3lVQTRXVTFYSGhGbjZIMG1zU2wtaW1nLTJfMTc3MDk5MjM1MzAwMF9uYTFmbl9jMlZ5ZG1salpYTXRjMjlqYVdGcy5qcGc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=mosAGVGVHGq1o09OPQyvBumIMQ~CSo78ty8H8XzZbJkSY-nfjhbwd6qvDT6tbwJX8nYgGMiF5ueCpxlpqJxOCGyX4JJ~MJHwFy2yLjxMLzuapr56FrUXB-6ZhT0h~khpLksYABRO520wD89itTB3ic3KbmPslrDccnUZ2MPtGjqIGntNwrJjHpQa66M4B8NqDci9PW5CX2RwAAJuxa7D9a2P7W9gSKFXJcC64UiyE0tDLRiPYfDfAqfjhuNjdM6UqNnNjnvGpEmmymUXhwmO70j1xRNefu1lfRx59-hRxlodPCE37xnQAzFeRnHP9nz56gAofbsu985EOeJV3NEc5w__";

const IMG_VIDEO = "https://private-us-east-1.manuscdn.com/sessionFile/nVJCDL1uMMCkCng4s2RwtI/sandbox/hg7yUA4WU1XHhFn6H0msSl-img-3_1770992342000_na1fn_c2VydmljZXMtdmlkZW8.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvblZKQ0RMMXVNTUNrQ25nNHMyUnd0SS9zYW5kYm94L2hnN3lVQTRXVTFYSGhGbjZIMG1zU2wtaW1nLTNfMTc3MDk5MjM0MjAwMF9uYTFmbl9jMlZ5ZG1salpYTXRkbWxrWlc4LmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=BfamqH8lht8ZUQ6sivFmeJnqGyU2S7b9OP32D-0ZuyYwCAsvUqn5aWMTd9Y7MRhESHdAdLmlUXw9IzB3S~9QAP6VdyWUWibVyv-uTadhyIBs~SOWs66b50sQBC1fco~OxnQ8lgYP8xt0qavlYofxIeDDVWR5QARmrbgue6iFxJPt-9bJkcS2nJ~mm-9aW1tcWjLwzOvMfTDA9XRi4lfR2lyYoKMn3PgPv1OZAXAgnltUpxmrl4xGxjODLqt8c-NdwL1VoNwNEQiyGa2GNJepWCvQlFeTj4U2qXthyUI6iBSudwCmy-5l-oCBNo5zngeW4AEITlCr6DCfV5n1m8OclQ__";

const IMG_PRESENTATIONS = "https://private-us-east-1.manuscdn.com/sessionFile/nVJCDL1uMMCkCng4s2RwtI/sandbox/hg7yUA4WU1XHhFn6H0msSl-img-4_1770992338000_na1fn_c2VydmljZXMtcHJlc2VudGF0aW9ucw.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvblZKQ0RMMXVNTUNrQ25nNHMyUnd0SS9zYW5kYm94L2hnN3lVQTRXVTFYSGhGbjZIMG1zU2wtaW1nLTRfMTc3MDk5MjMzODAwMF9uYTFmbl9jMlZ5ZG1salpYTXRjSEpsYzJWdWRHRjBhVzl1Y3cuanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=IJTf~JfJ2GPB--ka2wthYegeATf28Sx15qas-LR~c4CWgwmGV2h5I8iRVk4uTNHthThzfAMhPe26tPiO9lsJ2Vwvvg0MT7upXARd1VywIkbIldG4Oev1h9WBGH32TExfqWPaeNblDPcSCSx4M3eYUyaoN6y~76fYKiUh1Pq2rr6-qjXGRlzhxs-R7P5F53AJeMIccOM7C7BM5SGTb-2Xtivm0iclm1pKQax02tMBktUdpdeN2~JFbRn--pqABo5Ev5rdyjvJI8-ZZvBr4UY4pCVCYhlrAFtWLWpzpQCoLGMXcEaNLVeJHWykdFdOqMGBdWUjBufkNfOu-~YYCmSaJA__";

const services = [
  {
    icon: Share2,
    title: "Posts para Redes Sociais",
    description:
      "Conteúdo visual e textual estratégico para Instagram, LinkedIn, Facebook e TikTok. Calendário editorial, copywriting persuasivo e design que engaja.",
    image: IMG_SOCIAL,
    features: ["Calendário editorial", "Design personalizado", "Copywriting estratégico"],
  },
  {
    icon: Presentation,
    title: "Apresentações Profissionais",
    description:
      "Slides impactantes para pitch decks, reuniões de negócios e treinamentos. Design premium com infográficos e storytelling visual.",
    image: IMG_PRESENTATIONS,
    features: ["Pitch decks", "Infográficos", "Storytelling visual"],
  },
  {
    icon: Video,
    title: "Vídeos com IA",
    description:
      "Produção de vídeos profissionais utilizando inteligência artificial. Reels, shorts, vídeos institucionais e conteúdo para ads.",
    image: IMG_VIDEO,
    features: ["Reels e Shorts", "Vídeos institucionais", "Conteúdo para ads"],
  },
  {
    icon: BarChart3,
    title: "Relatórios e Pesquisas",
    description:
      "Análises de mercado, relatórios de desempenho e pesquisas competitivas com dados visuais claros e insights acionáveis.",
    image: null,
    features: ["Análise de mercado", "Relatórios visuais", "Insights acionáveis"],
  },
  {
    icon: Globe,
    title: "Criação de Sites",
    description:
      "Sites modernos, responsivos e otimizados para conversão. Landing pages, portfólios e sites institucionais com design sob medida.",
    image: null,
    features: ["Landing pages", "Sites responsivos", "SEO otimizado"],
  },
];

export function Services() {
  return (
    <section id="servicos" className="relative py-24 lg:py-32 bg-cream overflow-hidden">
      {/* Large section number */}
      <div className="absolute -top-8 -left-4 opacity-[0.03] select-none pointer-events-none">
        <span className="font-display text-[16rem] lg:text-[22rem] font-black leading-none text-charcoal">
          02
        </span>
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <AnimatedSection>
          <div className="max-w-2xl mb-16 lg:mb-20">
            <span className="font-body text-sm font-semibold text-coral uppercase tracking-[0.2em] mb-4 block">
              Nossos Serviços
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight mb-6">
              Tudo que seu negócio precisa para{" "}
              <span className="text-coral italic">se destacar</span>
            </h2>
            <p className="font-body text-lg text-charcoal/60 leading-relaxed">
              Da estratégia à execução, criamos conteúdo que conecta sua marca ao público certo
              e gera resultados mensuráveis.
            </p>
          </div>
        </AnimatedSection>

        {/* Featured Services (with images) - top 3 */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 mb-8">
          {services.slice(0, 3).map((service, i) => (
            <AnimatedSection key={i} delay={i * 150}>
              <div className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 h-full">
                {/* Image */}
                {service.image && (
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="w-10 h-10 rounded-sm bg-coral/90 backdrop-blur-sm flex items-center justify-center">
                        <service.icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="p-6 lg:p-8">
                  <h3 className="font-display text-xl font-bold text-charcoal mb-3 group-hover:text-coral transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="font-body text-charcoal/60 leading-relaxed mb-5 text-sm">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, j) => (
                      <span
                        key={j}
                        className="font-body text-xs font-medium text-coral bg-coral/8 px-3 py-1.5 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom services (without images) */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.slice(3).map((service, i) => (
            <AnimatedSection key={i} delay={(i + 3) * 150}>
              <div className="group bg-white rounded-sm p-6 lg:p-8 shadow-sm hover:shadow-xl transition-all duration-500 h-full flex gap-5">
                <div className="shrink-0">
                  <div className="w-12 h-12 rounded-sm bg-charcoal flex items-center justify-center group-hover:bg-coral transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-charcoal mb-3 group-hover:text-coral transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="font-body text-charcoal/60 leading-relaxed mb-4 text-sm">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, j) => (
                      <span
                        key={j}
                        className="font-body text-xs font-medium text-coral bg-coral/8 px-3 py-1.5 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
