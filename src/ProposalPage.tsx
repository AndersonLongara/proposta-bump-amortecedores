import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import SecurityReport from './SecurityReport';
import {
  Cpu,
  Activity,
  Layers,
  CheckCircle2,
  MessageSquare,
  AlertTriangle,
  Rocket,
  ArrowRight,
  Search,
  Check,
  ChevronRight,
  Bot,
  LayoutDashboard,
  ShieldCheck,
  Network,
  Smartphone,
  Brain,
  GitBranch,
  Zap,
  Clock,
  Database,
  QrCode,
  BarChart3,
  FileText,
  MessageCircle,
  Users,
} from 'lucide-react';
import type { Transition } from 'framer-motion';

const springTransition: Transition = { type: 'spring', stiffness: 400, damping: 25 };

interface ProposalPageProps {
  onDemoClick: () => void;
}

const ProposalPage: React.FC<ProposalPageProps> = ({ onDemoClick }) => {
  const [activeSection, setActiveSection] = useState<number>(0);
  const [systemReady, setSystemReady] = useState<boolean>(false);
  const [showSecurity, setShowSecurity] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setSystemReady(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (index: number) => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: window.innerHeight * index,
        behavior: 'smooth',
      });
    }
  };

  if (showSecurity) {
    return <SecurityReport onBack={() => setShowSecurity(false)} />;
  }

  if (!systemReady) return <CorporateLoader />;

  return (
    <div className="bg-zinc-950 text-slate-900 overflow-hidden font-sans antialiased selection:bg-yellow-400/20 relative h-screen">
      <TopNavigation
        activeSection={activeSection}
        onNavClick={scrollToSection}
        onDemoClick={onDemoClick}
        onSecurityClick={() => setShowSecurity(true)}
      />
      <main
        ref={containerRef}
        className="h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth custom-scrollbar relative z-10"
        onScroll={(e) => {
          const target = e.currentTarget as HTMLDivElement;
          const index = Math.round(target.scrollTop / window.innerHeight);
          setActiveSection(index);
        }}
      >
        <HeroSection onExplore={() => scrollToSection(1)} />
        <DiagnosticSection />
        <SolutionSection />
        <ArchitectureSection />
        <ScopeSection />
        <StrategySection />
        <ProtocolSection />
        <Footer onSecurityClick={() => setShowSecurity(true)} />
      </main>
    </div>
  );
};

// ─── UI helpers ──────────────────────────────────────────────────────────────

const SectionTag: React.FC<{ text: string }> = ({ text }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    whileInView={{ opacity: 1, x: 0 }}
    className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded shadow-sm text-slate-600 text-[10px] font-bold tracking-widest uppercase mb-3 motion-gpu"
  >
    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
    {text}
  </motion.div>
);

// ─── Top Navigation ───────────────────────────────────────────────────────────

interface TopNavigationProps {
  activeSection: number;
  onNavClick: (i: number) => void;
  onDemoClick: () => void;
  onSecurityClick: () => void;
}

const TopNavigation: React.FC<TopNavigationProps> = ({
  activeSection,
  onNavClick,
  onDemoClick,
  onSecurityClick,
}) => {
  const sections = ['Resumo', 'O Desafio', 'A Solução', 'Arquitetura', 'Escopo', 'Roadmap', 'Investimento'];

  return (
    <nav className="fixed top-0 w-full bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-800 z-50 h-16 flex items-center justify-between px-8 shadow-xl">
      <div className="flex items-center gap-4 cursor-pointer" onClick={() => onNavClick(0)}>
        <motion.img
          src="https://static.wixstatic.com/media/57814d_b3286aa0e9f84fc9a0896807600c6e15~mv2_d_5809_2114_s_2.png/v1/fill/w_500,h_182,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Bump%20logo%20oficial%20png.png"
          alt="Bump Amortecedores"
          className="h-8 w-auto object-contain"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
            const sib = (e.target as HTMLImageElement).nextElementSibling as HTMLElement | null;
            if (sib) sib.style.display = 'flex';
          }}
        />
        <div className="hidden items-center gap-2">
          <LayoutDashboard className="text-yellow-400" size={22} strokeWidth={2.5} />
          <span className="text-lg font-black tracking-tighter text-white">Bump Amortecedores</span>
        </div>
        <div className="flex flex-col border-l border-zinc-700 pl-4">
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-none">AltraHub</span>
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-none mt-1">Proposta</span>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-6">
        {sections.map((name, i) => (
          <button
            key={i}
            onClick={() => onNavClick(i)}
            className={`text-[11px] font-bold uppercase tracking-wider transition-all relative py-1 hover:text-white ${
              activeSection === i ? 'text-yellow-400' : 'text-zinc-500'
            }`}
          >
            {name}
            {activeSection === i && (
              <motion.div
                layoutId="navline"
                className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-400"
                transition={springTransition}
              />
            )}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onSecurityClick}
          className="hidden md:flex items-center gap-1.5 text-zinc-500 hover:text-yellow-400 px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-colors"
        >
          <ShieldCheck size={14} /> Segurança & LGPD
        </button>
        <button
          onClick={onDemoClick}
          className="hidden md:flex bg-zinc-900 text-zinc-300 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-zinc-700 hover:bg-zinc-800 transition-all active:scale-95"
        >
          Ver Demo do Painel
        </button>
        <motion.button
          onClick={() => onNavClick(6)}
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 text-xs text-zinc-950 font-black bg-yellow-400 px-4 py-2 rounded-full shadow-md hover:bg-yellow-300 transition-colors"
        >
          Ver Investimento
        </motion.button>
      </div>
    </nav>
  );
};

