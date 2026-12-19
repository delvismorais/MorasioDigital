"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const subjects = [
  { value: "geral", label: "Informações Gerais" },
  { value: "orcamento", label: "Solicitar Orçamento" },
  { value: "parceria", label: "Parcerias" },
  { value: "suporte", label: "Suporte Técnico" },
  { value: "imprensa", label: "Imprensa" },
  { value: "outro", label: "Outro" },
];

export function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    subject: "geral",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Erro ao enviar mensagem");
      }

      toast.success("Mensagem enviada!", {
        description: "Nossa equipe entrará em contato em breve.",
      });

      setFormData({ name: "", email: "", phone: "", subject: "geral", message: "" });
    } catch (error) {
      toast.error("Erro ao enviar", {
        description: error instanceof Error ? error.message : "Tente novamente mais tarde",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-slate-700">
            Nome completo *
          </label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Seu nome"
            required
            disabled={isLoading}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email *
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="seu@email.com"
            required
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-medium text-slate-700">
            Telefone/WhatsApp
          </label>
          <Input
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+244 9XX XXX XXX"
            disabled={isLoading}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="subject" className="text-sm font-medium text-slate-700">
            Assunto *
          </label>
          <Select value={formData.subject} onValueChange={(value) => setFormData((prev) => ({ ...prev, subject: value }))} disabled={isLoading}>
            <SelectTrigger id="subject" name="subject">
              <SelectValue placeholder="Selecione um assunto" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium text-slate-700">
          Mensagem *
        </label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Descreva sua necessidade, projeto ou dúvida..."
          rows={5}
          required
          disabled={isLoading}
        />
      </div>

      <Button type="submit" className="w-full md:w-auto btn-primary h-12 px-8" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            Enviar mensagem
            <CheckCircle2 className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>

      <p className="text-xs text-slate-500 text-center">
        Ao enviar, você concorda com nossa Política de Privacidade.
      </p>
    </form>
  );
}