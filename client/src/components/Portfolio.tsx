/*
  DESIGN: Editorial Contemporâneo
  - Seção de portfólio com fundo creme
  - Grid de projetos com hover overlay
  - Tags de categoria
  - Imagens geradas por IA de alta qualidade
*/
import { AnimatedSection } from "@/components/AnimatedSection";
import { useState } from "react";
import { ExternalLink, Eye } from "lucide-react";

const IMG_SOCIAL = "https://private-us-east-1.manuscdn.com/sessionFile/nVJCDL1uMMCkCng4s2RwtI/sandbox/O8qg12BvljZ55cQOswEofd-img-1_1770994834000_na1fn_cG9ydGZvbGlvLXNvY2lhbA.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvblZKQ0RMMXVNTUNrQ25nNHMyUnd0SS9zYW5kYm94L084cWcxMkJ2bGpaNTVjUU9zd0VvZmQtaW1nLTFfMTc3MDk5NDgzNDAwMF9uYTFmbl9jRzl5ZEdadmJHbHZMWE52WTJsaGJBLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=fwbiSD6r907fMOpr9ZUznO8xdw9oTtMsydoHSGoFfdBaZSH9du5fbK~rL5LPYOow-Q2IIa~B27DU3tqDHHy9ogBTYe8v2kRDktOg-vZtMBZrqmiITOfCqL7m6n7FuW2vy5XP3oSBpNYgqWzwIy6HP7mmYfoUyU9RmOUXtzxLiR1P6HBAB4b5m9cOWYzGF-VAO8Q26KGElWxpAYo9Yp~Hqb~cAA-TZMHBSeSTYuC0NsZjIO9HoAhjA0A4xO4cWt46~kOCMyRB0ISKab68BqKCHjp7M-XL7urwhV0PcqJdLCAhgla9AWrG8K5NupjBtFeIaqc96YbrNsrRbRmzsJgxKw__";

const IMG_PRESENTATION = "https://private-us-east-1.manuscdn.com/sessionFile/nVJCDL1uMMCkCng4s2RwtI/sandbox/O8qg12BvljZ55cQOswEofd-img-2_1770994844000_na1fn_cG9ydGZvbGlvLXByZXNlbnRhdGlvbg.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvblZKQ0RMMXVNTUNrQ25nNHMyUnd0SS9zYW5kYm94L084cWcxMkJ2bGpaNTVjUU9zd0VvZmQtaW1nLTJfMTc3MDk5NDg0NDAwMF9uYTFmbl9jRzl5ZEdadmJHbHZMWEJ5WlhObGJuUmhkR2x2YmcuanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=ekwG1X8x~Cfmr5Ed8BHbb486hIw9UjX8ppfigjQ-EUiAZ7PJ1ywjjjk93cHkG0Bnhj98hxe-NTPbx4pA4m0PIES8bNChmvmDE1I7qnQEd8T6R6eH6~S2wNBTZMuGLcxDVwtnkkjWL3V0dKMVSM05nmlB0UQitjvt0w3mh5mEOkulQ8XadlWugRwq~jANU0IsY8Rk3lT9fuhDaKINp4-baFSs3c7DRp-q81Lsp5XtfjWHJTgeKV2dtxzp-4bm1zT0ipg9JKzn9~IKBGezo89ovhvOYAMubUQQ9Znxvj2GhubWG6AFZ9GCXWdvxZvB-UaTpjl-0Ktj0ULlN9k9NIduLQ__";

const IMG_REPORT = "https://private-us-east-1.manuscdn.com/sessionFile/nVJCDL1uMMCkCng4s2RwtI/sandbox/O8qg12BvljZ55cQOswEofd-img-3_1770994834000_na1fn_cG9ydGZvbGlvLXJlcG9ydA.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvblZKQ0RMMXVNTUNrQ25nNHMyUnd0SS9zYW5kYm94L084cWcxMkJ2bGpaNTVjUU9zd0VvZmQtaW1nLTNfMTc3MDk5NDgzNDAwMF9uYTFmbl9jRzl5ZEdadmJHbHZMWEpsY0c5eWRBLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=GXhub3WZ948xiayzVm3Ufju4DbetJvZi2UDAr-ID~Svyq1Vch2f7QwafX~jeKOXDyu9fS56wPvlPsaoc0koCUqAOOljPNt7CPhvcsElVoNxTjl71mIBmR3h8DkayeHHklm3LJPYS1eptE8z~xjmj~ljI5mRWk4r-9HFE5xhp99qdNACa3q0x5mo-A~qLBitbLHp0QDyzXaidfOjDmfxL3bf0IydX9wxhwQ1nzoGiUwTgZw6PUdTad~HskN2yiNNGvNfSgnsF5BiI0tZAzSgg2UuNTkEryQEBpy0xGGq-9i6OFTMmUh5MMFG76bAaLC-3FVjJYzv027fcgU9Wxk84Qw__";