// ─── Hero ─────────────────────────────────────────────────────────────────────

const HeroSection: React.FC<{ onExplore: () => void }> = ({ onExplore }) => (
  <section className="h-screen w-full snap-start flex flex-col md:flex-row items-center bg-zinc-950 relative overflow-hidden pt-16">
    {/* Ambient glow */}
    <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-yellow-400/8 blur-[140px] rounded-full pointer-events-none" />

    {/* Left: Text content */}
    <div className="flex-1 px-12 md:px-16 py-12 flex flex-col justify-center relative z-10 h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl"
      >
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-700 rounded shadow-sm text-zinc-400 text-[10px] font-bold tracking-widest uppercase mb-3"
        >
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
          Proposta Comercial // Março 2026
        </motion.div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6 mt-4">
          CENTRAL DE ATENDIMENTO <br />
          <span className="text-yellow-400">TÉCNICO VIA WHATSAPP</span>
        </h1>

        <p className="text-xl text-zinc-400 font-normal leading-relaxed mb-10 border-l-4 border-yellow-400 pl-6">
          Proposta da <strong className="text-white">AltraHub</strong> para estruturar e digitalizar o atendimento
          técnico e comercial da <strong className="text-yellow-400">Bump Amortecedores</strong> — substituindo
          planilhas por um sistema organizado de chamados integrado ao WhatsApp.
        </p>

        <motion.button
          onClick={onExplore}
          whileHover={{ scale: 1.05, x: 5 }}
          whileTap={{ scale: 0.98 }}
          transition={springTransition}
          className="px-8 py-4 bg-yellow-400 text-zinc-950 font-black text-sm rounded flex items-center gap-3 hover:bg-yellow-300 transition-all shadow-xl shadow-yellow-400/20 uppercase tracking-widest w-fit"
        >
          Explorar a Solução <ArrowRight size={16} />
        </motion.button>
      </motion.div>
    </div>

    {/* Right: Split — mascot top, customer service image bottom */}
    <div className="flex-1 h-full relative hidden md:flex flex-col overflow-hidden">
      {/* Top: Bump mascot on dark */}
      <div className="flex-1 relative flex items-center justify-center bg-zinc-900 overflow-hidden">
        <div className="absolute inset-0 bg-yellow-400/5 blur-[80px]" />
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
          src="https://static.wixstatic.com/media/57814d_c72ec5ceea314110b6732d1f5602ac71~mv2_d_1481_1201_s_2.png/v1/fill/w_504,h_413,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/adesivos%20bump%203.png"
          className="h-52 w-auto object-contain relative z-10 drop-shadow-2xl"
          alt="Bump Amortecedores"
        />
      </div>
      {/* Bottom: Customer service / atendimento image */}
      <div className="flex-1 relative overflow-hidden">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.85 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop"
          className="w-full h-full object-cover object-center"
          alt="Central de Atendimento Técnico"
        />
        <div className="absolute inset-0 bg-zinc-950/50" />
        <div className="absolute bottom-4 left-4 right-4 z-10">
          <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest bg-zinc-950/80 px-3 py-1.5 rounded-full">
            Central de Atendimento Técnico
          </span>
        </div>
      </div>
    </div>
  </section>
);

// ─── Diagnostic ───────────────────────────────────────────────────────────────

