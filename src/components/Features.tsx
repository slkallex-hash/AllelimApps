import React from 'react';
import { motion } from 'motion/react';
import { Layout, RefreshCw, Activity, MousePointer2, ShieldCheck, Smartphone } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Layout size={32} />,
      title: "Interface Simples",
      description: "Design limpo e focado na experiência do usuário para facilitar o uso diário."
    },
    {
      icon: <RefreshCw size={32} />,
      title: "Atualizações Constantes",
      description: "Melhorias semanais baseadas no feedback dos nossos usuários."
    },
    {
      icon: <Activity size={32} />,
      title: "Alto Desempenho",
      description: "Otimizado para rodar de forma leve em qualquer dispositivo."
    },
    {
      icon: <MousePointer2 size={32} />,
      title: "Fácil de Usar",
      description: "Curva de aprendizado zero. Baixe e comece a usar em segundos."
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Segurança e Privacidade",
      description: "Seus dados são seus. Não vendemos informações para terceiros."
    },
    {
      icon: <Smartphone size={32} />,
      title: "Compatível com Android",
      description: "Suporte total para as versões mais recentes do sistema Android."
    }
  ];

  return (
    <section id="features" className="py-32 bg-deep-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <div className="inline-block px-4 py-1.5 rounded-lg bg-neon-purple/10 border border-neon-purple/20 text-neon-purple text-xs font-bold uppercase tracking-[0.2em] mb-6">
            Funcionalidades Avançadas
          </div>
          <h3 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-8 tracking-tighter">
            Tudo o que você precisa em um só <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-brand-primary">lugar</span>
          </h3>
          <p className="text-slate-400 text-xl font-light">
            Exploramos cada detalhe para entregar a melhor ferramenta de produtividade mobile do mercado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-[2.5rem] transition-all duration-500 group-hover:from-neon-blue/10" />
              <div className="relative bg-white/5 p-10 rounded-[2.5rem] border border-white/5 shadow-2xl hover:border-neon-blue/30 transition-all duration-500 glass-morphism h-full">
                <div className="w-16 h-16 rounded-2xl bg-white/5 text-neon-blue flex items-center justify-center mb-8 group-hover:bg-neon-blue group-hover:text-deep-black group-hover:shadow-[0_0_20px_rgba(0,242,255,0.4)] transition-all duration-500">
                  {React.cloneElement(feature.icon as React.ReactElement, { size: 32 })}
                </div>
                <h4 className="text-2xl font-display font-bold text-white mb-4 tracking-tight">{feature.title}</h4>
                <p className="text-slate-400 leading-relaxed font-light">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
