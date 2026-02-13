/*
  DESIGN: Editorial Contemporâneo
  - Seção de preços com fundo creme
  - 3 pacotes: Essencial, Profissional (destaque), Premium
  - Cards com hover elevation
  - Payment links do Stripe + QR Code Pix dinâmico
*/
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Star, CreditCard, QrCode as QrCodeIcon, X, Copy, CheckCircle2, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useMemo, useCallback } from "react";
import { QRCodeSVG } from "qrcode.react";
import { generatePixPayload } from "@/lib/pix";
import { useLocation } from "wouter";
import {
  trackPricingClick,
  trackPaymentModalOpen,
  trackPaymentMethodSelect,
  trackStripePaymentLink,
  trackPixCopy,
  trackPixConfirm,
} from "@/lib/analytics";

const PIX_KEY = "39948154878";
const RECEIVER_NAME = "Pedro Tiago";
const RECEIVER_CITY = "Goiania";

interface PackageData {
  name: string;
  price: string;
  priceValue: number;
  pixPrice: number;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
  stripeLink: string;
}

const packages: PackageData[] = [
  {
    name: "Essencial",
    price: "R$ 497",
    priceValue: 497,
    pixPrice: 472.15,
    period: "/mês",
    description: "Ideal para quem está começando e precisa de presença digital consistente.",
    features: [
      "8 posts para redes sociais",
      "Design personalizado",
      "Copywriting estratégico",
      "1 revisão por post",
      "Entrega em 5 dias úteis",
      "Suporte por e-mail",
    ],
    highlighted: false,
    cta: "Começar Agora",
    stripeLink: "https://buy.stripe.com/test_8x2eVegjc8gv0SXcTx2ZO00",
  },
  {
    name: "Profissional",
    price: "R$ 997",
    priceValue: 997,
    pixPrice: 947.15,
    period: "/mês",
    description: "Para negócios que querem escalar sua comunicação com conteúdo diversificado.",
    features: [
      "15 posts para redes sociais",
      "1 apresentação profissional",
      "2 vídeos curtos com IA",
      "Design premium",
      "Copywriting avançado",
      "2 revisões por entrega",
      "Entrega em 3 dias úteis",
      "Suporte prioritário",
    ],
    highlighted: true,
    cta: "Escolher Profissional",
    stripeLink: "https://buy.stripe.com/test_aFaaEYaYS1S78lp6v92ZO01",
  },
  {
    name: "Premium",
    price: "R$ 1.997",
    priceValue: 1997,
    pixPrice: 1897.15,
    period: "/mês",
    description: "Solução completa para empresas que exigem excelência em todos os canais.",
    features: [
      "25 posts para redes sociais",
      "2 apresentações profissionais",
      "4 vídeos com IA",
      "1 relatório de mercado",
      "Criação/manutenção de site",
      "Design exclusivo",
      "Revisões ilimitadas",
      "Entrega expressa (48h)",
      "Gerente de conta dedicado",
    ],
    highlighted: false,
    cta: "Escolher Premium",
    stripeLink: "https://buy.stripe.com/test_eVqbJ24Au0O31X15r52ZO02",
  },
];

type ModalView = "options" | "pix";

