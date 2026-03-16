import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'motion/react';

export default function Privacy() {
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
            <h1 className="text-4xl font-bold text-brand-dark mb-8">Política de Privacidade</h1>
            
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-dark mb-4">1. Coleta de Dados</h2>
              <p className="text-slate-600 leading-relaxed">
                Coletamos informações que você nos fornece diretamente ao criar uma conta, como nome, e-mail e preferências de uso. Também coletamos dados técnicos automaticamente, como endereço IP e tipo de dispositivo, para melhorar sua experiência.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-dark mb-4">2. Uso das Informações</h2>
              <p className="text-slate-600 leading-relaxed">
                As informações coletadas são utilizadas para:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mt-4">
                <li>Fornecer, manter e melhorar nossos serviços;</li>
                <li>Processar transações e enviar confirmações;</li>
                <li>Enviar avisos técnicos, atualizações e alertas de segurança;</li>
                <li>Responder a seus comentários e perguntas.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-dark mb-4">3. Segurança das Informações</h2>
              <p className="text-slate-600 leading-relaxed">
                Implementamos medidas de segurança rigorosas para proteger seus dados contra acesso não autorizado, alteração, divulgação ou destruição. Utilizamos criptografia SSL em todas as comunicações.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-dark mb-4">4. Direitos do Usuário</h2>
              <p className="text-slate-600 leading-relaxed">
                Você tem o direito de acessar, corrigir ou excluir seus dados pessoais a qualquer momento através das configurações do aplicativo ou entrando em contato conosco.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-dark mb-4">5. Contato</h2>
              <p className="text-slate-600 leading-relaxed">
                Se tiver dúvidas sobre esta política, entre em contato pelo e-mail: contato@alleapp.space
              </p>
            </section>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
