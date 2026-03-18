import { Scale, Gavel, Briefcase, Building2, ShoppingBag, Heart, FileText, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Gavel,
    title: 'Direito Criminal',
    description: 'Nossa especialidade. Defesa tecnica e estrategica em processos criminais, inqueritos policiais, audiencias de custodia, tribunal do juri, habeas corpus e recursos em todas as instancias.',
    location: 'Atendimento exclusivo em Natal/RN',
    featured: true,
  },
  {
    icon: Scale,
    title: 'Direito Civel',
    description: 'Assessoria completa em questoes civeis, incluindo contratos, responsabilidade civil, indenizacoes e acoes de cobranca.',
    location: 'Atendimento em todo o Brasil',
  },
  {
    icon: Briefcase,
    title: 'Direito Trabalhista',
    description: 'Defesa qualificada em reclamacoes trabalhistas, rescisoes, direitos do empregado e compliance trabalhista.',
    location: 'Atendimento em todo o Brasil',
  },
  {
    icon: Building2,
    title: 'Direito Empresarial',
    description: 'Consultoria estrategica para empresas, constituicao societaria, fusoes, aquisicoes e contratos empresariais.',
    location: 'Atendimento em todo o Brasil',
  },
  {
    icon: ShoppingBag,
    title: 'Direito do Consumidor',
    description: 'Protecao integral dos direitos do consumidor, vicios de produto, praticas abusivas e relacoes de consumo.',
    location: 'Atendimento em todo o Brasil',
  },
  {
    icon: Heart,
    title: 'Direito de Familia',
    description: 'Atuacao sensivel e estrategica em divorcios, guarda, pensao alimenticia e inventarios.',
    location: 'Atendimento em todo o Brasil',
  },
  {
    icon: FileText,
    title: 'Consultoria Juridica',
    description: 'Analise preventiva de riscos, elaboracao de pareceres, due diligence e planejamento juridico estrategico.',
    location: 'Atendimento em todo o Brasil',
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-dark-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-gold-600/40" />
            <span className="text-gold-500 text-sm tracking-widest uppercase font-medium">Areas de Atuacao</span>
            <div className="h-px w-12 bg-gold-600/40" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            Defesa <span className="text-gold-400 italic">Criminal</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto">
            Especialistas em defesa criminal com atuacao complementar em diversas areas do Direito para sua protecao integral.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className={`group p-6 rounded-2xl border transition-colors duration-200 ${
                service.featured
                  ? 'border-gold-600/30 bg-gold-500/5 lg:col-span-1'
                  : 'border-dark-700/40 bg-dark-900/50 hover:border-gold-600/20'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                service.featured ? 'gradient-gold' : 'bg-gold-500/10 border border-gold-600/20'
              }`}>
                <service.icon size={22} className={service.featured ? 'text-white' : 'text-gold-500'} />
              </div>
              <h3 className="text-white font-semibold text-lg mb-3">{service.title}</h3>
              <p className="text-dark-400 text-sm leading-relaxed mb-4">{service.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-gold-600 text-xs">{service.location}</span>
                <button className="text-gold-500 hover:text-gold-400 transition-colors duration-200 flex items-center gap-1 text-sm">
                  Saiba mais <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
