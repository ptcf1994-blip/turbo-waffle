/*
  DESIGN: Editorial Contemporâneo
  - Hero com background escuro (imagem gerada) + overlay gradiente
  - Tipografia Playfair Display ousada
  - Layout assimétrico com texto à esquerda
  - CTA coral vibrante
  - Número de seção grande como marcador
*/
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { trackHeroCTA, trackHeroViewServices } from "@/lib/analytics";

const HERO_BG = "https://private-us-east-1.manuscdn.com/sessionFile/nVJCDL1uMMCkCng4s2RwtI/sandbox/hg7yUA4WU1XHhFn6H0msSl-img-1_1770992350000_na1fn_aGVyby1iZw.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvblZKQ0RMMXVNTUNrQ25nNHMyUnd0SS9zYW5kYm94L2hnN3lVQTRXVTFYSGhGbjZIMG1zU2wtaW1nLTFfMTc3MDk5MjM1MDAwMF9uYTFmbl9hR1Z5YnkxaVp3LmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=nF9H7aPGUX-kq~1kToXWbYEtjEm3rVri8Px0yUYoST65m216KYKLe7eshA06ApXzRbhhVNu9sCaefTitwgAi9GDTyx7vvoUGxOLF~LbIxKiCldo2llNrL1CzLcfjnOQ730vNXOQzBG41R8RSwozEfc1mSpWK5a7HTKhyvm7cVnTzRlIHhuAxHjahwdDzQSe-zhN5Mm6Kaeu-YVtI9sdtw08vs28UYct76JJV~Dy9EQmIi-znfQbGledcf9J0DLlj-AtJH3ebTKu3lE7OR64xl3LVchNDShvdIJiSKo9KKTSyfHzroImjMhxQZffBkc93r0sdwcMf2y3jP15OiAi73Q__";

const stats = [
  { number: "150+", label: "Projetos Entregues" },
  { number: "98%", label: "Clientes Satisfeitos" },
  { number: "48h", label: "Prazo Médio" },
];

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A2E]/95 via-[#1A1A2E]/80 to-[#1A1A2E]/50" />
      </div>

      {/* Large section number */}
      <div className="absolute top-32 right-8 lg:right-16 opacity-[0.04] select-none pointer-events-none">
        <span className="font-display text-[20rem] lg:text-[30rem] font-black leading-none text-white">
          01
        </span>
      </div>

      {/* Content */}
      <div className="container relative z-10 pt-28 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm mb-8 transition-all duration-700 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-coral animate-pulse" />
            <span className="font-body text-sm text-white/80 tracking-wide">
              Conteúdo profissional sob demanda
            </span>
          </div>

          {/* Headline */}
          <h1
            className={`font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 transition-all duration-700 delay-150 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Transforme suas{" "}
            <span className="text-coral italic">ideias</span> em{" "}
            <span className="relative inline-block">
              conteúdo
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 8C40 2 100 2 198 8"
                  stroke="#FF6B35"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="animate-[draw_1s_ease-out_1s_forwards]"
                  strokeDasharray="200"
                  strokeDashoffset="200"
                  style={{ animation: isLoaded ? "draw 1s ease-out 1s forwards" : "none" }}
                />
              </svg>
            </span>{" "}
            que vende.
          </h1>

          {/* Subheadline */}
          <p
            className={`font-body text-lg lg:text-xl text-white/70 leading-relaxed max-w-2xl mb-10 transition-all duration-700 delay-300 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Posts para redes sociais, apresentações, vídeos com IA, relatórios e sites
            — tudo feito sob medida para o seu negócio crescer.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 mb-16 transition-all duration-700 delay-500 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <Button
              onClick={() => {
                trackHeroCTA();
                document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-coral hover:bg-coral-light text-white font-body font-semibold text-base px-8 py-6 rounded-sm shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              Começar Agora
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                trackHeroViewServices();
                document.querySelector("#servicos")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="border-white/30 text-white hover:bg-white/10 font-body font-medium text-base px-8 py-6 rounded-sm transition-all duration-300 group bg-transparent"
            >
              <Play className="mr-2 w-4 h-4" />
              Ver Serviços
            </Button>
          </div>

          {/* Stats */}
          <div
            className={`flex flex-wrap gap-8 lg:gap-12 transition-all duration-700 delay-700 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="font-display text-3xl lg:text-4xl font-bold text-coral">
                  {stat.number}
                </span>
                <span className="font-body text-sm text-white/60 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom diagonal cut */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80L1440 80L1440 20L0 80Z"
            className="fill-cream"
          />
        </svg>
      </div>

      {/* Draw animation keyframes */}
      <style>{`
        @keyframes draw {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </section>
  );
}
