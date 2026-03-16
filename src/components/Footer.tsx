import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Facebook, Twitter, Instagram, Github } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-deep-black text-white pt-32 pb-12 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-8 group">
              <div className="w-12 h-12 bg-gradient-to-br from-brand-primary to-neon-purple rounded-xl flex items-center justify-center text-white shadow-[0_0_15px_rgba(59,130,246,0.3)] group-hover:rotate-12 transition-all duration-500">
                <Download size={28} />
              </div>
              <span className="text-3xl font-display font-bold tracking-tighter">AlleApp</span>
            </Link>
            <p className="text-slate-500 leading-relaxed mb-10 font-light text-lg">
              A ferramenta definitiva para quem busca praticidade e organização em um só lugar. Simples, rápido e eficiente.
            </p>
            <div className="flex items-center gap-5">
              {[Facebook, Twitter, Instagram, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-neon-blue hover:text-deep-black hover:border-neon-blue transition-all duration-300 shadow-lg">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-display font-bold mb-8 text-white tracking-tight">Navegação</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#home" className="hover:text-neon-blue transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-neon-blue opacity-0 group-hover:opacity-100 transition-opacity" /> Home</a></li>
              <li><a href="#about" className="hover:text-neon-blue transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-neon-blue opacity-0 group-hover:opacity-100 transition-opacity" /> Sobre</a></li>
              <li><a href="#features" className="hover:text-neon-blue transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-neon-blue opacity-0 group-hover:opacity-100 transition-opacity" /> Funcionalidades</a></li>
              <li><a href="#gallery" className="hover:text-neon-blue transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-neon-blue opacity-0 group-hover:opacity-100 transition-opacity" /> Galeria</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-display font-bold mb-8 text-white tracking-tight">Legal & Suporte</h4>
            <ul className="space-y-4 text-slate-500">
              <li><Link to="/privacidade" className="hover:text-neon-blue transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-neon-blue opacity-0 group-hover:opacity-100 transition-opacity" /> Privacidade</Link></li>
              <li><Link to="/termos" className="hover:text-neon-blue transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-neon-blue opacity-0 group-hover:opacity-100 transition-opacity" /> Termos de Uso</Link></li>
              <li><a href="#faq" className="hover:text-neon-blue transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-neon-blue opacity-0 group-hover:opacity-100 transition-opacity" /> FAQ</a></li>
              <li><a href="#contact" className="hover:text-neon-blue transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-neon-blue opacity-0 group-hover:opacity-100 transition-opacity" /> Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-display font-bold mb-8 text-white tracking-tight">Download</h4>
            <p className="text-slate-500 mb-8 font-light">Disponível para todos os seus dispositivos digitais.</p>
            <div className="space-y-4">
              <button className="w-full group relative overflow-hidden bg-white/5 border border-white/10 text-white px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:border-neon-blue/50 transition-all duration-300">
                <div className="absolute inset-0 bg-neon-blue/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-7 relative z-10" referrerPolicy="no-referrer" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-600 text-sm">
          <p>© {currentYear} AlleApp. Todos os direitos reservados.</p>
          <div className="flex items-center gap-8">
            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" /> Servidores Online</span>
            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-neon-blue shadow-[0_0_8px_#00f2ff]" /> Versão 2.4.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
