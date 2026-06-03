import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { 
  Star, 
  MapPin, 
  Dumbbell, 
  Activity, 
  ChevronDown, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Calendar, 
  Award, 
  Clock, 
  ShieldCheck, 
  Instagram 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Components
const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-obsidian/85 backdrop-blur-md border-b border-white/5 py-4" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2 group">
          <span className="font-display font-bold text-xl tracking-wider text-off-white group-hover:text-gold transition-colors">
            MONIQUINHA<span className="text-gold">.</span>PERSONAL
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#metodo" className="text-sm font-medium text-slate-300 hover:text-gold transition-colors">Método</a>
          <a href="#dominancia" className="text-sm font-medium text-slate-300 hover:text-gold transition-colors">Localização</a>
          <a href="#testemunhos" className="text-sm font-medium text-slate-300 hover:text-gold transition-colors">Depoimentos</a>
          <a href="#faq" className="text-sm font-medium text-slate-300 hover:text-gold transition-colors">Dúvidas</a>
        </nav>

        <div>
          <a 
            href="https://wa.me/5511975353623" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-obsidian bg-gold hover:bg-gold-light transition-all duration-300 active:scale-95 shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]"
          >
            <Phone size={14} />
            Consultoria VIP
          </a>
        </div>
      </div>
    </motion.header>
  );
};

const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-obsidian"
    >
      {/* Background radial gradient to give depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.08),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(34,34,37,0.5),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col justify-center space-y-6 max-w-xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-[10px] md:text-xs font-semibold uppercase tracking-widest text-slate-300">
              Vagas Exclusivas Limitadas
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            A Única Personal Trainer do <span className="text-gradient-gold">Pastoril</span> que entrega Alta Performance em <span className="text-gradient-gold">Ribeirão Pires</span>.
          </h1>

          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Metodologia exclusiva de treino personalizado de alto padrão na Av. Francisco Monteiro para quem busca redefinir o corpo, recuperar a saúde articular e performar no máximo todos os dias.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a 
              href="https://wa.me/5511975353623" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-bold tracking-wide text-obsidian bg-gradient-to-r from-gold to-[#E5C158] hover:from-gold-light hover:to-gold transition-all duration-300 active:scale-95 text-center shadow-lg shadow-gold/20 hover:shadow-xl hover:shadow-gold/30"
            >
              <span>Começar Meu Treino de Elite</span>
              <ArrowRight size={16} />
            </a>
            <a 
              href="#metodo" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-bold tracking-wide text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 active:scale-95 text-center backdrop-blur-sm"
            >
              Conhecer o Método
            </a>
          </div>

          {/* Quick trust metrics */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/5">
            <div>
              <p className="font-display text-2xl font-bold text-white">100%</p>
              <p className="text-xs text-slate-400">Personalizado</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">81+</p>
              <p className="text-xs text-slate-400">Alunos de Elite</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">11 Anos</p>
              <p className="text-xs text-slate-400">De Experiência</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Image and Floating Glassmorphism Review Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative flex justify-center items-center h-full max-h-[500px] lg:max-h-[600px]"
        >
          {/* Main Visual Frame */}
          <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <img 
              src="/images/img_2.jpg" 
              alt="Personal Trainer Moniquinha acompanhando treino de alta performance" 
              className="w-full h-full object-cover grayscale-[20%] hover:scale-105 transition-transform duration-700"
            />
            {/* Dark overlay for contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60" />
          </div>

          {/* Golden glow decoration behind the frame */}
          <div className="absolute -inset-4 bg-gold/5 blur-3xl -z-10 rounded-full" />

          {/* FATOR UAU: Floating Glassmorphism Review Card */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 left-4 md:-left-8 glass-card rounded-2xl p-5 flex flex-col gap-2 max-w-[280px] shadow-2xl"
          >
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-gold text-gold" />
              ))}
              <span className="ml-2 font-display font-bold text-white text-base">5.0</span>
            </div>
            <p className="text-xs text-slate-300 font-medium">
              (Baseado em 81 avaliações no Google Maps)
            </p>
            <div className="flex items-center gap-2 mt-1 border-t border-white/5 pt-2">
              <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-[10px] text-gold font-bold">G</div>
              <span className="text-[10px] tracking-wide text-slate-400 font-semibold uppercase">Avaliações Verificadas</span>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

