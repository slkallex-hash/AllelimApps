import React from 'react';
import { motion } from 'motion/react';
import { Download, Smartphone, Shield, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-deep-black">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-brand-primary/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-neon-purple/10 blur-[150px] rounded-full animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,242,255,0.03),transparent_70%)]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <h1 className="text-6xl md:text-9xl font-display font-extrabold text-white leading-[0.9] mb-10 tracking-tighter max-w-4xl">
            O futuro da sua <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-brand-primary to-neon-purple glow-text">vida digital</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 mb-14 max-w-2xl leading-relaxed font-light">
            Domine sua rotina com o <span className="text-white font-medium">AlleApp</span>. Tecnologia de ponta, design futurista e organização inteligente em um só lugar.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center w-full sm:w-auto">
            <button className="relative group px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-primary to-neon-purple rounded-2xl blur-md opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-center justify-center gap-3 bg-brand-primary text-white px-10 py-5 rounded-2xl shadow-2xl group-hover:scale-[1.02] transition-transform">
                <Download size={22} />
                Baixar AlleApp
              </div>
            </button>
            <button className="group flex items-center justify-center gap-3 bg-white/5 text-white border border-white/10 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all hover:border-neon-blue/50">
              <Smartphone size={22} className="group-hover:text-neon-blue transition-colors" />
              Ver Demo
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
