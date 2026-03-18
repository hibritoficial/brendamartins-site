'use client';

import { Phone, Mail, MapPin, Send } from 'lucide-react';

const contactInfo = [
  { icon: Phone, label: 'WhatsApp', value: '(84) 99120-6808' },
  { icon: Mail, label: 'E-mail', value: 'contato@brendamartins.adv.br' },
  { icon: MapPin, label: 'Endereco', value: 'Rua Cel. Joaquim Correia, 2119, Lagoa Nova, Natal-RN' },
];

export default function Contact() {
  return (
    <section id="contato" className="py-24 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-gold-600/40" />
            <span className="text-gold-500 text-sm tracking-widest uppercase font-medium">Contato</span>
            <div className="h-px w-12 bg-gold-600/40" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            Entre em <span className="text-gold-400 italic">Contato</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto">
            Estamos prontos para atende-lo. Preencha o formulario ou utilize um dos nossos canais.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((info) => (
              <div key={info.label} className="flex items-start gap-4 p-5 rounded-xl border border-dark-700/40 bg-dark-900/30">
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-600/20 flex items-center justify-center flex-shrink-0">
                  <info.icon size={18} className="text-gold-500" />
                </div>
                <div>
                  <div className="text-dark-500 text-xs mb-1">{info.label}</div>
                  <div className="text-white text-sm">{info.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-dark-400 text-xs mb-2 block">Nome completo</label>
                  <input
                    type="text"
                    placeholder="Seu nome"
                    className="w-full px-4 py-3 rounded-xl bg-dark-900/50 border border-dark-700/40 text-white placeholder:text-dark-600 focus:outline-none focus:border-gold-600/40 transition-colors duration-200 text-sm"
                  />
                </div>
                <div>
                  <label className="text-dark-400 text-xs mb-2 block">E-mail</label>
                  <input
                    type="email"
                    placeholder="seu@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-dark-900/50 border border-dark-700/40 text-white placeholder:text-dark-600 focus:outline-none focus:border-gold-600/40 transition-colors duration-200 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-dark-400 text-xs mb-2 block">Telefone</label>
                <input
                  type="tel"
                  placeholder="(00) 00000-0000"
                  className="w-full px-4 py-3 rounded-xl bg-dark-900/50 border border-dark-700/40 text-white placeholder:text-dark-600 focus:outline-none focus:border-gold-600/40 transition-colors duration-200 text-sm"
                />
              </div>
              <div>
                <label className="text-dark-400 text-xs mb-2 block">Mensagem</label>
                <textarea
                  rows={5}
                  placeholder="Descreva brevemente sua necessidade juridica..."
                  className="w-full px-4 py-3 rounded-xl bg-dark-900/50 border border-dark-700/40 text-white placeholder:text-dark-600 focus:outline-none focus:border-gold-600/40 transition-colors duration-200 text-sm resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl gradient-gold text-white font-medium hover:brightness-110 transition-all duration-200"
              >
                <Send size={18} />
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
