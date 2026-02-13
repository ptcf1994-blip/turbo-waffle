/*
  DESIGN: Editorial Contemporâneo
  - Página de Política de Privacidade em conformidade com LGPD
  - Tipografia clara e hierarquia bem definida
  - Seções organizadas com navegação interna
*/
import { Link } from "wouter";
import { Shield, Mail, FileText, Lock, Eye, UserCheck, Clock } from "lucide-react";

export default function Privacy() {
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
            <Shield className="w-12 h-12 text-coral" />
            <h1 className="font-display text-4xl md:text-5xl font-bold">
              Política de Privacidade
            </h1>
          </div>
          <p className="font-body text-lg text-cream/80 max-w-3xl">
            Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos
            seus dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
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
            
            {/* 1. Responsável pelo Tratamento */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <UserCheck className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  1. Responsável pelo Tratamento de Dados
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <p>
                  <strong>Nome:</strong> Pedro Tiago<br />
                  <strong>E-mail:</strong> <a href="mailto:ptcf1994@gmail.com" className="text-coral hover:underline">ptcf1994@gmail.com</a><br />
                  <strong>Telefone:</strong> <a href="tel:+5562996869970" className="text-coral hover:underline">(62) 99686-9970</a>
                </p>
                <p>
                  Para exercer seus direitos ou esclarecer dúvidas sobre o tratamento de seus dados pessoais,
                  entre em contato conosco pelos canais acima.
                </p>
              </div>
            </div>

            {/* 2. Dados Coletados */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  2. Dados Pessoais Coletados
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-4">
                <p>Coletamos os seguintes dados pessoais:</p>
                
                <div className="bg-cream/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-charcoal mb-2">2.1. Formulário de Contato</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Nome completo</li>
                    <li>Endereço de e-mail</li>
                    <li>Telefone (opcional)</li>
                    <li>Mensagem e informações fornecidas voluntariamente</li>
                  </ul>
                </div>

                <div className="bg-cream/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-charcoal mb-2">2.2. Pagamentos (Stripe e Pix)</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Nome completo</li>
                    <li>Endereço de e-mail</li>
                    <li>Dados de pagamento (processados pelo Stripe)</li>
                    <li>Informações de transação (valor, data, método de pagamento)</li>
                  </ul>
                  <p className="text-sm mt-2 text-charcoal/70">
                    <strong>Importante:</strong> Não armazenamos dados de cartão de crédito. Todas as transações
                    são processadas de forma segura pelo Stripe, que é certificado PCI-DSS Level 1.
                  </p>
                </div>

                <div className="bg-cream/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-charcoal mb-2">2.3. Dados de Navegação (Cookies e Analytics)</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Endereço IP</li>
                    <li>Tipo de navegador e dispositivo</li>
                    <li>Páginas visitadas e tempo de permanência</li>
                    <li>Origem do acesso (referrer)</li>
                    <li>Localização geográfica aproximada</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 3. Finalidade */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  3. Finalidade do Tratamento de Dados
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <p>Utilizamos seus dados pessoais para:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Responder suas solicitações de contato e orçamento</li>
                  <li>Processar pagamentos e emitir recibos/notas fiscais</li>
                  <li>Prestar os serviços contratados (criação de conteúdo)</li>
                  <li>Enviar comunicações relacionadas aos serviços</li>
                  <li>Melhorar a experiência do usuário no site</li>
                  <li>Analisar o desempenho do site e comportamento dos visitantes</li>
                  <li>Cumprir obrigações legais e regulatórias</li>
                </ul>
              </div>
            </div>

            {/* 4. Compartilhamento */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Lock className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  4. Compartilhamento de Dados com Terceiros
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-4">
                <p>Compartilhamos seus dados pessoais com os seguintes terceiros:</p>
                
                <div className="bg-cream/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-charcoal mb-2">4.1. Stripe (Processamento de Pagamentos)</h3>
                  <p className="text-sm">
                    Utilizamos o Stripe para processar pagamentos com cartão de crédito. O Stripe coleta e
                    processa dados de pagamento de acordo com sua própria política de privacidade.
                  </p>
                  <a 
                    href="https://stripe.com/br/privacy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-coral hover:underline text-sm inline-block mt-2"
                  >
                    Ver Política de Privacidade do Stripe →
                  </a>
                </div>

                <div className="bg-cream/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-charcoal mb-2">4.2. Google Analytics</h3>
                  <p className="text-sm">
                    Utilizamos o Google Analytics para analisar o tráfego e comportamento dos visitantes.
                    O Google coleta dados de navegação de acordo com sua política de privacidade.
                  </p>
                  <a 
                    href="https://policies.google.com/privacy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-coral hover:underline text-sm inline-block mt-2"
                  >
                    Ver Política de Privacidade do Google →
                  </a>
                </div>

                <p className="text-sm text-charcoal/70">
                  <strong>Importante:</strong> Não vendemos, alugamos ou compartilhamos seus dados pessoais
                  com terceiros para fins de marketing sem seu consentimento explícito.
                </p>
              </div>
            </div>

            {/* 5. Cookies */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  5. Uso de Cookies
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <p>
                  Utilizamos cookies e tecnologias similares para melhorar sua experiência de navegação,
                  analisar o tráfego do site e personalizar conteúdo.
                </p>
                
                <div className="bg-cream/50 p-4 rounded-lg space-y-3">
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Cookies Essenciais</h3>
                    <p className="text-sm">Necessários para o funcionamento básico do site (não podem ser desativados).</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Cookies Analíticos</h3>
                    <p className="text-sm">Utilizados para entender como os visitantes interagem com o site (Google Analytics).</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Cookies de Terceiros</h3>
                    <p className="text-sm">Stripe e outros serviços podem definir seus próprios cookies.</p>
                  </div>
                </div>

                <p className="text-sm">
                  Você pode gerenciar ou desativar cookies nas configurações do seu navegador. No entanto,
                  isso pode afetar a funcionalidade do site.
                </p>
              </div>
            </div>

            {/* 6. Direitos do Titular */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  6. Seus Direitos (LGPD)
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <p>De acordo com a LGPD, você tem os seguintes direitos sobre seus dados pessoais:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Confirmação e acesso:</strong> Saber se tratamos seus dados e solicitar uma cópia</li>
                  <li><strong>Correção:</strong> Solicitar a correção de dados incompletos, inexatos ou desatualizados</li>
                  <li><strong>Anonimização, bloqueio ou eliminação:</strong> Solicitar a exclusão de dados desnecessários ou tratados em desconformidade</li>
                  <li><strong>Portabilidade:</strong> Solicitar a transferência de seus dados para outro fornecedor</li>
                  <li><strong>Revogação do consentimento:</strong> Retirar seu consentimento a qualquer momento</li>
                  <li><strong>Informação sobre compartilhamento:</strong> Saber com quem compartilhamos seus dados</li>
                  <li><strong>Oposição:</strong> Se opor ao tratamento de dados em determinadas situações</li>
                </ul>
                <p className="mt-4">
                  Para exercer qualquer um desses direitos, entre em contato conosco pelo e-mail{' '}
                  <a href="mailto:ptcf1994@gmail.com" className="text-coral hover:underline font-semibold">
                    ptcf1994@gmail.com
                  </a>.
                </p>
              </div>
            </div>

            {/* 7. Segurança */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Lock className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  7. Segurança dos Dados
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <p>
                  Adotamos medidas técnicas e organizacionais para proteger seus dados pessoais contra
                  acesso não autorizado, perda, destruição ou alteração, incluindo:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Criptografia de dados em trânsito (HTTPS/SSL)</li>
                  <li>Armazenamento seguro em servidores protegidos</li>
                  <li>Controle de acesso restrito aos dados</li>
                  <li>Monitoramento de atividades suspeitas</li>
                </ul>
              </div>
            </div>

            {/* 8. Retenção */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  8. Retenção de Dados
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <p>
                  Mantemos seus dados pessoais apenas pelo tempo necessário para cumprir as finalidades
                  descritas nesta política, ou conforme exigido por lei:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Dados de contato: até que você solicite a exclusão</li>
                  <li>Dados de pagamento: 5 anos (conforme legislação fiscal)</li>
                  <li>Dados de navegação (Analytics): 26 meses (padrão do Google Analytics)</li>
                </ul>
              </div>
            </div>

            {/* 9. Alterações */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-coral" />
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  9. Alterações nesta Política
                </h2>
              </div>
              <div className="font-body text-charcoal/80 space-y-3">
                <p>
                  Podemos atualizar esta Política de Privacidade periodicamente. Recomendamos que você
                  revise esta página regularmente para se manter informado sobre como protegemos seus dados.
                </p>
                <p>
                  A data da última atualização está indicada no topo desta página.
                </p>
              </div>
            </div>

            {/* 10. Contato */}
            <div className="bg-coral/10 p-6 rounded-lg border-l-4 border-coral">
              <div className="flex items-center gap-3 mb-3">
                <Mail className="w-6 h-6 text-coral" />
                <h2 className="font-display text-xl font-bold text-charcoal">
                  Dúvidas ou Solicitações?
                </h2>
              </div>
              <p className="font-body text-charcoal/80 mb-3">
                Se você tiver dúvidas sobre esta Política de Privacidade ou quiser exercer seus direitos,
                entre em contato:
              </p>
              <div className="font-body text-charcoal space-y-1">
                <p><strong>E-mail:</strong> <a href="mailto:ptcf1994@gmail.com" className="text-coral hover:underline">ptcf1994@gmail.com</a></p>
                <p><strong>Telefone:</strong> <a href="tel:+5562996869970" className="text-coral hover:underline">(62) 99686-9970</a></p>
                <p><strong>WhatsApp:</strong> <a href="https://wa.me/5562996869970" target="_blank" rel="noopener noreferrer" className="text-coral hover:underline">(62) 99686-9970</a></p>
              </div>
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
