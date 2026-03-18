import { Globe, Award, Plane, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Globe,
    title: 'Atuacao Nacional',
    description: 'Presenca em todos os estados da Federacao com milhares de processos cadastrados.',
  },
  {
    icon: Award,
    title: 'Excelencia Tecnica',
    description: 'Solida formacao academica com especializacoes em Direito Civil, Processual e Empresarial.',
  },
  {
    icon: Plane,
    title: 'Projecao Internacional',
    description: 'Participacao em eventos e palestras em Dubai, Londres, Estados Unidos e grandes centros juridicos.',
  },
  {
    icon: ShieldCheck,
    title: 'Compromisso Etico',
    description: 'Conducao tecnica responsavel com seguranca juridica e planejamento processual.',
  },
];

export default function About() {
  return (
    <section id="sobre" className="py-24 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-dark-800">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=988"
                alt="Brenda Martins - Advogada"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Logo overlay */}
            <div className="absolute bottom-0 left-0 p-4">
              <div className="w-16 h-16 rounded-full border-2 border-gold-500 flex items-center justify-center bg-dark-900/90">
                <span className="font-serif text-gold-400 text-xl font-bold">BM</span>
              </div>
            </div>
            {/* Counter overlay */}
            <div className="absolute bottom-6 right-0 translate-x-4 px-8 py-5 rounded-2xl gradient-gold">
              <div className="text-white text-3xl font-bold">9.000<span className="text-sm align-top">+</span></div>
              <div className="text-white/80 text-sm">Clientes Atendidos</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-gold-500 text-sm tracking-widest uppercase font-medium">Sobre Nos</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-3 mb-6">
              Brenda Martins <span className="text-gold-400 italic">Advocacia</span>
            </h2>
            <p className="text-dark-300 leading-relaxed mb-4">
              Brenda Martins atua na defesa de pessoas fisicas ou juridicas acusadas de crimes, garantindo o devido processo legal e os direitos fundamentais.
            </p>
            <p className="text-dark-300 leading-relaxed mb-10">
              Com forte atuacao na fase investigativa e processual, ela elabora estrategias de defesa, participa de audiencias, atua no Tribunal do Juri e recorre a instancias superiores para assegurar penas justas ou absolvicao.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-600/20 flex items-center justify-center">
                    <feature.icon size={18} className="text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm mb-1">{feature.title}</h3>
                    <p className="text-dark-400 text-xs leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
