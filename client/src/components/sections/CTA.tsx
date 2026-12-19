import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Mail, MessageCircle, Phone, Users, Zap } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";

export function CTASection() {
  return (
    <section className="section-pad bg-gradient-to-br from-[#10152d] via-[#1a1f3a] to-[#2d1b4e] text-white">
      <div className="container">
        <Reveal className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="section-title section-title-light mt-4">
            Pronto para transformar<br />
            <span>seu negócio?</span>
          </h2>
          <p className="section-lead section-lead-light mt-6 max-w-2xl mx-auto">
            Vamos criar soluções digitais que impulsionam resultados e posicionam sua marca à frente da concorrência.
          </p>
        </Reveal>
        <Reveal className="mt-14 grid gap-6 lg:grid-cols-2 max-w-4xl mx-auto">
          <Card className="glass-card border border-white/10 bg-white/10">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <MessageCircle className="w-8 h-8 text-[#00d9ff]" />
                <CardTitle className="text-2xl text-white">Fale Conosco</CardTitle>
              </div>
              <CardDescription className="text-white/60 text-base">
                Tire suas dúvidas e descubra como podemos ajudar seu negócio a crescer.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <a href="https://wa.me/244973929712" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white hover:text-[#00d9ff] transition-colors">
                <Phone className="w-5 h-5" />
                <span>WhatsApp: +244 973 929 712</span>
              </a>
              <a href="mailto:morasiodigital@gmail.com" className="flex items-center gap-3 text-white hover:text-[#00d9ff] transition-colors">
                <Mail className="w-5 h-5" />
                <span>morasiodigital@gmail.com</span>
              </a>
            </CardContent>
          </Card>
          <Card className="glass-card border border-white/10 bg-white/10">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-8 h-8 text-[#7c3aed]" />
                <CardTitle className="text-2xl text-white">Envie sua Mensagem</CardTitle>
              </div>
              <CardDescription className="text-white/60 text-base">
                Preencha o formulário e retornaremos em até 24h úteis.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}