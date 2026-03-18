import { Phone, Mail, MapPin, Instagram } from 'lucide-react';

const quickLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Servicos', href: '#servicos' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
];

export default function Footer() {
  return (
    <footer className="border-t border-dark-700/30 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full border-2 border-gold-500 flex items-center justify-center bg-dark-900/80">
                <span className="font-serif text-gold-400 text-lg font-bold">BM</span>
              </div>
              <div>
                <div className="font-serif text-gold-400 text-lg font-semibold">Brenda Martins</div>
                <div className="text-dark-500 text-xs">Advocacia</div>
              </div>
            </div>
            <p className="text-dark-400 text-sm leading-relaxed mb-4">
              Escritorio de perfil estrategico com presenca institucional solida, compromisso etico e conducao tecnica responsavel. Seguranca juridica, planejamento processual e defesa qualificada.
            </p>
            <p className="text-dark-600 text-xs">OAB/RN 7174</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Links Rapidos</h3>
            <nav className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-dark-400 hover:text-gold-400 transition-colors duration-200 text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contato</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-gold-500" />
                <span className="text-dark-400 text-sm">(84) 99120-6808</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-gold-500" />
                <span className="text-dark-400 text-sm">contato@brendamartins.adv.br</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-gold-500 mt-0.5" />
                <span className="text-dark-400 text-sm">Rua Cel. Joaquim Correia, 2119, Lagoa Nova, Natal-RN</span>
              </div>
              <div className="flex items-center gap-3">
                <Instagram size={16} className="text-gold-500" />
                <span className="text-dark-400 text-sm">@brendamartins_adv</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dark-700/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-600 text-xs">
            &copy; 2026 Brenda Martins Advocacia. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
