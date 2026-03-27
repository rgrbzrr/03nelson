"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, BadgeCheck, MessageCircle, FileText, ChevronRight, CheckCircle2 } from "lucide-react";

const WHATSAPP_NUMBER = "5511947234765";
const CONTADOR_NOME = "Nelson Bezerra";
const ANO_EXERCICIO = "2026";

const fieldClass =
  "w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-[15px] outline-none transition focus:border-black/30 focus:ring-4 focus:ring-black/5";

export default function SiteIRNelson() {
  const [form, setForm] = useState({
    nome: "",
    cidade: "",
    whatsapp: "",
    email: "",
    tipo: "Declaração pela primeira vez",
    anoBase: "2025",
    teveRenda: "Sim",
    teveMeiOuPJ: "Não",
    dependentes: "Não",
    investimentos: "Não",
    bens: "Não",
    despesasMedicas: "Não",
    despesasEducacao: "Não",
    declarouAntes: "Sim",
    observacoes: "",
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const whatsappText = useMemo(() => {
    const lines = [
      `Olá, ${CONTADOR_NOME}. Vim pelo seu link sobre Imposto de Renda e gostaria de atendimento.`,
      "",
      `Nome: ${form.nome || "-"}`,
      `Cidade: ${form.cidade || "-"}`,
      `WhatsApp: ${form.whatsapp || "-"}`,
      `E-mail: ${form.email || "-"}`,
      `Tipo de atendimento: ${form.tipo || "-"}`,
      `Ano-base: ${form.anoBase || "-"}`,
      `Teve rendimentos tributáveis? ${form.teveRenda || "-"}`,
      `Teve MEI, PJ ou atividade autônoma? ${form.teveMeiOuPJ || "-"}`,
      `Tem dependentes? ${form.dependentes || "-"}`,
      `Teve investimentos? ${form.investimentos || "-"}`,
      `Possui imóvel, veículo ou outros bens relevantes? ${form.bens || "-"}`,
      `Teve despesas médicas? ${form.despesasMedicas || "-"}`,
      `Teve despesas com educação? ${form.despesasEducacao || "-"}`,
      `Já declarou antes? ${form.declarouAntes || "-"}`,
      `Observações: ${form.observacoes || "-"}`,
      "",
      "Pode me orientar sobre os próximos passos?",
    ];

    return encodeURIComponent(lines.join("\n"));
  }, [form]);

  const whatsappHref = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${whatsappText}`;

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f7f5f0_0%,#f3efe7_45%,#ffffff_100%)] text-neutral-900">
      <section className="mx-auto max-w-md px-4 pb-16 pt-5 sm:max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="overflow-hidden rounded-[28px] border border-black/8 bg-white/85 shadow-[0_20px_60px_rgba(0,0,0,0.08)] backdrop-blur"
        >
          <div className="border-b border-black/6 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.06),_transparent_35%),linear-gradient(135deg,#0f172a_0%,#1e293b_55%,#475569_100%)] px-6 py-12 text-white">
            <div className="mb-6 flex flex-col items-center text-center">
              <div className="rounded-full border border-[#d4b06a]/35 bg-white/5 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.28em] text-white/78 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
                Nelson Bezerra
              </div>

              <div className="relative mt-5 flex h-36 w-36 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-[#d4b06a]/45 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.12),rgba(255,255,255,0.02)_45%,transparent_70%)] shadow-[0_18px_40px_rgba(0,0,0,0.25)]" />
                <div className="absolute inset-[10px] rounded-full border border-[#d4b06a]/25" />
                <div className="absolute left-[-68px] top-1/2 h-px w-16 bg-gradient-to-l from-[#d4b06a]/70 to-transparent" />
                <div className="absolute right-[-68px] top-1/2 h-px w-16 bg-gradient-to-r from-[#d4b06a]/70 to-transparent" />
                <div className="relative -mt-1 font-serif text-[58px] font-semibold tracking-[0.14em] text-[#f0d7a1] drop-shadow-[0_4px_16px_rgba(0,0,0,0.3)]">
                  NB
                </div>
              </div>

              <div className="mt-3 text-[12px] tracking-[0.24em] text-white/65">
                Assessoria para Imposto de Renda
              </div>
            </div>

            <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide">
              <ShieldCheck className="h-4 w-4" />
              Atendimento com confiança e discrição
            </div>

            <h1 className="mx-auto max-w-[320px] text-center text-[34px] font-semibold leading-[1.1] text-white">
              Imposto de Renda com atendimento humano e experiência de verdade
            </h1>

            <p className="mx-auto mt-4 max-w-[340px] text-center text-[15px] leading-6 text-white/80">
              {CONTADOR_NOME} atua há mais de 40 anos na área contábil, oferecendo um atendimento cuidadoso, ético e honesto para quem quer resolver o Imposto de Renda com segurança.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl border border-white/10 bg-white/8 p-3">
                <div className="text-xl font-semibold">+40 anos</div>
                <div className="mt-1 text-white/75">de experiência</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/8 p-3">
                <div className="text-xl font-semibold">Atendimento</div>
                <div className="mt-1 text-white/75">pelo WhatsApp</div>
              </div>
            </div>
          </div>

          <div className="px-5 py-6">
            <div className="grid gap-3">
              <TrustRow icon={<BadgeCheck className="h-4 w-4" />} text="Atendimento sério, claro e sem enrolação" />
              <TrustRow icon={<FileText className="h-4 w-4" />} text="Triagem inicial rápida para agilizar sua declaração" />
              <TrustRow icon={<MessageCircle className="h-4 w-4" />} text="Contato direto pelo WhatsApp, de forma prática" />
            </div>

            <div className="mt-6 rounded-[24px] bg-[#f7f5f0] p-4">
              <div className="text-sm font-semibold">Como funciona</div>
              <div className="mt-3 grid gap-3 text-sm text-neutral-700">
                <Step n="1" text="Você preenche as informações iniciais abaixo." />
                <Step n="2" text="O formulário já monta sua mensagem para o WhatsApp." />
                <Step n="3" text={`${CONTADOR_NOME} analisa seu caso e orienta os próximos passos.`} />
              </div>
            </div>

            <div className="mt-8">
              <div className="mb-3 text-lg font-semibold">Iniciar atendimento</div>
              <p className="mb-5 text-sm leading-6 text-neutral-600">
                Preencha o básico para adiantar a conversa sobre sua declaração de Imposto de Renda {ANO_EXERCICIO}.
              </p>

              <div className="grid gap-3">
                <input className={fieldClass} placeholder="Seu nome" value={form.nome} onChange={(e) => handleChange("nome", e.target.value)} />
                <input className={fieldClass} placeholder="Cidade" value={form.cidade} onChange={(e) => handleChange("cidade", e.target.value)} />
                <input className={fieldClass} placeholder="Seu WhatsApp" value={form.whatsapp} onChange={(e) => handleChange("whatsapp", e.target.value)} />
                <input className={fieldClass} placeholder="Seu e-mail (opcional)" value={form.email} onChange={(e) => handleChange("email", e.target.value)} />

                <SelectField
                  label="Tipo de atendimento"
                  value={form.tipo}
                  onChange={(v) => handleChange("tipo", v)}
                  options={[
                    "Declaração pela primeira vez",
                    "Declaração anual",
                    "Retificação",
                    "Tenho dúvidas e quero orientação",
                  ]}
                />

                <SelectField
                  label="Ano-base"
                  value={form.anoBase}
                  onChange={(v) => handleChange("anoBase", v)}
                  options={["2025", "2024", "Outro"]}
                />

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <SelectField label="Teve rendimentos?" value={form.teveRenda} onChange={(v) => handleChange("teveRenda", v)} options={["Sim", "Não", "Não sei"]} />
                  <SelectField label="Teve MEI, PJ ou autônomo?" value={form.teveMeiOuPJ} onChange={(v) => handleChange("teveMeiOuPJ", v)} options={["Sim", "Não", "Não sei"]} />
                  <SelectField label="Tem dependentes?" value={form.dependentes} onChange={(v) => handleChange("dependentes", v)} options={["Sim", "Não"]} />
                  <SelectField label="Teve investimentos?" value={form.investimentos} onChange={(v) => handleChange("investimentos", v)} options={["Sim", "Não", "Não sei"]} />
                  <SelectField label="Tem imóvel, carro ou outros bens?" value={form.bens} onChange={(v) => handleChange("bens", v)} options={["Sim", "Não"]} />
                  <SelectField label="Teve despesas médicas?" value={form.despesasMedicas} onChange={(v) => handleChange("despesasMedicas", v)} options={["Sim", "Não"]} />
                  <SelectField label="Teve despesas com educação?" value={form.despesasEducacao} onChange={(v) => handleChange("despesasEducacao", v)} options={["Sim", "Não"]} />
                  <SelectField label="Já declarou antes?" value={form.declarouAntes} onChange={(v) => handleChange("declarouAntes", v)} options={["Sim", "Não", "Não lembro"]} />
                </div>

                <textarea
                  className={`${fieldClass} min-h-[120px] resize-none`}
                  placeholder="Observações importantes (opcional)"
                  value={form.observacoes}
                  onChange={(e) => handleChange("observacoes", e.target.value)}
                />
              </div>

              <div className="sticky bottom-4 z-20 mt-5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#111827_0%,#1f2937_100%)] px-5 py-5 text-sm font-medium text-white shadow-[0_18px_35px_rgba(0,0,0,0.18)] transition hover:translate-y-[-1px] cursor-pointer"
                >
                  Enviar para o WhatsApp
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-3 text-center text-xs leading-5 text-neutral-500">
                Ao tocar no botão, sua mensagem será aberta no WhatsApp com as respostas preenchidas.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-5 rounded-[24px] border border-black/6 bg-white px-5 py-4 shadow-sm">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-neutral-900" />
            <p className="text-sm leading-6 text-neutral-600">
              Este layout foi pensado para funcionar muito bem no celular e passar uma imagem de confiança logo no primeiro contato.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function TrustRow({ icon, text }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-black/6 bg-white p-3 shadow-sm">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-900 text-white">{icon}</div>
      <div className="text-sm text-neutral-700">{text}</div>
    </div>
  );
}

function Step({ n, text }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-white px-3 py-3">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-white">
        {n}
      </div>
      <div className="pt-0.5 leading-5">{text}</div>
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <label className="block">
      <div className="mb-2 px-1 text-sm font-medium text-neutral-700">{label}</div>
      <select className={fieldClass} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
