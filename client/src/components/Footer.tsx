/*
  DESIGN: Editorial Contemporâneo
  - Footer com fundo charcoal escuro
  - Layout em colunas
  - Links organizados por categoria
  - Copyright e redes sociais
*/
import { Instagram, Linkedin, Mail, Youtube } from "lucide-react";
import { Link } from "wouter";

const footerLinks = {
  servicos: [
    { label: "Posts para Redes Sociais", href: "#servicos" },
    { label: "Apresentações Profissionais", href: "#servicos" },
    { label: "Vídeos com IA", href: "#servicos" },
    { label: "Relatórios e Pesquisas", href: "#servicos" },
    { label: "Criação de Sites", href: "#servicos" },
  ],
  empresa: [
    { label: "Sobre", href: "#" },
    { label: "Como Funciona", href: "#como-funciona" },
    { label: "Pacotes", href: "#pacotes" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Contato", href: "#contato" },
  ],
};

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Mail, href: "mailto:ptcf1994@gmail.com", label: "E-mail" },
];

export function Footer() {
  const handleClick = (href: string) => {
    if (href.startsWith("#")) {
      const el = document.querySelector(href === "#" ? "body" : href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-charcoal pt-16 lg:pt-20 pb-8">
      <div className="container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <span className="font-display text-2xl font-bold text-white mb-4 block">
              Pedro<span className="text-coral"> Tiago</span>
            </span>
            <p className="font-body text-sm text-white/40 leading-relaxed mb-6 max-w-xs">
              Conteúdo profissional sob demanda para pequenas empresas e empreendedores
              que querem se destacar no mercado.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  onClick={(e) => {
                    if (social.href.startsWith("#")) {
                      e.preventDefault();
                    }
                  }}
                  className="w-9 h-9 rounded-sm bg-white/[0.06] border border-white/[0.08] flex items-center justify-center hover:bg-coral/20 hover:border-coral/30 transition-all duration-300"
                >
                  <social.icon className="w-4 h-4 text-white/60 hover:text-coral" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-5">
              Serviços
            </h4>
            <ul className="space-y-3">
              {footerLinks.servicos.map((link, i) => (
                <li key={i}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="font-body text-sm text-white/40 hover:text-coral transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-5">
              Navegação
            </h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link, i) => (
                <li key={i}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="font-body text-sm text-white/40 hover:text-coral transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-5">
              Contato
            </h4>
            <ul className="space-y-3">
              <li className="font-body text-sm text-white/40">
                ptcf1994@gmail.com
              </li>
              <li className="font-body text-sm text-white/40">
                (62) 99686-9970
              </li>
              <li className="font-body text-sm text-white/40">
                Seg a Sex, 9h às 18h
              </li>
              <li className="font-body text-sm text-white/40">
                Atendimento 100% remoto
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-white/30">
            &copy; {new Date().getFullYear()} Pedro Tiago. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="/termos" className="font-body text-xs text-white/30 hover:text-coral transition-colors">
              Termos de Uso
            </Link>
            <Link href="/privacidade" className="font-body text-xs text-white/30 hover:text-coral transition-colors">
              Política de Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
