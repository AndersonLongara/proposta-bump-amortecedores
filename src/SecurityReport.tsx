import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  ArrowLeft, 
  FileKey, 
  Database, 
  Server, 
  Fingerprint,
  EyeOff,
  History,
  Activity,
  CheckCircle2,
  Box,
  GlobeLock,
  Network,
  Smartphone,
  Cloud,
  Headphones,
  Zap,
  Gauge,
  TrendingUp,
  Users,
  RefreshCw,
  Rocket
} from 'lucide-react';

interface SecurityReportProps {
  onBack: () => void;
}

const SecurityReport: React.FC<SecurityReportProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-red-500/30">
      {/* Navbar de Navegação */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 z-50 h-16 flex items-center justify-between px-8 shadow-sm">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Voltar para a Proposta
        </button>
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-red-500" size={20} />
          <span className="text-sm font-black tracking-widest text-white uppercase">AltraHub Security Center</span>
        </div>
      </nav>

      <main className="pt-24 pb-20">
        
        {/* Header Hero */}
        <section className="px-8 md:px-16 max-w-7xl mx-auto mb-20 text-center flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-red-500/10 rounded-3xl border border-red-500/30 flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(16,185,129,0.2)]"
          >
            <ShieldCheck className="text-red-400" size={40} />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6"
          >
            Confiança Construída <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
              Linha a Linha.
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-400 font-medium max-w-2xl leading-relaxed"
          >
            O Portal Bump Amortecedores é entregue como <strong>MVP operacional na plataforma SaaS AltraHub</strong> — segurança enterprise desde o dia 1, com evolução contínua. Cada melhoria lançada é disponibilizada automaticamente para todos os clientes ativos, sem custo adicional de desenvolvimento.
          </motion.p>
        </section>

        {/* Banner de Uptime */}
        <section className="px-8 md:px-16 max-w-7xl mx-auto mb-32">
          <div className="bg-gradient-to-r from-red-900/40 via-slate-800 to-slate-900 border border-red-500/20 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_0_30px_rgba(16,185,129,0.1)]">
            <div>
              <h3 className="text-2xl font-black text-white tracking-tight mb-2">Garantia Contratual (SLA)</h3>
              <p className="text-slate-400 font-medium max-w-lg">Como plataforma SaaS, a AltraHub garante disponibilidade crítica desde o dia 1, com performance contratada, sustentação assistida e melhoria contínua entregue automaticamente — sem nenhum esforço adicional da Bump Amortecedores.</p>
            </div>
            <div className="flex gap-8 shrink-0">
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-black text-red-400 tracking-tighter drop-shadow-[0_0_15px_rgba(16,185,129,0.4)] block">99.5%</p>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 block">Uptime Garantido</span>
              </div>
              <div className="w-px bg-slate-700"></div>
              <div className="text-center tracking-tighter">
                <p className="text-4xl md:text-5xl font-black text-red-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.4)] block">90d</p>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 block">Suporte Pós Go-Live</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Linhas de Defesa */}
        <section className="px-8 md:px-16 max-w-7xl mx-auto mb-32">
          <div className="mb-12">
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest mb-2 block">MVP Operacional</span>
            <h2 className="text-3xl font-black text-white tracking-tight">3 Pilares do MVP Operacional</h2>
            <p className="text-slate-400 mt-3 max-w-2xl font-medium">Fluxo desenhado para a primeira fase: o agente de triagem no WhatsApp captura os dados estruturados, o painel web centraliza a gestão e os agentes da Bump resolvem cada caso com contexto completo.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
             <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-slate-800/40 border border-slate-700 p-8 rounded-[2rem] relative overflow-hidden group hover:border-red-500/30 transition-all flex flex-col">
                <div className="flex items-center justify-between mb-6">
                   <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-400 border border-red-500/20">
                     <Smartphone size={24} />
                   </div>
                   <span className="text-[10px] font-black tracking-widest bg-red-500/20 text-red-400 px-3 py-1 rounded-full uppercase">1ª Linha</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors">Triagem via WhatsApp</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-medium mb-4 flex-1">Agente inteligente no WhatsApp captura nome, veículo, cidade, tipo e descrição da ocorrência automaticamente — sem intervenção humana na coleta inicial de dados.</p>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mt-6 pt-6 border-t border-slate-700/50">
                  <Zap size={14} className="text-red-500" /> Resposta SLA: <span className="text-white">&lt; 2s</span>
                </div>
             </motion.div>

             <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }} className="bg-slate-800/40 border border-slate-700 p-8 rounded-[2rem] relative overflow-hidden group hover:border-red-500/30 transition-all flex flex-col">
                <div className="flex items-center justify-between mb-6">
                   <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-400 border border-red-500/20">
                     <Cloud size={24} />
                   </div>
                   <span className="text-[10px] font-black tracking-widest bg-red-500/20 text-red-400 px-3 py-1 rounded-full uppercase">2ª Linha</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors">Painel de Gestão Web</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-medium mb-4 flex-1">Portal 100% web para listar, filtrar e gerenciar chamados. Histórico completo, registro de diagnóstico técnico e resposta direta via WhatsApp a partir do mesmo painel.</p>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mt-6 pt-6 border-t border-slate-700/50">
                  <Zap size={14} className="text-red-500" /> Carregamento SLA: <span className="text-white">&lt; 3s</span>
                </div>
             </motion.div>

             <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} viewport={{ once: true }} className="bg-slate-800/40 border border-slate-700 p-8 rounded-[2rem] relative overflow-hidden group hover:border-red-500/30 transition-all flex flex-col">
                <div className="flex items-center justify-between mb-6">
                   <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-400 border border-red-500/20">
                     <Headphones size={24} />
                   </div>
                   <span className="text-[10px] font-black tracking-widest bg-red-500/20 text-red-400 px-3 py-1 rounded-full uppercase">3ª Linha</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors">Agentes Bump Amortecedores</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-medium mb-4 flex-1">Transbordo humanizado preservando 100% do histórico (sem perda de contexto). Gestão unificada de exceções e reclamações complexas.</p>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mt-6 pt-6 border-t border-slate-700/50">
                  <Gauge size={14} className="text-red-500" /> CSAT Alvo: <span className="text-white">80% em 90d</span>
                </div>
             </motion.div>
          </div>
        </section>

        {/* Sec 1: Arquitetura AI-Native */}
        <section className="px-8 md:px-16 max-w-7xl mx-auto mb-32">
          <div className="mb-12">
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest mb-2 block">Camadas de Defesa</span>
            <h2 className="text-3xl font-black text-white tracking-tight">Arquitetura de Isolamento (Tenant AI)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Diagrama Esquerdo (Big Box) */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-8 bg-slate-800/40 border border-slate-700/60 p-8 rounded-[2rem] relative overflow-hidden flex flex-col justify-center min-h-[400px]"
            >
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/10 blur-[100px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3" />
              
              <div className="relative z-10 w-full">
                <div className="flex flex-col gap-4">
                  {/* Layer 1 */}
                  <div className="flex items-center gap-4 bg-slate-900/80 border border-slate-700 p-4 rounded-2xl relative shadow-lg">
                    <GlobeLock className="text-slate-400" size={24} />
                    <div>
                      <h4 className="font-bold text-white">WAF & DDoS Protection (Cloudflare)</h4>
                      <p className="text-xs text-slate-400 mt-1">Filtro de tráfego na borda. Bloqueio automático de anomalias.</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-center -my-2 opacity-50"><ArrowLeft className="rotate-[-90deg] text-red-500" size={20}/></div>
                  
                  {/* Layer 2 */}
                  <div className="flex items-center gap-4 bg-slate-900/80 border border-slate-700 p-4 rounded-2xl relative shadow-lg">
                    <Server className="text-slate-400" size={24} />
                    <div>
                      <h4 className="font-bold text-white">VPC Isolada (Rede Privada)</h4>
                      <p className="text-xs text-slate-400 mt-1">Apenas o Backend tem acesso ao banco de dados e APIs internas Bump Amortecedores.</p>
                    </div>
                  </div>

                  <div className="flex justify-center -my-2 opacity-50"><ArrowLeft className="rotate-[-90deg] text-red-500" size={20}/></div>

                  {/* Layer 3 - AI Enclave */}
                  <div className="flex items-center gap-4 bg-red-900/20 border border-red-500/30 p-5 rounded-2xl relative shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                    <Box className="text-red-400" size={28} />
                    <div>
                      <h4 className="font-bold text-red-100 flex items-center gap-2">
                        LLM Enclave (Processamento de IA)
                        <span className="text-[9px] bg-red-500/20 text-red-300 px-2 py-0.5 rounded uppercase tracking-widest border border-red-500/20">Zero Retention</span>
                      </h4>
                      <p className="text-xs text-red-200/70 mt-1">Os modelos não usam dados da Bump Amortecedores para treinamento. O histórico é encriptado via AES-256 e o token da OpenAI/Anthropic é estrito (Tier Enterprise).</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Boxes Direita */}
            <div className="md:col-span-4 flex flex-col gap-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex-1 bg-slate-800/40 border border-slate-700/60 p-8 rounded-[2rem]"
              >
                <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-400 mb-6 border border-red-500/20">
                  <Database size={24} />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">Encryption at Rest</h4>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">Os bancos de dados (PostgreSQL/Redis) são encriptados no nível do disco em datacenters com certificação ISO 27001 e SOC 2.</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
                className="flex-1 bg-slate-800/40 border border-slate-700/60 p-8 rounded-[2rem]"
              >
                <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-400 mb-6 border border-red-500/20">
                  <Network size={24} />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">Criptografia in-Transit</h4>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">Todo tráfego entre o cliente, o portal e as APIs da Bump Amortecedores ocorre via TLS 1.3 obrigatório. Nenhum payload descriptografado transita em rede aberta.</p>
              </motion.div>
            </div>

          </div>
        </section>

        {/* Sec 2: LGPD Compliance (Grid de Bento) */}
        <section className="px-8 md:px-16 max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest mb-2 block">Conformidade Legal</span>
            <h2 className="text-3xl font-black text-white tracking-tight">Preparação LGPD Nativa</h2>
            <p className="text-slate-400 mt-3 max-w-2xl font-medium">Desde a base de dados até ao prompt da inteligência artificial, construímos fluxos auditáveis para atender todos os pilares da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {[
              {
                icon: <FileKey />,
                title: "Consentimento e Termos",
                desc: "Gestão inteligente de aceite das Políticas de Privacidade. Versionamento automático para caso haja disputa com usuários.",
                highlight: true
              },
              {
                icon: <Fingerprint />,
                title: "Anonimização de IA",
                desc: "PII (Personally Identifiable Information) como CPFs ou Cartões são hasheados/mascarados antes de atingir os motores NLP."
              },
              {
                icon: <EyeOff />,
                title: "Direito ao Esquecimento",
                desc: "APIs prontas para apagar de forma irreversível registros de usuários (em cache ou DBs) caso demandem exclusão de dados."
              },
              {
                icon: <History />,
                title: "Auditoria Restrita (Logs)",
                desc: "Registro imutável (Audit Trail) de 'quem acessou qual dado e quando'. Essencial para comprovação perante a ANPD."
              },
              {
                icon: <CheckCircle2 />,
                title: "Zero Data Sharing",
                desc: "Garantia contratual de que os relatórios, fluxos financeiros e conversas no chatbot jamais serão vendidos ou compartilhados."
              },
              {
                icon: <Activity />,
                title: "Monitoramento Ativo",
                desc: "Sistemas IDS (Intrusion Detection) rodando 24/7. Em caso de brecha, alertas instantâneos para mitigação proativa."
              }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className={`p-8 rounded-[2rem] border transition-all ${
                  item.highlight 
                    ? 'bg-gradient-to-br from-red-900/40 to-slate-900 border-red-500/30 shadow-[0_0_20px_rgba(16,185,129,0.05)]' 
                    : 'bg-slate-800/20 border-slate-700/50 hover:bg-slate-800/40'
                }`}
              >
                <div className={`mb-6 ${item.highlight ? 'text-red-400' : 'text-slate-500'}`}>
                  {React.cloneElement(item.icon, { size: 32 })}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}

          </div>
        </section>

        {/* SaaS — Crescimento Automático */}
        <section className="px-8 md:px-16 max-w-7xl mx-auto mt-32 mb-20">
          <div className="mb-12">
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest mb-2 block">Modelo de Plataforma</span>
            <h2 className="text-3xl font-black text-white tracking-tight">SaaS — Todo Cliente Evolui Junto</h2>
            <p className="text-slate-400 mt-3 max-w-2xl font-medium">
              A AltraHub não é um projeto customizado entregue e esquecido. É uma plataforma em evolução contínua: cada melhoria lançada é disponibilizada automaticamente para todos os clientes ativos, sem custo adicional de desenvolvimento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {[
              {
                icon: <RefreshCw size={24} />,
                title: 'Atualizações Automáticas',
                desc: 'Novas funcionalidades são empacotadas em releases e entregues sem nenhuma ação da Bump Amortecedores. Sem retrabalho, sem downtime planejado.',
              },
              {
                icon: <Users size={24} />,
                title: 'Infraestrutura Compartilhada',
                desc: 'O custo operacional da nuvem, monitoramento e segurança é diluído entre os clientes da plataforma — preço acessível sem abrir mão de performance enterprise.',
              },
              {
                icon: <TrendingUp size={24} />,
                title: 'Roadmap Guiado pelo Uso Real',
                desc: 'As dores reais da operação da Bump influenciam diretamente as próximas funcionalidades. O produto evolui com quem usa.',
              },
              {
                icon: <Gauge size={24} />,
                title: 'Escalabilidade Elástica',
                desc: 'Começa no MVP e cresce com o volume da operação. Sem migração manual — a plataforma escala horizontalmente de forma transparente.',
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                viewport={{ once: true }}
                className="bg-slate-800/40 border border-slate-700 p-8 rounded-[2rem] group hover:border-red-500/30 transition-all flex flex-col gap-4"
              >
                <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-400 border border-red-500/20">
                  {card.icon}
                </div>
                <h4 className="text-xl font-bold text-white">{card.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">{card.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Roadmap SaaS */}
          <div className="bg-gradient-to-br from-slate-800/60 to-slate-900 border border-slate-700 rounded-[2rem] p-8 md:p-12">
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Rocket className="text-red-400 shrink-0" size={22} />
              <h3 className="text-xl font-bold text-white">Próximos releases da plataforma</h3>
              <span className="text-[9px] font-black tracking-widest bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full uppercase border border-red-500/20">SaaS Roadmap</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { label: 'CRM Completo', desc: 'Histórico 360° do cliente', priority: 'Em Breve' },
                { label: 'Múltiplos Canais', desc: 'Instagram, e-mail e telefone', priority: 'Em Breve' },
                { label: 'BI & Relatórios', desc: 'Dashboards avançados de operação', priority: 'Em Breve' },
                { label: 'Integração ERP', desc: 'Sync com sistemas de estoque', priority: 'Planejado' },
                { label: 'App Mobile', desc: 'iOS e Android nativo', priority: 'Planejado' },
                { label: 'Automações Comerciais', desc: 'Régua de follow-up e cobrança', priority: 'Planejado' },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-slate-900/60 border border-slate-700/50 p-5 rounded-2xl"
                >
                  <span className={`inline-block text-[8px] font-black tracking-widest px-2 py-0.5 rounded-full uppercase mb-3 border ${
                    feature.priority === 'Em Breve'
                      ? 'bg-red-500/20 text-red-400 border-red-500/20'
                      : 'bg-slate-700/60 text-slate-500 border-slate-600/50'
                  }`}>
                    {feature.priority}
                  </span>
                  <h5 className="text-sm font-bold text-white mb-1">{feature.label}</h5>
                  <p className="text-xs text-slate-500">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-8 italic">* Funcionalidades do roadmap são disponibilizadas automaticamente para todos os clientes ativos da plataforma AltraHub, sem custo adicional de desenvolvimento.</p>
          </div>
        </section>

      </main>
    </div>
  );
};

export default SecurityReport;
