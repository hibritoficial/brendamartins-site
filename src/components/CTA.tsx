import { Phone, ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 gradient-gold relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white/20 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-white/20 translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
          Precisa de Defesa Criminal?
        </h2>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white/90 mb-6 italic">
          Fale Com Quem Entende
        </h3>
        <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
          Nao espere para garantir sua defesa. Entre em contato agora e agende uma consulta com nossa equipe especializada em Direito Criminal.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://wa.me/5584991206808"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/20 border border-white/30 text-white font-medium hover:bg-white/30 transition-colors duration-200 backdrop-blur-sm"
          >
            <Phone size={18} />
            Fale pelo WhatsApp
          </a>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/30 text-white font-medium hover:bg-white/10 transition-colors duration-200"
          >
            Envie uma Mensagem
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
