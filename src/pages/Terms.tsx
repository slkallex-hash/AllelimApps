import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'motion/react';

export default function Terms() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="prose prose-slate max-w-none"
          >
            <h1 className="text-4xl font-bold text-brand-dark mb-8">Termos de Uso</h1>
            
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-dark mb-4">1. Regras de Uso do Aplicativo</h2>
              <p className="text-slate-600 leading-relaxed">
                Ao utilizar o AlleApp, você concorda em cumprir todas as leis locais e internacionais aplicáveis. É proibido o uso do aplicativo para atividades ilegais, abusivas ou que violem os direitos de terceiros.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-dark mb-4">2. Responsabilidades do Usuário</h2>
              <p className="text-slate-600 leading-relaxed">
                Você é responsável por manter a confidencialidade de sua conta e senha, bem como por todas as atividades que ocorram sob sua conta. Você concorda em nos notificar imediatamente sobre qualquer uso não autorizado.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-dark mb-4">3. Limitações de Responsabilidade</h2>
              <p className="text-slate-600 leading-relaxed">
                O AppLaunch é fornecido "como está". Não garantimos que o serviço será ininterrupto ou livre de erros. Em nenhuma circunstância seremos responsáveis por danos indiretos ou consequentes decorrentes do uso do aplicativo.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-dark mb-4">4. Atualizações dos Termos</h2>
              <p className="text-slate-600 leading-relaxed">
                Reservamo-nos o direito de modificar estes termos a qualquer momento. Notificaremos os usuários sobre mudanças significativas através do aplicativo ou e-mail. O uso continuado do serviço após tais mudanças constitui sua aceitação dos novos termos.
              </p>
            </section>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