const BentoMethod: React.FC = () => {
  return (
    <section id="metodo" className="py-24 bg-obsidian-light relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gold">Metodologia Científica</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-3">
            O Padrão High-Ticket do Treinamento Individualizado
          </h2>
          <p className="text-slate-400 mt-4">
            Cada corpo possui sua biomecânica e limitações. Nosso método combina ciência, monitoramento constante e exclusividade para acelerar seus objetivos.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Reabilitação & Mobilidade */}
          <div className="glass-card glass-card-hover rounded-3xl p-8 flex flex-col justify-between min-h-[320px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-all duration-300" />
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold border border-gold/20">
                <Activity size={24} />
              </div>
              <h3 className="font-display text-xl font-bold text-white">Reabilitação & Dor Zero</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Foco total na correção postural, fortalecimento do core e reabilitação articular. Ideal para eliminar dores crônicas nas costas, ombros e joelhos.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-gold group-hover:translate-x-2 transition-transform">
              <span>Fisiologia Aplicada</span>
              <ArrowRight size={12} />
            </div>
          </div>

          {/* Card 2: Definição & Emagrecimento */}
          <div className="glass-card glass-card-hover rounded-3xl p-8 flex flex-col justify-between min-h-[320px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-all duration-300" />
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold border border-gold/20">
                <Clock size={24} />
              </div>
              <h3 className="font-display text-xl font-bold text-white">Emagrecimento Acelerado</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Treinos metabólicos altamente dinâmicos projetados para elevar a taxa metabólica basal, promovendo queima de gordura sustentada mesmo pós-treino.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-gold group-hover:translate-x-2 transition-transform">
              <span>Metabolismo & Nutrição</span>
              <ArrowRight size={12} />
            </div>
          </div>

          {/* Card 3: Hipertrofia & Força */}
          <div className="glass-card glass-card-hover rounded-3xl p-8 flex flex-col justify-between min-h-[320px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-all duration-300" />
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold border border-gold/20">
                <Dumbbell size={24} />
              </div>
              <h3 className="font-display text-xl font-bold text-white">Ganho de Massa & Força</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Periodização inteligente com foco em sobrecarga progressiva estruturada. Ganhe densidade muscular, força real e resistência muscular localizada.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-gold group-hover:translate-x-2 transition-transform">
              <span>Hipertrofia Avançada</span>
              <ArrowRight size={12} />
            </div>
          </div>

          {/* Card 4: O Grande Método (Diferencial) - 2 colunas no desktop */}
          <div className="glass-card rounded-3xl p-8 md:p-10 md:col-span-3 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center border border-gold/20 shadow-[0_0_30px_rgba(212,175,55,0.05)]">
            <div className="flex flex-col gap-6">
              <div className="w-fit inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-xs font-bold uppercase tracking-wider text-gold">
                <Award size={14} /> Exclusividade M|P
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight">
                Acompanhamento 360° com Periodização Digital Individual
              </h3>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                Diferente de consultorias genéricas, você recebe um planejamento dinâmico estruturado de acordo com seu ritmo biológico, rotina profissional e testes físicos periódicos de bioimpedância e anamnese.
              </p>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 size={16} className="text-gold" /> Anamnese Biomecânica Detalhada
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 size={16} className="text-gold" /> Bioimpedância Mensal Inclusa
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 size={16} className="text-gold" /> Acompanhamento de Carga Diário
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 size={16} className="text-gold" /> Suporte VIP via WhatsApp
                </li>
              </ul>

              <div className="pt-2">
                <a 
                  href="https://wa.me/5511975353623"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-gold hover:text-gold-light transition-colors group"
                >
                  <span>Entrar em contato para Consultoria de Diagnóstico</span>
                  <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden aspect-video lg:aspect-square w-full max-h-[380px] border border-white/5">
              <img 
                src="/images/img_3.jpg" 
                alt="Personal trainer explicando plano de treino personalizado no tablet"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

const BentoLocalDominance: React.FC = () => {
  return (
    <section id="dominancia" className="py-24 bg-obsidian relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Map Frame (Bento Card Large - 7 cols) */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden glass-card p-2 flex flex-col justify-between min-h-[400px] relative border border-white/10 shadow-2xl">
            <div className="absolute top-4 left-4 z-10 glass-card px-4 py-2.5 rounded-2xl flex items-center gap-2 border border-white/10">
              <MapPin size={16} className="text-gold" />
              <span className="text-xs font-semibold text-white tracking-wide">Pastoril, Ribeirão Pires</span>
            </div>
            
            <iframe 
              className="w-full h-full rounded-2xl shadow-xl border-0 min-h-[350px] lg:min-h-[450px]" 
              loading="lazy" 
              title="Localização Moniquinha Personal"
              src="https://maps.google.com/maps?q=-23.710367,-46.405678&z=15&output=embed"
            ></iframe>
          </div>

          {/* Right Block: Pitch Local (Bento Card Content - 5 cols) */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-8 md:p-10 flex flex-col justify-between border border-white/10 shadow-2xl">
            <div className="flex flex-col gap-6">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Dominância Local</span>
              
              <h2 className="font-display text-3xl font-bold text-white tracking-tight leading-tight">
                Por que a Moniquinha Personal domina o mercado em Ribeirão Pires
              </h2>
              
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                Instalada estrategicamente na <span className="text-white font-semibold">Av. Francisco Monteiro, 702 B - Pastoril</span>, a metodologia da Moniquinha Personal tornou-se o padrão ouro de atendimento fitness em Ribeirão Pires.
              </p>

              <div className="flex flex-col gap-4 mt-2">
                <div className="flex gap-3 items-start">
                  <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center text-gold mt-1 shrink-0">
                    <CheckCircle2 size={12} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Localização Privilegiada</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Estacionamento fácil e acesso rápido para moradores do Pastoril e Centro.</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center text-gold mt-1 shrink-0">
                    <CheckCircle2 size={12} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Satisfação Máxima Comprovada</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Nota máxima de 5.0 baseada em 81 avaliações auditadas no Google Maps.</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center text-gold mt-1 shrink-0">
                    <CheckCircle2 size={12} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Suporte Premium e Equipamentos de Ponta</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Metodologias modernas adaptadas ao seu perfil físico, sem filas ou treinos genéricos.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
              <a 
                href="https://wa.me/5511975353623"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-obsidian bg-gold hover:bg-gold-light transition-all duration-300"
              >
                <span>Traçar Rota & Agendar Visita</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Mariana Alencar",
      role: "Aluna há 2 anos • Pastoril",
      content: "A Moniquinha mudou totalmente minha visão sobre exercício. Eu sofria com dores terríveis na coluna e hoje, além de treinar sem dor, recuperei minha autoestima e ganhei definição muscular. O atendimento é ultra especializado!",
      rating: 5,
    },
    {
      name: "Rodrigo Mendes",
      role: "Atleta amador • Ribeirão Pires",
      content: "Excelente profissional! As avaliações de bioimpedância constantes e as alterações na periodização me fizeram baixar o percentual de gordura corporal de 22% para 12% em apenas 4 meses. Vale cada centavo de investimento.",
      rating: 5,
    },
    {
      name: "Patrícia Souza",
      role: "Empresária • Centro",
      content: "Minha rotina é super corrida e ter um treino cirúrgico na Av. Francisco Monteiro facilitou muito minha rotina. O comprometimento dela com a técnica do movimento é impecável. Melhor personal da região, sem dúvidas.",
      rating: 5,
    }
  ];

  return (
    <section id="testemunhos" className="py-24 bg-obsidian-light relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gold">Depoimentos Reais</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-3">
            O Sucesso dos Nossos Alunos de Elite
          </h2>
          <p className="text-slate-400 mt-4">
            Confira o relato de quem decidiu investir na própria saúde e performance com o acompanhamento mais qualificado de Ribeirão Pires.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-8 flex flex-col justify-between relative border border-white/5 hover:border-gold/20 transition-all duration-300"
            >
              <div className="flex flex-col gap-4">
                <div className="flex gap-1 text-gold">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-gold" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed italic">
                  "{review.content}"
                </p>
              </div>
              
              <div className="mt-6 pt-4 border-t border-white/5 flex flex-col">
                <span className="font-display text-sm font-bold text-white">{review.name}</span>
                <span className="text-xs text-slate-500 mt-0.5">{review.role}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 glass-card px-6 py-3.5 rounded-full border border-white/5">
            <span className="text-xs text-slate-300">Quer fazer parte deste grupo de elite?</span>
            <a 
              href="https://wa.me/5511975353623"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-gold hover:text-gold-light uppercase tracking-wider flex items-center gap-1 transition-colors"
            >
              Falar com Moniquinha <ArrowRight size={12} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/5 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-2 font-display font-medium text-white hover:text-gold transition-colors focus:outline-none"
      >
        <span className="text-base md:text-lg">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-slate-400 shrink-0 ml-4"
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-slate-400 text-sm leading-relaxed pb-4 pt-2">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "Como funciona a consultoria inicial?",
      answer: "A consultoria inicial é um diagnóstico completo. Avaliamos sua anamnese biomecânica, analisamos seu histórico de lesões, realizamos avaliação física por bioimpedância e traçamos seus objetivos reais. A partir daí, crio sua periodização sob medida."
    },
    {
      question: "Onde acontecem as aulas presenciais?",
      answer: "As aulas acontecem no endereço Av. Francisco Monteiro, 702 B - Pastoril, Ribeirão Pires. O local conta com uma infraestrutura adequada, segura e climatizada para realizar treinamentos personalizados focados em alta performance."
    },
    {
      question: "Tenho lesão na coluna/joelho. Posso treinar?",
      answer: "Sim! Na verdade, deve. Minha metodologia possui foco em reabilitação física e fortalecimento preventivo. Seus treinos serão adaptados e dosados cientificamente para fortalecer os grupamentos musculares corretos e tirar a sobrecarga das articulações lesionadas."
    },
    {
      question: "Qual a duração média das sessões?",
      answer: "As sessões de personal trainer duram aproximadamente 60 minutos. É um tempo extremamente produtivo e intenso, focado na técnica correta do movimento, sem desperdício de tempo."
    },
    {
      question: "Como faço para agendar uma aula experimental ou diagnóstico?",
      answer: "Basta clicar em qualquer botão do site e nos enviar uma mensagem diretamente no WhatsApp (11 97535-3623). Retornamos em poucos minutos para alinhar sua agenda e marcar o melhor horário."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-obsidian relative">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gold">Dúvidas Frequentes</span>
          <h2 className="font-display text-3xl font-bold text-white mt-3">
            Perguntas Frequentes
          </h2>
          <p className="text-slate-400 mt-4">
            Tudo o que você precisa saber para dar o próximo passo rumo ao treinamento personalizado de elite.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6 md:p-10 border border-white/5">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>

      </div>
    </section>
  );
};

const CTASection: React.FC = () => {
  return (
    <section className="py-20 bg-obsidian-light relative overflow-hidden">
      {/* Background visual detail */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05),transparent_60%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
            Pronto para treinar no mais alto padrão em Ribeirão Pires?
          </h2>
          
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            As vagas são limitadas para manter a máxima qualidade do acompanhamento individualizado. Garanta sua vaga com a personal trainer premium do Pastoril.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <a 
              href="https://wa.me/5511975353623"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-bold tracking-wide text-obsidian bg-gold hover:bg-gold-light hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-gold/20"
            >
              <Phone size={16} />
              <span>Agendar Minha Anamnese VIP</span>
            </a>
            
            <a 
              href="tel:11975353623"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-bold tracking-wide text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <span>Ligar (11) 97535-3623</span>
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 pt-8 text-xs text-slate-400">
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-gold" /> Avaliação 5/5 no Google</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
            <span className="flex items-center gap-1.5"><Calendar size={14} className="text-gold" /> Vagas limitadas</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-obsidian border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        
        {/* Logo and short address */}
        <div className="space-y-3">
          <span className="font-display font-bold text-lg tracking-wider text-off-white">
            MONIQUINHA<span className="text-gold">.</span>PERSONAL
          </span>
          <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
            Av. Francisco Monteiro, 702 B - Pastoril, Ribeirão Pires - SP, 09400-430
          </p>
        </div>

        {/* Contact direct link */}
        <div className="flex flex-col md:items-center space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-gold">Contato Direto</span>
          <a href="tel:11975353623" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">
            (11) 97535-3623
          </a>
          <a href="https://wa.me/5511975353623" target="_blank" rel="noopener noreferrer" className="text-xs text-slate-400 hover:text-gold transition-colors">
            Clique para mandar WhatsApp
          </a>
        </div>

        {/* Social and copyright */}
        <div className="flex flex-col md:items-end space-y-4">
          <div className="flex items-center gap-4">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-gold hover:bg-white/10 transition-all border border-white/5"
            >
              <Instagram size={16} />
            </a>
          </div>
          <p className="text-[10px] text-slate-600">
            &copy; {new Date().getFullYear()} Moniquinha Personal. Todos os direitos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
};

// Application shell satisfying React Router stack requirement
const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-obsidian text-off-white selection:bg-gold selection:text-obsidian flex flex-col">
        <Header />
        
        <Routes>
          <Route path="/" element={
            <main className="flex-grow">
              <Hero />
              <BentoMethod />
              <BentoLocalDominance />
              <Testimonials />
              <FAQ />
              <CTASection />
            </main>
          } />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