function PaymentModal({
  pkg,
  onClose,
}: {
  pkg: PackageData;
  onClose: () => void;
}) {
  const [view, setView] = useState<ModalView>("options");
  const [copied, setCopied] = useState(false);
  const [, navigate] = useLocation();

  // Track modal open
  useState(() => {
    trackPaymentModalOpen(pkg.name);
  });

  const pixPayload = useMemo(
    () =>
      generatePixPayload({
        key: PIX_KEY,
        receiverName: RECEIVER_NAME,
        receiverCity: RECEIVER_CITY,
        amount: pkg.pixPrice,
        identifier: pkg.name.substring(0, 10).toUpperCase(),
        uniqueTransaction: true,
      }),
    [pkg.pixPrice, pkg.name]
  );

  const pixPriceFormatted = useMemo(
    () =>
      pkg.pixPrice.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),
    [pkg.pixPrice]
  );

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(pixPayload);
      setCopied(true);
      trackPixCopy(pkg.name, pkg.pixPrice);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = pixPayload;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      trackPixCopy(pkg.name, pkg.pixPrice);
      setTimeout(() => setCopied(false), 3000);
    }
  }, [pixPayload, pkg.name, pkg.pixPrice]);

  const handlePixDone = useCallback(() => {
    trackPixConfirm(pkg.name);
    onClose();
    navigate(`/obrigado?pacote=${encodeURIComponent(pkg.name)}&metodo=pix`);
  }, [onClose, navigate, pkg.name]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-sm shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-charcoal p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <h3 className="font-display text-xl font-bold">
            {view === "pix" ? "Pagar com Pix" : pkg.name}
          </h3>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="font-display text-3xl font-bold text-coral">
              {view === "pix" ? pixPriceFormatted : pkg.price}
            </span>
            <span className="font-body text-sm text-white/50">{pkg.period}</span>
          </div>
          {view === "pix" && (
            <span className="inline-block mt-2 font-body text-xs text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-sm">
              5% de desconto aplicado
            </span>
          )}
        </div>

        {/* Options View */}
        {view === "options" && (
          <div className="p-6 space-y-4">
            <p className="font-body text-sm text-charcoal/60 mb-4">
              Escolha a forma de pagamento:
            </p>

            {/* Stripe / Card */}
            <a
              href={`${pkg.stripeLink}?success_url=${encodeURIComponent(window.location.origin + "/obrigado?pacote=" + encodeURIComponent(pkg.name) + "&metodo=cartao")}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackPaymentMethodSelect("card", pkg.name);
                trackStripePaymentLink(pkg.name, pkg.priceValue);
              }}
              className="flex items-center gap-4 p-4 border border-charcoal/10 rounded-sm hover:border-coral/40 hover:bg-coral/[0.03] transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-sm bg-charcoal/5 flex items-center justify-center group-hover:bg-coral/10 transition-colors">
                <CreditCard className="w-6 h-6 text-charcoal/60 group-hover:text-coral transition-colors" />
              </div>
              <div className="flex-1">
                <p className="font-body text-sm font-semibold text-charcoal">
                  Cartão de Crédito / Débito
                </p>
                <p className="font-body text-xs text-charcoal/40">
                  Pagamento seguro via Stripe. Parcele em até 12x.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-charcoal/30 group-hover:text-coral group-hover:translate-x-1 transition-all" />
            </a>

            {/* Pix */}
            <button
              onClick={() => {
                trackPaymentMethodSelect("pix", pkg.name);
                setView("pix");
              }}
              className="flex items-center gap-4 p-4 border border-charcoal/10 rounded-sm hover:border-coral/40 hover:bg-coral/[0.03] transition-all duration-300 group w-full text-left"
            >
              <div className="w-12 h-12 rounded-sm bg-charcoal/5 flex items-center justify-center group-hover:bg-coral/10 transition-colors">
                <QrCodeIcon className="w-6 h-6 text-charcoal/60 group-hover:text-coral transition-colors" />
              </div>
              <div className="flex-1">
                <p className="font-body text-sm font-semibold text-charcoal">
                  Pix
                </p>
                <p className="font-body text-xs text-charcoal/40">
                  Pagamento instantâneo com{" "}
                  <span className="text-emerald-600 font-semibold">5% de desconto</span>.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-charcoal/30 group-hover:text-coral group-hover:translate-x-1 transition-all" />
            </button>

            <div className="flex items-center justify-center gap-2 pt-2">
              <ShieldCheck className="w-3.5 h-3.5 text-charcoal/25" />
              <p className="font-body text-xs text-charcoal/30">
                Pagamentos processados com segurança.
              </p>
            </div>
          </div>
        )}

        {/* Pix QR Code View */}
        {view === "pix" && (
          <div className="p-6">
            {/* Back button */}
            <button
              onClick={() => setView("options")}
              className="font-body text-xs text-charcoal/40 hover:text-coral transition-colors mb-5 flex items-center gap-1"
            >
              <ArrowRight className="w-3 h-3 rotate-180" />
              Voltar às opções
            </button>

            {/* QR Code */}
            <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-lg border-2 border-charcoal/5 shadow-sm">
                <QRCodeSVG
                  value={pixPayload}
                  size={200}
                  level="M"
                  bgColor="#FFFFFF"
                  fgColor="#1A1A2E"
                  includeMargin={false}
                />
              </div>

              <p className="font-body text-sm text-charcoal/60 mt-4 text-center">
                Escaneie o QR Code com o app do seu banco
              </p>

              {/* Beneficiary info */}
              <div className="w-full mt-4 bg-cream/80 rounded-sm p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="font-body text-xs text-charcoal/40">Beneficiário</span>
                  <span className="font-body text-xs font-semibold text-charcoal">{RECEIVER_NAME}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-body text-xs text-charcoal/40">Chave Pix (CPF)</span>
                  <span className="font-body text-xs font-semibold text-charcoal">
                    {PIX_KEY.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-body text-xs text-charcoal/40">Valor</span>
                  <span className="font-body text-xs font-semibold text-coral">{pixPriceFormatted}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-body text-xs text-charcoal/40">Pacote</span>
                  <span className="font-body text-xs font-semibold text-charcoal">{pkg.name}</span>
                </div>
              </div>

              {/* Divider */}
              <div className="w-full flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-charcoal/10" />
                <span className="font-body text-xs text-charcoal/30">ou</span>
                <div className="flex-1 h-px bg-charcoal/10" />
              </div>

              {/* Copy & Paste */}
              <button
                onClick={handleCopy}
                className={cn(
                  "w-full flex items-center justify-center gap-2 py-3 px-4 rounded-sm border transition-all duration-300 font-body text-sm font-medium",
                  copied
                    ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                    : "bg-charcoal/[0.03] border-charcoal/10 text-charcoal/70 hover:border-coral/40 hover:text-coral"
                )}
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Código copiado!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copiar Pix Copia e Cola
                  </>
                )}
              </button>

              {/* Confirm payment button */}
              <Button
                onClick={handlePixDone}
                className="w-full mt-4 bg-coral hover:bg-coral-light text-white font-body font-semibold py-6 rounded-sm shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Já fiz o pagamento
                <CheckCircle2 className="ml-2 w-4 h-4" />
              </Button>

              <p className="font-body text-[10px] text-charcoal/30 text-center mt-3 leading-relaxed">
                Após o pagamento, entraremos em contato em até 24h para confirmar e iniciar o seu projeto.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function Pricing() {
  const [selectedPkg, setSelectedPkg] = useState<PackageData | null>(null);

  return (
    <>
      <section id="pacotes" className="relative py-24 lg:py-32 bg-cream overflow-hidden">
        {/* Large section number */}
        <div className="absolute -top-8 -left-4 opacity-[0.03] select-none pointer-events-none">
          <span className="font-display text-[16rem] lg:text-[22rem] font-black leading-none text-charcoal">
            05
          </span>
        </div>

        <div className="container relative z-10">
          {/* Section Header */}
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
              <span className="font-body text-sm font-semibold text-coral uppercase tracking-[0.2em] mb-4 block">
                Pacotes e Preços
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight mb-6">
                Investimento que{" "}
                <span className="text-coral italic">se paga</span>
              </h2>
              <p className="font-body text-lg text-charcoal/60 leading-relaxed">
                Escolha o pacote ideal para o momento do seu negócio. Todos incluem qualidade profissional e atendimento personalizado.
              </p>
            </div>
          </AnimatedSection>

          {/* Pricing Cards */}
          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {packages.map((pkg, i) => (
              <AnimatedSection key={i} delay={i * 200}>
                <div
                  className={cn(
                    "relative rounded-sm overflow-hidden transition-all duration-500 h-full",
                    pkg.highlighted
                      ? "bg-charcoal text-white shadow-2xl lg:scale-105 lg:-my-4"
                      : "bg-white text-charcoal shadow-sm hover:shadow-xl"
                  )}
                >
                  {/* Popular badge */}
                  {pkg.highlighted && (
                    <div className="absolute top-0 right-0">
                      <div className="bg-coral text-white font-body text-xs font-semibold px-4 py-1.5 rounded-bl-sm flex items-center gap-1.5">
                        <Star className="w-3 h-3 fill-current" />
                        Mais Popular
                      </div>
                    </div>
                  )}

                  <div className="p-8 lg:p-10">
                    {/* Package name */}
                    <h3
                      className={cn(
                        "font-display text-xl font-bold mb-2",
                        pkg.highlighted ? "text-white" : "text-charcoal"
                      )}
                    >
                      {pkg.name}
                    </h3>
                    <p
                      className={cn(
                        "font-body text-sm mb-6 leading-relaxed",
                        pkg.highlighted ? "text-white/60" : "text-charcoal/50"
                      )}
                    >
                      {pkg.description}
                    </p>

                    {/* Price */}
                    <div className="flex items-baseline gap-1 mb-2">
                      <span
                        className={cn(
                          "font-display text-4xl lg:text-5xl font-bold",
                          pkg.highlighted ? "text-coral" : "text-charcoal"
                        )}
                      >
                        {pkg.price}
                      </span>
                      <span
                        className={cn(
                          "font-body text-sm",
                          pkg.highlighted ? "text-white/50" : "text-charcoal/40"
                        )}
                      >
                        {pkg.period}
                      </span>
                    </div>
                    <p className={cn(
                      "font-body text-xs mb-8",
                      pkg.highlighted ? "text-emerald-400" : "text-emerald-600"
                    )}>
                      ou{" "}
                      {pkg.pixPrice.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}{" "}
                      no Pix
                    </p>

                    {/* Divider */}
                    <div
                      className={cn(
                        "h-px mb-8",
                        pkg.highlighted ? "bg-white/10" : "bg-charcoal/10"
                      )}
                    />

                    {/* Features */}
                    <ul className="space-y-3 mb-10">
                      {pkg.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <Check className="w-4 h-4 mt-0.5 shrink-0 text-coral" />
                          <span
                            className={cn(
                              "font-body text-sm",
                              pkg.highlighted
                                ? "text-white/80"
                                : "text-charcoal/70"
                            )}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA - opens payment modal */}
                    <Button
                      onClick={() => {
                        trackPricingClick(pkg.name, pkg.priceValue);
                        setSelectedPkg(pkg);
                      }}
                      className={cn(
                        "w-full font-body font-semibold py-6 rounded-sm transition-all duration-300 group",
                        pkg.highlighted
                          ? "bg-coral hover:bg-coral-light text-white shadow-lg hover:shadow-xl"
                          : "bg-charcoal hover:bg-charcoal-light text-white"
                      )}
                    >
                      {pkg.cta}
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>

                    {/* Payment methods hint */}
                    <div className="flex items-center justify-center gap-3 mt-4">
                      <div className="flex items-center gap-1.5">
                        <CreditCard className={cn("w-3.5 h-3.5", pkg.highlighted ? "text-white/30" : "text-charcoal/25")} />
                        <span className={cn("font-body text-[10px]", pkg.highlighted ? "text-white/30" : "text-charcoal/25")}>
                          Cartão
                        </span>
                      </div>
                      <div className={cn("w-px h-3", pkg.highlighted ? "bg-white/15" : "bg-charcoal/10")} />
                      <div className="flex items-center gap-1.5">
                        <QrCodeIcon className={cn("w-3.5 h-3.5", pkg.highlighted ? "text-white/30" : "text-charcoal/25")} />
                        <span className={cn("font-body text-[10px]", pkg.highlighted ? "text-white/30" : "text-charcoal/25")}>
                          Pix (-5%)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Bottom note */}
          <AnimatedSection delay={600}>
            <p className="text-center font-body text-sm text-charcoal/40 mt-12">
              Precisa de algo personalizado? Entre em contato para um orçamento sob medida.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Payment Modal */}
      {selectedPkg && (
        <PaymentModal pkg={selectedPkg} onClose={() => setSelectedPkg(null)} />
      )}
    </>
  );
}
