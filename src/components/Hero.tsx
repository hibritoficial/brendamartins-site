'use client';

import { ArrowRight, Users, Scale, MapPin } from 'lucide-react';

const stats = [
  { icon: Users, value: '9.000', suffix: '+', label: 'Clientes Defendidos' },
  { icon: Scale, value: '15', suffix: '+', label: 'Anos em Defesa Criminal' },
  { icon: MapPin, value: '50', suffix: '+', label: 'Cidades Atendidas' },
];

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1589994965851-a8f479c573a9?q=80&w=2070')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/95 via-dark-950/70 to-dark-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-600/40 bg-dark-900/50 backdrop-blur-sm mb-8">
            <span className="text-gold-400 text-xs tracking-widest uppercase font-medium">
              Advocacia Criminal &middot; OAB/RN 7174
            </span>
          </div>

          {/* Title */}
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
            Defesa Criminal{' '}
            <span className="text-gold-400 italic">Estrategica</span>{' '}
            <span className="text-dark-300">e Tecnica</span>
          </h1>

          {/* Subtitle */}
          <p className="text-dark-300 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl">
            Atuacao especializada em defesa criminal com estrategia tecnica rigorosa — inqueritos policiais, audiencias de custodia, tribunal do juri e recursos.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-16">
            <a
              href="#contato"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full gradient-gold text-white font-medium hover:brightness-110 transition-all duration-200"
            >
              Solicite uma Consulta
              <ArrowRight size={18} />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-dark-400/40 text-dark-200 hover:border-gold-500/40 hover:text-gold-400 transition-colors duration-200"
            >
              Conheca Nossos Servicos
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 sm:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-gold-600/30 flex items-center justify-center">
                  <stat.icon size={18} className="text-gold-500" />
                </div>
                <div>
                  <div className="text-white text-2xl font-bold">
                    {stat.value}
                    <span className="text-gold-400">{stat.suffix}</span>
                  </div>
                  <div className="text-dark-400 text-xs">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 rounded-full border-2 border-gold-600/40 flex items-start justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-gold-500 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
