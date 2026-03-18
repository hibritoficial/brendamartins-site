import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Carlos Eduardo Silva',
    role: 'Empresario',
    initial: 'C',
    text: 'Abordagem estrategica e conhecimento tecnico foram fundamentais para o resultado positivo. Profissionalismo exemplar em cada etapa do processo.',
  },
  {
    name: 'Ana Paula Oliveira',
    role: 'Servidora Publica',
    initial: 'A',
    text: 'Atendimento excepcional e humanizado. Me senti segura em todas as etapas do processo. Recomendo para quem busca advocacia de qualidade.',
  },
  {
    name: 'Roberto Ferreira',
    role: 'Diretor Comercial',
    initial: 'R',
    text: 'A equipe e extremamente competente e comprometida. Resolveram minha questao trabalhista com agilidade e eficiencia.',
  },
  {
    name: 'Mariana Costa',
    role: 'Medica',
    initial: 'M',
    text: 'Profissionalismo e dedicacao incomparaveis. Possui um olhar estrategico que faz toda a diferenca. Resultado acima das expectativas.',
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-gold-600/40" />
            <span className="text-gold-500 text-sm tracking-widest uppercase font-medium">Depoimentos</span>
            <div className="h-px w-12 bg-gold-600/40" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            O Que Nossos Clientes <span className="text-gold-400 italic">Dizem</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto">
            A confianca de quem ja foi atendido e o nosso maior reconhecimento.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-8 rounded-2xl border border-dark-700/40 bg-dark-900/30 hover:border-gold-600/20 transition-colors duration-200"
            >
              <Quote size={32} className="text-gold-500/20 mb-4" />
              <p className="text-dark-300 leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center text-white font-semibold text-sm">
                    {t.initial}
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{t.name}</div>
                    <div className="text-dark-500 text-xs">{t.role}</div>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-gold-500 fill-gold-500" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
