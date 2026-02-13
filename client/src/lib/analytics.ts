/**
 * Google Analytics 4 - Rastreamento de Eventos
 * 
 * Centraliza todos os eventos de rastreamento do site.
 * Usa gtag('event', ...) para enviar eventos ao GA4.
 * 
 * INSTRUÇÕES: Substitua 'G-XXXXXXXXXX' no index.html pelo seu ID de medição real.
 */

// Helper para verificar se gtag está disponível
function gtag(...args: any[]) {
  if (typeof (window as any).gtag === "function") {
    (window as any).gtag(...args);
  }
}

// ==========================================
// CTA Events
// ==========================================

/** Clique no botão "Começar Agora" do Hero */
export function trackHeroCTA() {
  gtag("event", "cta_click", {
    event_category: "CTA",
    event_label: "Hero - Começar Agora",
    value: 1,
  });
}

/** Clique no botão "Ver Serviços" do Hero */
export function trackHeroViewServices() {
  gtag("event", "cta_click", {
    event_category: "CTA",
    event_label: "Hero - Ver Serviços",
    value: 1,
  });
}

/** Clique no botão "Solicitar Orçamento" da Navbar */
export function trackNavbarCTA() {
  gtag("event", "cta_click", {
    event_category: "CTA",
    event_label: "Navbar - Solicitar Orçamento",
    value: 1,
  });
}

/** Clique no CTA Banner */
export function trackCTABanner() {
  gtag("event", "cta_click", {
    event_category: "CTA",
    event_label: "CTA Banner - Começar Agora",
    value: 1,
  });
}

// ==========================================
// Pricing / Payment Events
// ==========================================

/** Clique no botão "Começar Agora" de um pacote */
export function trackPricingClick(packageName: string, price: number) {
  gtag("event", "begin_checkout", {
    event_category: "Pricing",
    event_label: `Pacote ${packageName}`,
    value: price,
    currency: "BRL",
  });
}

/** Abertura do modal de pagamento */
export function trackPaymentModalOpen(packageName: string) {
  gtag("event", "payment_modal_open", {
    event_category: "Payment",
    event_label: `Modal - ${packageName}`,
    value: 1,
  });
}

/** Seleção do método de pagamento (Cartão ou Pix) */
export function trackPaymentMethodSelect(method: "card" | "pix", packageName: string) {
  gtag("event", "payment_method_select", {
    event_category: "Payment",
    event_label: `${method === "card" ? "Cartão" : "Pix"} - ${packageName}`,
    value: 1,
  });
}

/** Clique no payment link do Stripe */
export function trackStripePaymentLink(packageName: string, price: number) {
  gtag("event", "purchase_click", {
    event_category: "Payment",
    event_label: `Stripe - ${packageName}`,
    value: price,
    currency: "BRL",
  });
}

/** Cópia do código Pix */
export function trackPixCopy(packageName: string, price: number) {
  gtag("event", "pix_copy", {
    event_category: "Payment",
    event_label: `Pix Copiado - ${packageName}`,
    value: price,
    currency: "BRL",
  });
}

/** Confirmação de pagamento Pix */
export function trackPixConfirm(packageName: string) {
  gtag("event", "pix_confirm", {
    event_category: "Payment",
    event_label: `Pix Confirmado - ${packageName}`,
    value: 1,
  });
}

// ==========================================
// WhatsApp Events
// ==========================================

/** Clique no botão flutuante do WhatsApp */
export function trackWhatsAppClick() {
  gtag("event", "whatsapp_click", {
    event_category: "Contact",
    event_label: "Botão Flutuante WhatsApp",
    value: 1,
  });
}

/** Clique no WhatsApp da FAQ */
export function trackWhatsAppFAQ() {
  gtag("event", "whatsapp_click", {
    event_category: "Contact",
    event_label: "FAQ - WhatsApp",
    value: 1,
  });
}

// ==========================================
// Contact Form Events
// ==========================================

/** Envio do formulário de contato */
export function trackContactFormSubmit() {
  gtag("event", "generate_lead", {
    event_category: "Contact",
    event_label: "Formulário de Contato Enviado",
    value: 1,
  });
}

// ==========================================
// Navigation Events
// ==========================================

/** Clique em item do portfólio */
export function trackPortfolioClick(projectName: string) {
  gtag("event", "portfolio_click", {
    event_category: "Engagement",
    event_label: `Portfólio - ${projectName}`,
    value: 1,
  });
}

/** Abertura de item do FAQ */
export function trackFAQOpen(question: string) {
  gtag("event", "faq_open", {
    event_category: "Engagement",
    event_label: `FAQ - ${question}`,
    value: 1,
  });
}
