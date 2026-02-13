/*
  DESIGN: Editorial Contemporâneo
  - Página de Termos de Uso com conformidade legal
  - Tipografia clara e hierarquia bem definida
  - Mesmo padrão visual da página de Privacidade
*/
import { Link } from "wouter";
import { FileText, Scale, CreditCard, RefreshCw, AlertTriangle, Clock, Ban, Handshake } from "lucide-react";

export default function Terms() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-charcoal text-cream py-6 sticky top-0 z-30 shadow-lg">
        <div className="container flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <span className="font-display text-2xl font-bold">
              Pedro <span className="text-coral">Tiago</span>
            </span>
          </Link>
          <Link href="/" className="text-sm hover:text-coral transition-colors">
            ← Voltar ao site
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 bg-charcoal text-cream">
        <div className="container">
          <div className="flex items-center gap-4 mb-6">
            <Scale className="w-12 h-12 text-coral" />
            <h1 className="font-display text-4xl md:text-5xl font-bold">
              Termos de Uso
            </h1>
          </div>
          <p className="font-body text-lg text-cream/80 max-w-3xl">
            Estes Termos de Uso regulam a contratação e prestação dos serviços de criação de conteúdo
            oferecidos por Pedro Tiago. Ao contratar nossos serviços, você concorda com os termos abaixo.
          </p>
          <p className="font-body text-sm text-cream/60 mt-4">
            <Clock className="w-4 h-4 inline mr-1" />
            Última atualização: {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 space-y-12">

            {/* 1. Definições */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  1. Definições e Partes
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <p>Para os fins destes Termos de Uso:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>"Prestador"</strong>: Pedro Tiago, responsável pela criação de conteúdo sob demanda, com e-mail de contato ptcf1994@gmail.com.</li>
                  <li><strong>"Cliente"</strong>: Pessoa física ou jurídica que contrata os serviços oferecidos pelo Prestador.</li>
                  <li><strong>"Serviços"</strong>: Criação de conteúdo digital, incluindo posts para redes sociais, apresentações profissionais, vídeos com inteligência artificial, relatórios e pesquisas de mercado, e criação de sites.</li>
                  <li><strong>"Pacote"</strong>: Conjunto de serviços oferecidos em planos mensais (Essencial, Profissional ou Premium).</li>
                  <li><strong>"Entregável"</strong>: Qualquer material produzido pelo Prestador como resultado da contratação.</li>
                </ul>
              </div>
            </div>

            {/* 2. Serviços */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Handshake className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  2. Serviços Oferecidos
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-4">
                <p>O Prestador oferece os seguintes serviços de criação de conteúdo sob demanda:</p>

                <div className="bg-cream/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-charcoal mb-2">2.1. Pacote Essencial — R$ 497/mês</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>Até 10 posts para redes sociais por mês</li>
                    <li>1 apresentação profissional por mês</li>
                    <li>Suporte por e-mail e WhatsApp</li>
                    <li>Entrega em até 48 horas úteis</li>
                  </ul>
                </div>

                <div className="bg-cream/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-charcoal mb-2">2.2. Pacote Profissional — R$ 997/mês</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>Até 20 posts para redes sociais por mês</li>
                    <li>2 apresentações profissionais por mês</li>
                    <li>1 vídeo com IA por mês</li>
                    <li>1 relatório de mercado por mês</li>
                    <li>Suporte prioritário</li>
                    <li>Entrega em até 24 horas úteis</li>
                  </ul>
                </div>

                <div className="bg-cream/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-charcoal mb-2">2.3. Pacote Premium — R$ 1.997/mês</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>Posts ilimitados para redes sociais</li>
                    <li>Apresentações e vídeos ilimitados</li>
                    <li>Relatórios e pesquisas de mercado</li>
                    <li>Criação e manutenção de site</li>
                    <li>Gerente de conta dedicado</li>
                    <li>Entrega expressa</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 3. Contratação */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  3. Condições de Contratação
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <p>A contratação dos serviços segue as seguintes condições:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>A contratação é formalizada mediante pagamento do pacote escolhido, seja via cartão de crédito (Stripe) ou Pix.</li>
                  <li>O ciclo de serviço inicia na data de confirmação do pagamento e tem duração de 30 dias corridos.</li>
                  <li>O Cliente deve fornecer todas as informações e materiais necessários para a execução dos serviços (briefing, logotipos, textos-base, etc.).</li>
                  <li>Atrasos no fornecimento de informações pelo Cliente podem impactar os prazos de entrega, sem responsabilidade do Prestador.</li>
                  <li>O Prestador reserva-se o direito de recusar solicitações que envolvam conteúdo ilegal, ofensivo, discriminatório ou que viole direitos de terceiros.</li>
                </ul>
              </div>
            </div>

            {/* 4. Pagamento */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  4. Pagamento
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <p>As condições de pagamento são:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Cartão de crédito:</strong> Processado de forma segura pelo Stripe, com cobrança imediata no valor integral do pacote.</li>
                  <li><strong>Pix:</strong> Pagamento à vista com 5% de desconto sobre o valor do pacote. O pagamento deve ser realizado através do QR Code gerado no site.</li>
                  <li>Os preços podem ser reajustados com aviso prévio de 30 dias ao Cliente.</li>
                  <li>Em caso de inadimplência, os serviços serão suspensos até a regularização do pagamento.</li>
                </ul>
              </div>
            </div>

            {/* 5. Prazos */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  5. Prazos de Entrega
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Pacote Essencial:</strong> Até 48 horas úteis após o recebimento do briefing completo.</li>
                  <li><strong>Pacote Profissional:</strong> Até 24 horas úteis após o recebimento do briefing completo.</li>
                  <li><strong>Pacote Premium:</strong> Entrega expressa, com prioridade máxima.</li>
                  <li>Projetos complexos (sites, relatórios extensos) podem ter prazos diferenciados, a serem acordados previamente.</li>
                  <li>Os prazos são contados em dias úteis (segunda a sexta-feira, exceto feriados nacionais).</li>
                </ul>
              </div>
            </div>

            {/* 6. Revisões */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <RefreshCw className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  6. Revisões
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Pacote Essencial:</strong> Até 2 rodadas de revisão por entregável.</li>
                  <li><strong>Pacote Profissional:</strong> Até 3 rodadas de revisão por entregável.</li>
                  <li><strong>Pacote Premium:</strong> Revisões ilimitadas.</li>
                  <li>Revisões devem ser solicitadas em até 5 dias úteis após a entrega do material.</li>
                  <li>Alterações que mudem substancialmente o escopo original do briefing podem ser consideradas como nova solicitação.</li>
                </ul>
              </div>
            </div>

            {/* 7. Cancelamento e Reembolso */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Ban className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  7. Cancelamento e Reembolso
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-4">
                <div className="bg-cream/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-charcoal mb-2">7.1. Cancelamento pelo Cliente</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>O Cliente pode cancelar a contratação a qualquer momento, mediante comunicação por e-mail.</li>
                    <li>O cancelamento terá efeito ao final do ciclo de serviço vigente (30 dias).</li>
                    <li>Não há renovação automática — cada ciclo requer novo pagamento.</li>
                  </ul>
                </div>

                <div className="bg-cream/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-charcoal mb-2">7.2. Reembolso</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li><strong>Até 7 dias após o pagamento:</strong> Reembolso integral, desde que nenhum entregável tenha sido produzido ou entregue (conforme Código de Defesa do Consumidor, Art. 49).</li>
                    <li><strong>Após 7 dias ou com entregáveis produzidos:</strong> Reembolso proporcional aos serviços não utilizados, descontando o valor dos entregáveis já produzidos.</li>
                    <li><strong>Pagamento via Pix:</strong> O reembolso será realizado via transferência bancária em até 10 dias úteis.</li>
                    <li><strong>Pagamento via cartão:</strong> O reembolso será processado pelo Stripe e pode levar de 5 a 10 dias úteis para aparecer na fatura.</li>
                  </ul>
                </div>

                <div className="bg-cream/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-charcoal mb-2">7.3. Cancelamento pelo Prestador</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>O Prestador pode cancelar a prestação de serviços em caso de violação destes Termos, inadimplência, ou solicitação de conteúdo ilegal/ofensivo.</li>
                    <li>Neste caso, o Cliente receberá reembolso proporcional aos serviços não prestados.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 8. Propriedade Intelectual */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  8. Propriedade Intelectual
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Após o pagamento integral, todos os direitos sobre os entregáveis são transferidos ao Cliente.</li>
                  <li>O Prestador reserva-se o direito de utilizar os trabalhos realizados em seu portfólio, salvo acordo em contrário.</li>
                  <li>Materiais fornecidos pelo Cliente (logotipos, textos, imagens) permanecem de propriedade do Cliente.</li>
                  <li>O Prestador não se responsabiliza por materiais fornecidos pelo Cliente que violem direitos de terceiros.</li>
                  <li>Conteúdos gerados com inteligência artificial seguem as políticas de uso das plataformas utilizadas.</li>
                </ul>
              </div>
            </div>

            {/* 9. Limitação de Responsabilidade */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  9. Limitação de Responsabilidade
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>O Prestador não garante resultados específicos de marketing, vendas ou engajamento decorrentes do uso dos conteúdos produzidos.</li>
                  <li>A responsabilidade do Prestador é limitada ao valor pago pelo Cliente no ciclo de serviço vigente.</li>
                  <li>O Prestador não se responsabiliza por danos indiretos, lucros cessantes ou perdas consequenciais.</li>
                  <li>O Cliente é responsável pela revisão final e aprovação dos conteúdos antes de sua publicação ou uso.</li>
                </ul>
              </div>
            </div>

            {/* 10. Disposições Gerais */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Scale className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  10. Disposições Gerais
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Estes Termos são regidos pelas leis da República Federativa do Brasil.</li>
                  <li>Eventuais disputas serão resolvidas preferencialmente por negociação direta entre as partes.</li>
                  <li>Caso não haja acordo, fica eleito o foro da comarca de Goiânia/GO para dirimir quaisquer controvérsias.</li>
                  <li>A tolerância de qualquer das partes quanto ao descumprimento de qualquer cláusula não implica renúncia ao direito de exigir seu cumprimento.</li>
                  <li>Estes Termos podem ser atualizados periodicamente, com aviso prévio ao Cliente.</li>
                </ul>
              </div>
            </div>

            {/* Contato */}
            <div className="bg-coral/10 p-6 rounded-lg border-l-4 border-coral">
              <div className="flex items-center gap-3 mb-3">
                <Handshake className="w-6 h-6 text-coral" />
                <h2 className="font-display text-xl font-bold text-charcoal">
                  Dúvidas sobre os Termos?
                </h2>
              </div>
              <p className="font-body text-charcoal/80 mb-3">
                Se você tiver dúvidas sobre estes Termos de Uso ou sobre a contratação dos serviços,
                entre em contato:
              </p>
              <div className="font-body text-charcoal space-y-1">
                <p><strong>E-mail:</strong> <a href="mailto:ptcf1994@gmail.com" className="text-coral hover:underline">ptcf1994@gmail.com</a></p>
                <p><strong>Telefone:</strong> <a href="tel:+5562996869970" className="text-coral hover:underline">(62) 99686-9970</a></p>
                <p><strong>WhatsApp:</strong> <a href="https://wa.me/5562996869970" target="_blank" rel="noopener noreferrer" className="text-coral hover:underline">(62) 99686-9970</a></p>
              </div>
              <p className="font-body text-sm text-charcoal/60 mt-4">
                Veja também nossa{' '}
                <Link href="/privacidade" className="text-coral hover:underline font-semibold">
                  Política de Privacidade
                </Link>.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-cream py-8">
        <div className="container text-center">
          <p className="font-body text-sm text-cream/60">
            © {new Date().getFullYear()} Pedro Tiago. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