const DiagnosticSection: React.FC = () => (
  <section className="h-screen w-full snap-start flex flex-col justify-center bg-slate-50 px-12 md:px-24 pt-16">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center w-full">
      <motion.div
        initial={{ x: -30, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <SectionTag text="01 // O Desafio Atual" />
        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
          O custo invisível do <br />
          <span className="text-yellow-600">controle manual.</span>
        </h2>
        <p className="text-lg text-slate-600 leading-relaxed mb-8 font-medium">
          Hoje, grande parte dos contatos com a Bump Amortecedores — dúvidas técnicas, orçamentos, indicação de
          aplicação, pedidos personalizados e suporte a instaladores — chegam via WhatsApp e são registrados
          manualmente em planilhas.
        </p>

        <div className="space-y-4">
          {[
            { t: 'Alto volume de preenchimento manual em planilhas', s: 'RETRABALHO' },
            { t: 'Risco de perda de informações entre conversa e planilha', s: 'INEFICIÊNCIA' },
            { t: 'Dificuldade de priorizar demandas e acompanhar status', s: 'FALTA DE VISIBILIDADE' },
            { t: 'Ausência de histórico consolidado dos atendimentos', s: 'SEM RASTREIO' },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ x: 10, backgroundColor: '#fff' }}
              transition={springTransition}
              className="flex items-center justify-between p-4 bg-white/50 border border-slate-200 rounded-lg shadow-sm cursor-default"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="text-yellow-500 shrink-0" size={18} />
                <span className="text-sm font-bold text-slate-700">{item.t}</span>
              </div>
              <span className="text-[10px] font-bold text-yellow-600 bg-yellow-50 px-2 py-1 rounded uppercase tracking-wider whitespace-nowrap ml-2">
                {item.s}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ x: 30, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          whileHover={{ y: -5, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
          className="p-8 bg-white border-t-4 border-yellow-500 rounded-xl shadow-md transition-all flex flex-col justify-center"
        >
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-4">A Solução</p>
          <h3 className="text-3xl font-black text-slate-900 mb-4 leading-tight">
            Estruturar o atendimento <br />sem mudar o canal.
          </h3>
          <p className="text-base text-slate-600 leading-relaxed mb-6 font-medium">
            O cliente continua no <strong>WhatsApp</strong>. A diferença está na operação interna: chamados abertos
            automaticamente, organizados em um painel e com histórico centralizado — eliminando planilhas e
            retrabalho.
          </p>

          <div className="flex flex-wrap gap-3 mt-auto">
            <span className="bg-yellow-50 text-yellow-600 px-3 py-1.5 rounded text-xs font-bold flex items-center gap-2">
              <Check size={14} /> Abertura automática de chamados
            </span>
            <span className="bg-yellow-50 text-yellow-600 px-3 py-1.5 rounded text-xs font-bold flex items-center gap-2">
              <Check size={14} /> Histórico centralizado
            </span>
            <span className="bg-yellow-50 text-yellow-600 px-3 py-1.5 rounded text-xs font-bold flex items-center gap-2">
              <Check size={14} /> Resposta pelo próprio WhatsApp
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

// ─── Solution ─────────────────────────────────────────────────────────────────

const SolutionSection: React.FC = () => (
  <section className="h-screen w-full snap-start flex flex-col justify-center bg-white px-8 md:px-16 pt-16">
    <div className="max-w-7xl mx-auto w-full h-full flex flex-col justify-center py-8">
      <div className="text-center mb-10 shrink-0">
        <SectionTag text="02 // A Solução AltraHub" />
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-3">
          Os 2 Pilares do Novo Atendimento
        </h2>
        <p className="text-slate-500 font-bold text-sm">
          Canal de entrada que o cliente já conhece + painel interno que a equipe precisa.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 h-full min-h-0">
        {/* Pilar 1 — Canal WhatsApp */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -5 }}
          className="bg-slate-50 border border-slate-200 rounded-3xl p-8 shadow-sm transition-all flex flex-col"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-green-600 text-white rounded-2xl flex items-center justify-center shadow-lg">
              <MessageCircle size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Canal WhatsApp</h3>
              <p className="text-[10px] text-green-700 font-bold uppercase tracking-widest mt-1">Front-end do Cliente</p>
            </div>
          </div>

          <p className="text-slate-600 mb-6 font-medium leading-relaxed">
            O cliente, mecânico ou preparador entra em contato normalmente pelo WhatsApp. Um agente automatizado
            realiza a triagem inicial coletando as informações básicas do atendimento.
          </p>

          <div className="space-y-3 flex-1">
            {[
              { i: <QrCode size={18} />, t: 'Conexão via QR Code — sem trocar número' },
              { i: <Bot size={18} />, t: 'Triagem automática: veículo, tipo de ocorrência' },
              { i: <FileText size={18} />, t: 'Abertura automática de chamado numerado' },
              { i: <MessageSquare size={18} />, t: 'Envio de resposta diretamente pelo sistema' },
            ].map((feature, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-100 shadow-sm"
              >
                <div className="text-green-600">{feature.i}</div>
                <span className="text-sm font-bold text-slate-700">{feature.t}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Pilar 2 — Painel Interno */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ y: -5 }}
          className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl transition-all flex flex-col relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/20 blur-[80px] rounded-full pointer-events-none" />

          <div className="flex items-center gap-4 mb-6 relative z-10">
            <div className="w-14 h-14 bg-yellow-400/20 text-yellow-400 border border-yellow-400/30 rounded-2xl flex items-center justify-center">
              <LayoutDashboard size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-white tracking-tight leading-none">Painel de Gestão</h3>
              <p className="text-[10px] text-yellow-400 font-bold uppercase tracking-widest mt-1">Controle Interno — AltraHub</p>
            </div>
          </div>

          <p className="text-slate-300 mb-6 font-medium leading-relaxed relative z-10">
            A equipe da Bump acessa um painel web para visualizar e gerenciar todos os chamados: filtra por status,
            registra diagnóstico técnico e envia a resposta ao cliente direto pelo WhatsApp.
          </p>

          <div className="space-y-3 flex-1 relative z-10">
            {[
              { t: 'Lista de chamados com filtro por status' },
              { t: 'Detalhes: cliente, veículo, cidade, ocorrência' },
              { t: 'Registro de diagnóstico e orientação técnica' },
              { t: 'Dashboard: abertos, concluídos, em andamento' },
            ].map((feature, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl border border-slate-700"
              >
                <CheckCircle2 size={18} className="text-yellow-400" />
                <span className="text-sm font-bold text-slate-200">{feature.t}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

// ─── Architecture ─────────────────────────────────────────────────────────────

const ArchitectureSection: React.FC = () => (
  <section className="min-h-screen w-full snap-start flex flex-col items-center justify-center bg-slate-50/50 pb-16 pt-24 px-4 sm:px-8 text-slate-800 relative">
    {/* Header */}
    <div className="w-full max-w-5xl mb-8 flex flex-col md:flex-row items-start md:items-center justify-between bg-white p-6 rounded-2xl border border-slate-200 shadow-sm gap-4">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-3 tracking-tight">
          <Network className="text-yellow-600" size={28} />
          03 // Arquitetura da Solução
        </h1>
        <p className="text-slate-500 text-sm mt-1 font-medium">
          Fluxo simples e direto — do WhatsApp ao painel interno sem intermediários complexos.
        </p>
      </div>
      <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-100 border border-green-500"></div>
          Entrada / WhatsApp
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-100 border border-blue-400"></div>
          Processamento / IA
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-100 border border-yellow-400"></div>
          Painel / Equipe Bump
        </div>
      </div>
    </div>

    {/* Diagrama */}
    <div className="w-full max-w-5xl bg-white rounded-3xl border border-slate-200 shadow-xl relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none bg-[radial-gradient(#cbd5e1_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

      <div className="relative z-10 p-8 md:p-12 flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-0">

        {/* Col 1: Entrada */}
        <div className="flex flex-col justify-center gap-4 w-full max-w-[220px] shrink-0 z-10">
          <div className="bg-white border-2 border-green-300 rounded-xl p-4 shadow-sm text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-green-50 border border-green-200 text-green-600 rounded-full flex items-center justify-center mb-2">
              <MessageCircle size={20} />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">WhatsApp Business</h3>
            <p className="text-[10px] text-slate-500 mt-1">Contato do cliente</p>
            <div className="flex items-center gap-1 mt-2 text-[9px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded">
              <Smartphone size={10} /> Canal principal
            </div>
          </div>

          <div className="bg-white border-2 border-green-200 rounded-xl p-4 shadow-sm text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-green-50 border border-green-200 text-green-600 rounded-full flex items-center justify-center mb-2">
              <Users size={20} />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">Clientes / Mecânicos</h3>
            <p className="text-[10px] text-slate-500 mt-1">Preparadores / Instaladores</p>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex items-center justify-center px-4 shrink-0 relative">
          <span className="absolute -top-5 text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded-full border border-slate-200 whitespace-nowrap shadow-sm">
            Mensagem recebida
          </span>
          <div className="hidden lg:block w-12 h-0.5 bg-slate-300 relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-slate-400 rotate-45" />
          </div>
          <div className="block lg:hidden w-0.5 h-10 bg-slate-300" />
        </div>

        {/* Col 2: Triagem IA */}
        <div className="flex flex-col justify-center gap-4 w-full max-w-[220px] shrink-0 z-10 bg-blue-50/40 border border-blue-200 rounded-2xl p-4">
          <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-1 rounded-full text-center uppercase tracking-wider">
            Processamento Automático
          </span>

          <div className="bg-white border-2 border-blue-300 rounded-xl p-4 shadow-sm text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-blue-50 border border-blue-200 text-blue-600 rounded-full flex items-center justify-center mb-2">
              <Bot size={20} />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">Agente de Triagem</h3>
            <p className="text-[10px] text-slate-500 mt-1 leading-tight">
              Coleta: nome, veículo, cidade, tipo de ocorrência
            </p>
            <div className="flex items-center gap-1 mt-2 text-[9px] font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded">
              <Zap size={10} /> Triagem por IA
            </div>
          </div>

          <div className="bg-white border-2 border-blue-200 rounded-xl p-4 shadow-sm text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-blue-50 border border-blue-200 text-blue-600 rounded-full flex items-center justify-center mb-2">
              <FileText size={20} />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">Criação do Chamado</h3>
            <p className="text-[10px] text-slate-500 mt-1 leading-tight">
              Registro automático com número, dados e status inicial
            </p>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex items-center justify-center px-4 shrink-0 relative">
          <span className="absolute -top-5 text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded-full border border-slate-200 whitespace-nowrap shadow-sm">
            Chamado gerado
          </span>
          <div className="hidden lg:block w-12 h-0.5 bg-slate-300 relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-slate-400 rotate-45" />
          </div>
          <div className="block lg:hidden w-0.5 h-10 bg-slate-300" />
        </div>

        {/* Col 3: Painel Bump */}
        <div className="flex flex-col justify-center gap-4 w-full max-w-[220px] shrink-0 z-10 bg-yellow-50/40 border-2 border-yellow-200 border-dashed rounded-2xl p-4">
          <span className="text-[10px] font-bold text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full text-center uppercase tracking-wider">
            Equipe Bump
          </span>

          <div className="bg-white border-2 border-yellow-300 rounded-xl p-4 shadow-sm text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-yellow-50 border border-yellow-200 text-yellow-600 rounded-full flex items-center justify-center mb-2">
              <LayoutDashboard size={20} />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">Painel de Gestão</h3>
            <p className="text-[10px] text-slate-500 mt-1 leading-tight">
              Visualização, filtros, diagnóstico técnico
            </p>
            <div className="flex items-center gap-1 mt-2 text-[9px] font-bold text-yellow-600 bg-yellow-50 px-2 py-1 rounded">
              <LayoutDashboard size={10} /> Sistema Web
            </div>
          </div>

          <div className="bg-white border-2 border-yellow-200 rounded-xl p-4 shadow-sm text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-yellow-50 border border-yellow-200 text-yellow-600 rounded-full flex items-center justify-center mb-2">
              <BarChart3 size={20} />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">Dashboard</h3>
            <p className="text-[10px] text-slate-500 mt-1 leading-tight">
              Abertos · Concluídos · Em andamento · Tipos de ocorrência
            </p>
          </div>
        </div>

        {/* Arrow volta */}
        <div className="flex items-center justify-center px-4 shrink-0 relative">
          <span className="absolute -top-5 text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded-full border border-slate-200 whitespace-nowrap shadow-sm">
            Resposta enviada
          </span>
          <div className="hidden lg:block w-12 h-0.5 bg-slate-300 relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-slate-400 rotate-45" />
          </div>
          <div className="block lg:hidden w-0.5 h-10 bg-slate-300" />
        </div>

        {/* Col 4: Retorno */}
        <div className="flex flex-col justify-center gap-4 w-full max-w-[220px] shrink-0 z-10">
          <div className="bg-white border-2 border-green-300 rounded-xl p-4 shadow-sm text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-green-50 border border-green-200 text-green-600 rounded-full flex items-center justify-center mb-2">
              <MessageSquare size={20} />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">Retorno ao Cliente</h3>
            <p className="text-[10px] text-slate-500 mt-1">
              Resposta enviada pelo WhatsApp direto do painel
            </p>
            <div className="flex items-center gap-1 mt-2 text-[9px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded">
              <MessageCircle size={10} /> Via WhatsApp
            </div>
          </div>
        </div>
      </div>

      {/* Infraestrutura */}
      <div className="relative z-10 p-6 md:p-8 border-t-2 border-slate-100 bg-slate-50/80">
        <span className="block text-center text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">
          Infraestrutura & Qualidade
        </span>
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch max-w-4xl mx-auto">
          {[
            {
              icon: <Database size={18} />,
              title: 'Banco de Dados em Nuvem',
              desc: 'Supabase — armazenamento seguro de chamados e histórico.',
              color: 'text-slate-600',
            },
            {
              icon: <Brain size={18} />,
              title: 'Agente de Triagem com IA',
              desc: 'Coleta automática de dados via conversa no WhatsApp.',
              color: 'text-blue-600',
            },
            {
              icon: <ShieldCheck size={18} />,
              title: 'Monitoramento & Suporte',
              desc: 'Reconexão automática, logs e suporte técnico contínuo.',
              color: 'text-yellow-500',
            },
            {
              icon: <GitBranch size={18} />,
              title: 'Deploy & CI/CD',
              desc: 'Vercel · GitHub Actions — deploy seguro e rápido.',
              color: 'text-indigo-500',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex-1 bg-white border-2 border-slate-200 rounded-xl p-4 shadow-sm flex flex-col"
            >
              <div className={`flex items-center gap-2 mb-2 ${item.color}`}>
                {item.icon}
                <h3 className="font-bold text-slate-800 text-sm">{item.title}</h3>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ─── Scope ────────────────────────────────────────────────────────────────────

const ScopeSection: React.FC = () => (
  <section className="min-h-screen w-full snap-start flex flex-col items-center justify-center bg-white pb-16 pt-24 px-8 text-slate-800">
    <div className="w-full max-w-7xl mb-10 text-center">
      <SectionTag text="04 // Escopo & Garantias" />
      <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mt-2">Escopo do MVP Operacional</h2>
      <p className="text-slate-500 max-w-2xl mx-auto mt-3 text-base">
        Foco total em resolver a necessidade principal — rápido e com investimento acessível.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl">
      {/* Incluído */}
      <div className="bg-yellow-50/50 border-2 border-yellow-200 rounded-2xl p-6 shadow-sm flex flex-col hover:shadow-md transition-all">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-yellow-400 rounded-lg text-zinc-900">
            <CheckCircle2 size={22} />
          </div>
          <h3 className="font-bold text-slate-800 text-xl">Incluído no MVP</h3>
        </div>
        <div className="space-y-4 flex-1">
          {[
            {
              title: 'Conexão WhatsApp',
              items: ['Autenticação por QR Code', 'Monitoramento da sessão', 'Reconexão automática'],
            },
            {
              title: 'Triagem Automatizada',
              items: ['Nome · Telefone · Cidade', 'Veículo / Modelo / Ano', 'Tipo e descrição da ocorrência'],
            },
            {
              title: 'Painel de Gestão',
              items: [
                'Lista e filtro de chamados',
                'Detalhes e histórico do atendimento',
                'Registro de diagnóstico técnico',
                'Envio de resposta via WhatsApp',
              ],
            },
            {
              title: 'Dashboard',
              items: ['Chamados abertos / concluídos', 'Chamados em andamento', 'Tipos de ocorrência'],
            },
          ].map((group, i) => (
            <div key={i}>
              <h4 className="font-bold text-slate-700 text-sm border-b border-yellow-100 pb-1 mb-2">{group.title}</h4>
              <ul className="text-xs text-slate-600 space-y-1 list-disc pl-4">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Fora de escopo */}
      <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col hover:shadow-md transition-all">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-slate-400 rounded-lg text-white">
            <AlertTriangle size={22} />
          </div>
          <h3 className="font-bold text-slate-800 text-xl">Fora do Escopo</h3>
        </div>
        <div className="space-y-4 flex-1">
          <p className="text-xs text-slate-500 italic mb-2">Não fazem parte desta fase:</p>
          <ul className="text-xs text-slate-600 space-y-2">
            {[
              'CRM completo',
              'Múltiplos canais além do WhatsApp',
              'Aplicativo mobile nativo (iOS/Android)',
              'Integração com ERP',
              'BI avançado',
              'Automações comerciais complexas',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-yellow-600/70 font-medium">
                <div className="w-1 h-1 bg-red-400 rounded-full shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-4 p-3 bg-white border border-slate-200 rounded-xl text-[10px] text-slate-400">
            *Esses itens poderão ser avaliados em fases futuras.
          </div>
        </div>
      </div>

      {/* Suporte & SLA */}
      <div className="bg-indigo-50/50 border-2 border-indigo-200 rounded-2xl p-6 shadow-sm flex flex-col hover:shadow-md transition-all">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-600 rounded-lg text-white">
            <Clock size={22} />
          </div>
          <h3 className="font-bold text-slate-800 text-xl">Suporte & SLA</h3>
        </div>
        <div className="space-y-4 flex-1">
          <div className="bg-white p-3 rounded-xl border border-indigo-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">Disponibilidade</span>
            <span className="text-xs font-black text-indigo-600">99.5% Uptime</span>
          </div>
          <div className="bg-white p-3 rounded-xl border border-indigo-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">Resp. Suporte</span>
            <span className="text-xs font-black text-indigo-600">&lt; 24 Horas</span>
          </div>
          <div>
            <h4 className="font-bold text-slate-700 text-xs mb-2 mt-4">Mensalidade Inclui:</h4>
            <ul className="text-[11px] text-slate-600 space-y-1.5 list-disc pl-4">
              <li>Manutenção e correção de bugs</li>
              <li>Suporte técnico contínuo</li>
              <li>Operação da infraestrutura em nuvem</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div className="mt-10 w-full max-w-7xl">
      <div className="bg-slate-900 text-white p-6 rounded-3xl flex flex-col md:flex-row items-center gap-8 w-full shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 blur-[60px] rounded-full" />
        <div className="flex-1">
          <h4 className="text-yellow-400 font-bold uppercase tracking-widest text-[10px] mb-2">Critério de Entrega</h4>
          <p className="text-slate-200 text-sm leading-relaxed">
            O projeto será considerado concluído quando o sistema estiver em produção, com WhatsApp conectado, triagem
            funcional e painel de gestão acessível pela equipe da Bump Amortecedores.
          </p>
        </div>
        <div className="w-px h-16 bg-slate-800 hidden md:block" />
        <div className="flex-1 italic text-slate-400 text-xs">
          "Esta proposta contempla o MVP operacional. Funcionalidades adicionais poderão ser avaliadas em fases futuras
          conforme o crescimento da operação."
        </div>
      </div>
    </div>
  </section>
);

// ─── Strategy / Roadmap ───────────────────────────────────────────────────────

const StrategySection: React.FC = () => (
  <section className="h-screen w-full snap-start flex flex-col justify-center bg-slate-50 px-12 md:px-24 pt-16">
    <div className="max-w-7xl mx-auto w-full">
      <div className="mb-10">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}>
          <SectionTag text="05 // Execução" />
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Roadmap de Implantação
          </h2>
          <p className="text-slate-500 text-sm mt-2">Prazo estimado: 3 a 5 semanas.</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          {
            step: 'Etapa 1',
            title: 'Mapeamento Final',
            desc: 'Definição dos campos de triagem, fluxo de chamados e configuração do número WhatsApp.',
            icon: <Search />,
            duration: '1 semana',
            highlight: false,
          },
          {
            step: 'Etapa 2',
            title: 'Construção do MVP',
            desc: 'Desenvolvimento do painel web, banco de dados, integração com WhatsApp e agente de triagem.',
            icon: <Cpu />,
            duration: '2–3 semanas',
            highlight: false,
          },
          {
            step: 'Etapa 3',
            title: 'Testes e Ajustes',
            desc: 'Validação do fluxo completo, testes com a equipe da Bump e refinamentos antes do go-live.',
            icon: <CheckCircle2 />,
            duration: '1 semana',
            highlight: true,
          },
          {
            step: 'Etapa 4',
            title: 'Entrada em Produção',
            desc: 'Ativação do sistema, treinamento operacional e monitoramento inicial da operação.',
            icon: <Rocket />,
            duration: '1 semana',
            highlight: false,
          },
        ].map((s, i) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className={`p-8 rounded-xl border transition-all cursor-default flex flex-col h-full ${
              s.highlight
                ? 'border-yellow-400/40 bg-white shadow-lg ring-1 ring-yellow-400/10'
                : 'border-slate-200 bg-white shadow-sm'
            }`}
          >
            <motion.div
              whileHover={{ rotate: 10 }}
              className={`mb-6 ${s.highlight ? 'text-yellow-600' : 'text-slate-400'}`}
            >
              {s.icon}
            </motion.div>
            <div className="flex justify-between items-center mb-3">
              <p
                className={`text-[10px] font-bold uppercase tracking-widest ${
                  s.highlight ? 'text-yellow-600' : 'text-slate-500'
                }`}
              >
                {s.step}
              </p>
              <span
                className={`text-[9px] px-2 py-0.5 rounded-full font-black border ${
                  s.highlight
                    ? 'bg-yellow-100 border-yellow-400 text-yellow-600'
                    : 'bg-slate-100 border-slate-300 text-slate-600'
                }`}
              >
                {s.duration}
              </span>
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-3 leading-tight">{s.title}</h4>
            <p className="text-sm text-slate-600 leading-relaxed font-medium flex-1">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Investment ───────────────────────────────────────────────────────────────

const ProtocolSection: React.FC = () => (
  <section className="h-screen w-full snap-start flex flex-col justify-center bg-white px-8 md:px-12 pt-16">
    <div className="max-w-5xl w-full mx-auto h-full flex flex-col py-4">
      <div className="text-center mb-6 shrink-0">
        <SectionTag text="06 // Investimento" />
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-2">
          Proposta Comercial
        </h2>
        <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.2em]">
          Simples · Acessível · Focado no resultado
        </p>
      </div>

      <div className="w-full flex-grow flex flex-col gap-6 justify-center min-h-0">
        {/* Setup */}
        <motion.div
          whileHover={{ borderColor: 'rgba(234,179,8,0.4)', boxShadow: '0 20px 25px -5px rgba(234,179,8,0.1)' }}
          className="bg-white border-2 border-slate-200 shadow-xl rounded-3xl p-6 lg:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shrink-0 transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 lg:w-14 lg:h-14 bg-yellow-400 rounded-2xl flex items-center justify-center text-zinc-900 shadow-lg">
              <Layers size={24} />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">
                Setup de Implantação
              </span>
              <h3 className="text-2xl lg:text-3xl font-black text-slate-900 tracking-tight leading-none mt-1">
                Desenvolvimento & Integração
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Inclui desenvolvimento, integração com WhatsApp e implantação do sistema.
              </p>
            </div>
          </div>
          <div className="flex items-baseline gap-1 bg-slate-50 px-6 py-3 rounded-2xl shrink-0">
            <span className="text-slate-500 text-lg font-bold">R$</span>
            <span className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tighter">6.900</span>
            <span className="text-xs text-slate-400 font-bold uppercase ml-1">único</span>
          </div>
        </motion.div>

        {/* Mensalidade */}
        <motion.div
          whileHover={{ borderColor: 'rgba(234,179,8,0.4)' }}
          className="bg-white border-2 border-slate-200 shadow-lg rounded-3xl p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shrink-0 transition-all"
        >
          <div className="flex items-center gap-5 shrink-0">
            <div className="w-12 h-12 lg:w-14 lg:h-14 bg-yellow-50 rounded-2xl flex items-center justify-center text-yellow-600 border-2 border-yellow-100 shadow-inner">
              <Activity size={24} />
            </div>
            <div>
              <span className="text-[10px] text-yellow-600 font-black uppercase tracking-[0.2em]">Mensalidade</span>
              <div className="flex items-baseline gap-2 mt-1">
                <h3 className="text-2xl lg:text-3xl font-black text-slate-900 tracking-tight leading-none">
                  Manutenção & Infraestrutura
                </h3>
                <span className="text-3xl lg:text-4xl font-black text-yellow-600 tracking-tighter ml-2 lg:ml-4">
                  R$ 897
                </span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">/ Mês</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 lg:border-l-2 lg:border-slate-100 lg:pl-8">
            {[
              'Manutenção e correção de bugs',
              'Suporte técnico pós go-live',
              'Operação da infraestrutura em nuvem',
              'Monitoramento e reconexão automática',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 size={16} className="text-yellow-500 shrink-0" />
                <span className="text-sm font-bold text-slate-700 leading-tight">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Benefícios */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 shrink-0">
          {[
            'Organização do atendimento',
            'Redução de controles manuais',
            'Velocidade de resposta',
            'Histórico consolidado',
            'Visibilidade da operação',
            'Base estruturada de dados',
          ].map((b, i) => (
            <div
              key={i}
              className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center text-xs font-bold text-slate-600 flex items-center justify-center gap-1.5"
            >
              <Check size={12} className="text-yellow-500 shrink-0" />
              {b}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-slate-900 border border-slate-800 p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shrink-0 rounded-3xl shadow-2xl mt-6 w-full">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/20 blur-[80px] rounded-full pointer-events-none" />
        <div className="flex items-center gap-4 relative z-10">
          <div className="flex flex-col">
            <p className="text-white text-lg lg:text-xl font-black tracking-tight">
              Próximos passos: aprovação e kickoff.
            </p>
            <p className="text-yellow-400 text-sm font-medium mt-1">
              Após aprovação: reunião de kickoff &rarr; definição dos fluxos &rarr; início da implantação.
            </p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(234,179,8,0.4)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() =>
            window.open(
              'https://wa.me/5551994195853?text=Ol%C3%A1!%20Gostaria%20de%20aprovar%20a%20proposta%20da%20Bump%20Amortecedores%20e%20agendar%20o%20Kickoff.',
              '_blank'
            )
          }
          className="w-full md:w-auto px-10 py-4 lg:px-12 lg:py-5 bg-yellow-400 text-zinc-950 font-black text-sm uppercase tracking-widest rounded-2xl shadow-lg transition-all flex items-center justify-center gap-3 z-10 shrink-0 whitespace-nowrap"
        >
          Aprovar Proposta
          <ChevronRight size={20} strokeWidth={3} />
        </motion.button>
      </div>
    </div>
  </section>
);

// ─── Loader ───────────────────────────────────────────────────────────────────

const CorporateLoader: React.FC = () => (
  <div className="h-screen w-full bg-zinc-950 flex flex-col items-center justify-center font-sans antialiased">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center w-72">
      <div className="flex justify-center mb-10">
        <div className="relative flex items-center justify-center">
          <motion.img
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            src="https://static.wixstatic.com/media/57814d_b3286aa0e9f84fc9a0896807600c6e15~mv2_d_5809_2114_s_2.png/v1/fill/w_500,h_182,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Bump%20logo%20oficial%20png.png"
            alt="Bump Amortecedores"
            className="h-12 w-auto object-contain relative z-10"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              const sib = (e.target as HTMLImageElement).nextElementSibling as HTMLElement | null;
              if (sib) sib.style.display = 'flex';
            }}
          />
          <div className="hidden items-center gap-2 relative z-10">
            <LayoutDashboard className="text-yellow-400" size={32} strokeWidth={2.5} />
            <span className="text-3xl font-black tracking-tighter text-white">Bump</span>
          </div>
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-yellow-400 blur-3xl -z-10"
          />
        </div>
      </div>
      <p className="text-[10px] text-zinc-500 uppercase tracking-[0.4em] font-black mb-8">
        Carregando Proposta
      </p>
      <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
          className="h-full bg-yellow-400"
        />
      </div>
      <div className="flex justify-between mt-3 text-[8px] font-black text-zinc-600 uppercase tracking-tighter">
        <span>AltraHub OK</span>
        <span>Proposta OK</span>
        <span>Pronto</span>
      </div>
    </motion.div>
  </div>
);

// ─── Footer ───────────────────────────────────────────────────────────────────

const Footer: React.FC<{ onSecurityClick: () => void }> = ({ onSecurityClick }) => (
  <footer className="w-full bg-slate-900 rounded-t-[2rem] pt-16 pb-12 px-8 snap-start mt-auto relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-400/10 blur-[100px] rounded-full pointer-events-none" />
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 relative z-10">
      <div className="flex flex-col items-start gap-6 max-w-sm">
        <a
          href="https://altrahub.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform hover:scale-105"
        >
          <img src="/altrahub-logo-light.svg" alt="AltraHub" className="h-8 w-auto" />
        </a>
        <p className="text-slate-400 text-sm font-medium leading-relaxed">
          Especialistas em transformar processos operacionais em fluxos digitais eficientes. Soluções sob medida
          para empresas que precisam de resultado rápido com investimento acessível.
        </p>
      </div>
      <div className="flex flex-col md:items-end gap-6 h-full justify-between">
        <div className="flex flex-col md:items-end gap-4">
          <span className="text-[10px] font-black text-yellow-500 uppercase tracking-[0.3em]">Nossos Canais</span>
          <a
            href="https://altrahub.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest hover:text-yellow-400 transition-colors"
          >
            Conheça o Site Oficial
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <button
            onClick={onSecurityClick}
            className="group flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest hover:text-yellow-400 transition-colors mt-2"
          >
            Relatório de Segurança & LGPD
            <ShieldCheck size={14} />
          </button>
        </div>
        <div className="flex flex-col md:items-end gap-1 pt-6 border-t border-slate-800 w-full">
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">
            © 2026 AltraHub Software House
          </p>
          <a
            href="https://altrahub.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-[11px] font-black hover:text-yellow-400 transition-colors"
          >
            www.altrahub.com.br
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default ProposalPage;
