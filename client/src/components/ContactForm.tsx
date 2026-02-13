/*
  DESIGN: Editorial Contemporâneo
  - Formulário de contato com fundo creme
  - Layout split: info à esquerda, form à direita
  - Inputs estilizados com bordas sutis
  - CTA coral vibrante
*/
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, MapPin, Phone, Send, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { trackContactFormSubmit } from "@/lib/analytics";

const serviceOptions = [
  "Posts para Redes Sociais",
  "Apresentações Profissionais",
  "Vídeos com IA",
  "Relatórios e Pesquisas",
  "Criação de Sites",
  "Pacote Personalizado",
];

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      trackContactFormSubmit();
      toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
      setIsSubmitting(false);
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contato" className="relative py-24 lg:py-32 bg-cream overflow-hidden">
      {/* Large section number */}
      <div className="absolute -top-8 right-4 lg:right-16 opacity-[0.03] select-none pointer-events-none">
        <span className="font-display text-[16rem] lg:text-[22rem] font-black leading-none text-charcoal">
          07
        </span>
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left: Info */}
          <div className="lg:col-span-2">
            <AnimatedSection direction="left">
              <span className="font-body text-sm font-semibold text-coral uppercase tracking-[0.2em] mb-4 block">
                Fale Conosco
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight mb-6">
                Vamos criar algo{" "}
                <span className="text-coral italic">incrível</span> juntos?
              </h2>
              <p className="font-body text-charcoal/60 leading-relaxed mb-10">
                Preencha o formulário ao lado ou entre em contato diretamente.
                Respondemos em até 24 horas.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-coral/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-coral" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-charcoal">E-mail</p>
                    <p className="font-body text-sm text-charcoal/60">ptcf1994@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-coral/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-coral" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-charcoal">WhatsApp</p>
                    <p className="font-body text-sm text-charcoal/60">(62) 99686-9970</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-coral/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-coral" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-charcoal">Horário</p>
                    <p className="font-body text-sm text-charcoal/60">Seg a Sex, 9h às 18h</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-coral/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-coral" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-charcoal">Localização</p>
                    <p className="font-body text-sm text-charcoal/60">Atendimento 100% remoto</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <AnimatedSection direction="right">
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-sm shadow-lg p-8 lg:p-10"
              >
                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="font-body text-sm font-medium text-charcoal mb-2 block">
                      Nome completo *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Seu nome"
                      className="w-full font-body text-sm px-4 py-3 border border-charcoal/10 rounded-sm bg-cream/50 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-coral focus:ring-1 focus:ring-coral/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="font-body text-sm font-medium text-charcoal mb-2 block">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="seu@email.com"
                      className="w-full font-body text-sm px-4 py-3 border border-charcoal/10 rounded-sm bg-cream/50 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-coral focus:ring-1 focus:ring-coral/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="font-body text-sm font-medium text-charcoal mb-2 block">
                      WhatsApp
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(00) 00000-0000"
                      className="w-full font-body text-sm px-4 py-3 border border-charcoal/10 rounded-sm bg-cream/50 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-coral focus:ring-1 focus:ring-coral/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="font-body text-sm font-medium text-charcoal mb-2 block">
                      Serviço de interesse *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full font-body text-sm px-4 py-3 border border-charcoal/10 rounded-sm bg-cream/50 text-charcoal focus:outline-none focus:border-coral focus:ring-1 focus:ring-coral/20 transition-all appearance-none"
                    >
                      <option value="" disabled>
                        Selecione um serviço
                      </option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="font-body text-sm font-medium text-charcoal mb-2 block">
                    Mensagem *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Conte-nos sobre seu projeto, objetivos e prazos..."
                    className="w-full font-body text-sm px-4 py-3 border border-charcoal/10 rounded-sm bg-cream/50 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-coral focus:ring-1 focus:ring-coral/20 transition-all resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-coral hover:bg-coral-light text-white font-body font-semibold py-6 rounded-sm shadow-lg hover:shadow-xl transition-all duration-300 group disabled:opacity-60"
                >
                  {isSubmitting ? (
                    "Enviando..."
                  ) : (
                    <>
                      Enviar Mensagem
                      <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