const IMG_WEBSITE = "https://private-us-east-1.manuscdn.com/sessionFile/nVJCDL1uMMCkCng4s2RwtI/sandbox/O8qg12BvljZ55cQOswEofd-img-4_1770994828000_na1fn_cG9ydGZvbGlvLXdlYnNpdGU.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvblZKQ0RMMXVNTUNrQ25nNHMyUnd0SS9zYW5kYm94L084cWcxMkJ2bGpaNTVjUU9zd0VvZmQtaW1nLTRfMTc3MDk5NDgyODAwMF9uYTFmbl9jRzl5ZEdadmJHbHZMWGRsWW5OcGRHVS5qcGc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Owx3xMwICekeeUyrub3YZFFup3dmoto1W1cpHkC~VOplokSkGEbVTVKR1EOVbKahs4gMOyyg6FYurpT-K3q4ZFYJ2s3e4ieuEB1dQDguOAcWxBQn93luPRoL-l31bjri5SZtVKDWFl6li3nlYHPODXyle-k4WOb9zSJuSJhsyL~or5kCrlhskEcMvMwP5S1Uz~vLmMSw3~ZygkzSfkUjwOjbPboxW6YcNNdye6Ub8Q-b9ykYl11Peh6kQ1Z9Iv8DdB6onZecbDRGTuh07nblVFn4BRIKMPjOWqrWuRKGgulp78TRyrUGIfBSkYzxFevLXzxeRBmktleZ0zSkr4~6WA__";

type Category = "todos" | "social" | "apresentacao" | "relatorio" | "site";

const projects = [
  {
    title: "Campanha Apex Athletics",
    category: "social" as Category,
    categoryLabel: "Redes Sociais",
    description: "Série de posts para Instagram com foco em engajamento e conversão. Resultado: +340% de interações em 30 dias.",
    image: IMG_SOCIAL,
    client: "Apex Athletics",
    metrics: "12.4k curtidas · 458 comentários",
  },
  {
    title: "Pitch Deck Startup",
    category: "apresentacao" as Category,
    categoryLabel: "Apresentação",
    description: "Pitch deck completo com 12 slides para rodada de investimento Série A. Design premium com visualização de dados.",
    image: IMG_PRESENTATION,
    client: "TechStart",
    metrics: "R$ 2M captados",
  },
  {
    title: "Análise de Mercado 2025",
    category: "relatorio" as Category,
    categoryLabel: "Relatório",
    description: "Relatório completo de análise de mercado com dados setoriais, tendências emergentes e projeções de crescimento.",
    image: IMG_REPORT,
    client: "Consultoria Nexus",
    metrics: "45 páginas · 12 infográficos",
  },
  {
    title: "E-commerce Aurum Coffee",
    category: "site" as Category,
    categoryLabel: "Website",
    description: "Site e-commerce responsivo para marca premium de café artesanal. Design editorial com foco em conversão.",
    image: IMG_WEBSITE,
    client: "Aurum Coffee Roasters",
    metrics: "+180% vendas online",
  },
];

const filters: { key: Category; label: string }[] = [
  { key: "todos", label: "Todos" },
  { key: "social", label: "Redes Sociais" },
  { key: "apresentacao", label: "Apresentações" },
  { key: "relatorio", label: "Relatórios" },
  { key: "site", label: "Websites" },
];

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<Category>("todos");

  const filtered = activeFilter === "todos"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      {/* Large section number */}
      <div className="absolute -top-8 -left-4 opacity-[0.03] select-none pointer-events-none">
        <span className="font-display text-[16rem] lg:text-[22rem] font-black leading-none text-charcoal">
          03
        </span>
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
            <span className="font-body text-sm font-semibold text-coral uppercase tracking-[0.2em] mb-4 block">
              Portfólio
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight mb-6">
              Trabalhos que{" "}
              <span className="text-coral italic">falam por si</span>
            </h2>
            <p className="font-body text-lg text-charcoal/60 leading-relaxed">
              Conheça alguns dos projetos que realizamos para nossos clientes. Cada trabalho é único e feito sob medida.
            </p>
          </div>
        </AnimatedSection>

        {/* Filter tabs */}
        <AnimatedSection delay={100}>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`font-body text-sm font-medium px-5 py-2.5 rounded-sm transition-all duration-300 ${
                  activeFilter === filter.key
                    ? "bg-charcoal text-white shadow-md"
                    : "bg-cream text-charcoal/60 hover:bg-charcoal/5 hover:text-charcoal"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {filtered.map((project, i) => (
            <AnimatedSection key={project.title} delay={i * 150}>
              <div className="group relative bg-cream rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                {/* Image */}
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-charcoal/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                        <Eye className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="font-body text-xs font-semibold bg-coral text-white px-3 py-1.5 rounded-sm">
                      {project.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 lg:p-8">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-body text-xs text-charcoal/40 uppercase tracking-wider">
                      Cliente: {project.client}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-charcoal mb-2 group-hover:text-coral transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-body text-sm text-charcoal/60 leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-xs font-semibold text-coral">
                      {project.metrics}
                    </span>
                    <ExternalLink className="w-4 h-4 text-charcoal/30 group-hover:text-coral transition-colors" />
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
