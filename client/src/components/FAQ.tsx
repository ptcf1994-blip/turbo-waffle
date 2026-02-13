/*
  DESIGN: Editorial Contemporâneo
  - Seção FAQ com accordion expandir/recolher
  - Numeração editorial grande
  - Fundo creme com cards
*/
import { AnimatedSection } from "./AnimatedSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Quais são os prazos de entrega?",
    answer: "Os prazos variam conforme o pacote contratado. No Pacote Essencial, a entrega é feita em até 48 horas úteis. No Pacote Profissional, em até 24 horas úteis. No Pacote Premium, a entrega é expressa, com prioridade máxima. Projetos mais complexos, como sites e relatórios extensos, podem ter prazos diferenciados, que serão acordados previamente.",
  },
  {
    question: "Em quais formatos os conteúdos são entregues?",
    answer: "Os formatos dependem do tipo de conteúdo. Posts para redes sociais são entregues em PNG, JPG ou PDF editável. Apresentações em PowerPoint (.pptx) ou Google Slides. Vídeos em MP4 (Full HD). Relatórios em PDF e Word (.docx). Sites são entregues publicados e funcionais com acesso ao painel de administração. Formatos específicos podem ser solicitados sem custo adicional.",
  },
  {
    question: "Quantas revisões estão incluídas?",
    answer: "O Pacote Essencial inclui até 2 rodadas de revisão por entregável. O Pacote Profissional oferece até 3 rodadas. O Pacote Premium conta com revisões ilimitadas. As revisões devem ser solicitadas em até 5 dias úteis após a entrega. Alterações que mudem substancialmente o escopo original podem ser consideradas como nova solicitação.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer: "Aceitamos pagamento via cartão de crédito (processado com segurança pelo Stripe) e Pix. Pagamentos via Pix têm 5% de desconto sobre o valor do pacote. O pagamento é realizado diretamente pelo site, de forma rápida e segura. Não trabalhamos com boleto bancário no momento.",
  },
  {
    question: "Como funciona o processo de criação?",
    answer: "O processo é simples: 1) Você escolhe o pacote ideal e realiza o pagamento. 2) Entraremos em contato em até 24 horas para alinhar suas necessidades. 3) Você envia o briefing com as informações do que precisa. 4) Produzimos o conteúdo e entregamos no prazo. 5) Você revisa e solicita ajustes, se necessário. Todo o processo é feito de forma remota, via WhatsApp e e-mail.",
  },
  {
    question: "Posso cancelar a qualquer momento?",
    answer: "Sim! Não há fidelidade ou renovação automática. Cada ciclo de serviço dura 30 dias a partir da confirmação do pagamento. Você pode cancelar a qualquer momento por e-mail. Se cancelar em até 7 dias e nenhum entregável tiver sido produzido, o reembolso é integral. Após esse período, o reembolso é proporcional aos serviços não utilizados.",
  },
  {
    question: "Vocês atendem empresas de qualquer segmento?",
    answer: "Sim! Atendemos pequenas empresas e empreendedores de todos os segmentos — comércio, serviços, tecnologia, saúde, educação, gastronomia, moda, e muito mais. Nosso diferencial é adaptar o conteúdo à identidade e necessidades específicas de cada negócio. O atendimento é 100% remoto, então atendemos clientes de todo o Brasil.",
  },
  {
    question: "Os conteúdos são originais ou usam templates?",
    answer: "Todos os conteúdos são criados sob medida para o seu negócio. Não usamos templates genéricos. Cada peça é desenvolvida com base no briefing fornecido, na identidade visual da sua marca e nos objetivos do seu negócio. Utilizamos ferramentas profissionais de design, IA e edição para garantir qualidade premium.",
  },
  {
    question: "Posso solicitar conteúdos avulsos sem assinar um pacote?",
    answer: "No momento, trabalhamos exclusivamente com pacotes mensais, que oferecem melhor custo-benefício e permitem um acompanhamento contínuo da sua comunicação. Se você tem uma demanda pontual, entre em contato pelo WhatsApp para avaliarmos a melhor opção para o seu caso.",
  },
  {
    question: "Como entro em contato para tirar dúvidas?",
    answer: "Você pode entrar em contato pelo WhatsApp (62) 99686-9970, pelo e-mail ptcf1994@gmail.com, ou pelo formulário de contato aqui no site. Nosso horário de atendimento é de segunda a sexta-feira, das 9h às 18h. Respondemos todas as mensagens em até 24 horas.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-cream relative overflow-hidden">
      {/* Background number */}
      <div className="absolute -right-10 top-10 font-display text-[15rem] font-black text-charcoal/[0.03] leading-none select-none pointer-events-none">
        FAQ
      </div>

      <div className="container relative z-10">
        <AnimatedSection>
          <div className="mb-14">
            <span className="font-body text-coral text-sm font-semibold uppercase tracking-[0.2em] mb-3 block">
              Dúvidas Frequentes
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-4">
              Perguntas <span className="text-coral italic">Frequentes</span>
            </h2>
            <p className="font-body text-charcoal/60 max-w-2xl text-lg">
              Reunimos as dúvidas mais comuns dos nossos clientes. Se não encontrar sua resposta aqui,
              entre em contato pelo WhatsApp ou formulário.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <div className="max-w-3xl">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-white border border-charcoal/10 rounded-lg px-6 shadow-sm hover:shadow-md transition-shadow duration-300 data-[state=open]:shadow-md data-[state=open]:border-coral/30"
                >
                  <AccordionTrigger className="font-body text-left text-charcoal font-semibold py-5 hover:no-underline hover:text-coral transition-colors [&[data-state=open]]:text-coral">
                    <span className="flex items-start gap-3">
                      <span className="font-display text-coral/40 text-sm font-bold mt-0.5 flex-shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{faq.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="font-body text-charcoal/70 leading-relaxed pb-5 pl-9">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </AnimatedSection>

        {/* CTA below FAQ */}
        <AnimatedSection delay={400}>
          <div className="mt-12 text-center">
            <p className="font-body text-charcoal/60 mb-4">
              Não encontrou sua resposta?
            </p>
            <a
              href="https://wa.me/5562996869970?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20tenho%20uma%20d%C3%BAvida%20sobre%20os%20servi%C3%A7os."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-coral hover:bg-coral/90 text-white font-body font-semibold px-6 py-3 rounded-sm transition-all duration-300 hover:shadow-lg"
            >
              Fale Conosco no WhatsApp
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
