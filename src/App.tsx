/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Play, CheckCircle2, ChevronRight, Volume2, Star, ShieldCheck } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen relative overflow-hidden selection:bg-pastel-pink selection:text-slate-900">
      {/* Background elements */}
      <div className="fixed inset-0 z-[-1] pointer-events-none opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-soft-blue rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-soft-yellow rounded-full blur-[140px]" />
        <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-soft-pink rounded-full blur-[100px]" />
      </div>

      {/* Clouds & Rainbow decorative SVG background */}
      <div className="absolute inset-x-0 top-0 h-64 z-[-1] opacity-20 pointer-events-none">
        <svg viewBox="0 0 1440 320" className="w-full h-full preserve-3d" preserveAspectRatio="none">
          <path fill="#ffffff" d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,218.7C672,203,768,149,864,128C960,107,1056,117,1152,138.7C1248,160,1344,192,1392,208L1440,224L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
        </svg>
      </div>

      <nav className="p-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-sm border border-white text-slate-500 text-sm font-medium"
        >
          <Volume2 className="w-4 h-4 text-pastel-pink" />
          <span>Método Fônico Mágico • Alfabetização Sem Estresse</span>
        </motion.div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 pt-8 pb-32">
        {/* Headline Section */}
        <div className="text-center space-y-6 mb-12">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl md:text-6xl text-slate-800 leading-[1.1] tracking-tight"
          >
            Você sente que está <span className="text-pastel-pink underline decoration-soft-pink decoration-8 underline-offset-4">falhando</span> ao tentar ensinar seu filho a ler?
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            Ensinar a ler não deveria ser uma batalha. Existe um caminho simples e lúdico que associa o <strong>som das letras</strong> ao <strong>formato da boca</strong>, acelerando o aprendizado de forma mágica.
          </motion.p>
        </div>

        {/* VSL CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <div className="flex justify-center items-center gap-4 text-pastel-pink font-bold text-sm tracking-widest uppercase">
            <div className="h-px w-8 bg-pastel-pink/30 flex-1 hidden sm:block" />
            <span className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-current" />
              Assista ao vídeo abaixo
              <Star className="w-4 h-4 fill-current" />
            </span>
            <div className="h-px w-8 bg-pastel-pink/30 flex-1 hidden sm:block" />
          </div>

          <div className="relative group max-w-3xl mx-auto">
            {/* Video Container */}
            <div className="aspect-video bg-white rounded-3xl shadow-2xl shadow-pastel-pink/20 overflow-hidden border-8 border-white relative">
              <iframe 
                src="https://go.screenpal.com/player/cOfU35nOKME?autoplay=1" 
                className="absolute inset-0 w-full h-full"
                frameBorder="0" 
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture" 
                allowFullScreen
              ></iframe>
              
              <div className="absolute top-6 left-6 text-slate-400 font-mono text-xs flex items-center gap-2 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full pointer-events-none">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                EXCLUSIVO PARA MÃES
              </div>
            </div>

            {/* Float Decorators */}
            <div className="absolute -top-6 -right-6 w-16 h-16 bg-pastel-yellow rounded-full z-[-1] animate-bounce" style={{ animationDuration: '4s' }} />
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-pastel-blue rounded-full z-[-1] animate-bounce" style={{ animationDuration: '5s' }} />
          </div>

          <div className="text-center pt-8">
            <motion.a
              href="https://pay.kirvano.com/25402ec7-bc02-4dd8-a062-c9ce07da095d"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-pastel-pink text-white px-8 md:px-12 py-5 rounded-2xl font-display text-2xl shadow-xl shadow-pastel-pink/40 hover:bg-pink-400 transition-all flex items-center gap-3 mx-auto w-fit"
            >
              Sim, Quero o Método por R$ 12,90
              <ChevronRight className="w-6 h-6" />
            </motion.a>
            <p className="text-slate-400 text-sm mt-4 flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              Acesso imediato ao PDF após a confirmação.
            </p>
          </div>
        </motion.div>

        {/* Benefits Grid */}
        <section className="mt-24 grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Apoio Visual Único",
              desc: "Imagens reais das 'boquinhas' para a criança imitar o som corretamente."
            },
            {
              title: "Lúdico e Simples",
              desc: "Nada de cobrança ou estresse. Apenas 15 minutos por dia direto no celular ou impresso."
            },
            {
              title: "Preço Simbólico",
              desc: "Apenas R$ 12,90 para ajudar o maior número de mães possível."
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/40 backdrop-blur-sm p-8 rounded-3xl border border-white/60 hover:bg-white/60 transition-colors"
            >
              <div className="w-10 h-10 bg-soft-blue rounded-xl flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-pastel-blue" />
              </div>
              <h3 className="font-display text-xl text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </section>

        {/* Guarantee section or FOMO */}
        <div className="mt-24 text-center border-t border-slate-200 pt-12">
          <p className="text-slate-500 italic">
            "Transformei a alfabetização do meu filho de 4 anos em uma brincadeira. Foi o melhor investimento de 12,90 que já fiz."
          </p>
          <div className="mt-4 font-medium text-slate-700">— Mariana S., mãe do Leo</div>
        </div>
      </main>

      {/* Floating CTA for Mobile */}
      <div className="fixed bottom-0 inset-x-0 p-4 z-50 md:hidden bg-gradient-to-t from-white via-white to-transparent">
        <a 
          href="https://pay.kirvano.com/25402ec7-bc02-4dd8-a062-c9ce07da095d"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-pastel-pink text-white py-4 rounded-xl font-display text-lg shadow-lg text-center"
        >
          Comprar Agora por R$ 12,90
        </a>
      </div>

      <footer className="p-12 text-center text-slate-400 text-xs">
        &copy; {new Date().getFullYear()} Método Fônico Mágico. Todos os direitos reservados.
      </footer>
    </div>
  );
}
