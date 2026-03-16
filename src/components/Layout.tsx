import React, { useState } from 'react';
import {
  LayoutDashboard,
  MessageSquare,
  Columns2,
  Bot,
  Users,
  MessageCircle,
  BarChart2,
  Settings,
  Bell,
  ChevronDown,
  Zap,
  ArrowLeft,
} from 'lucide-react';
import type { Page, NavigateFn } from '../types';

const NAV_ITEMS: { page: Page; label: string; icon: React.ReactNode; badge?: number }[] = [
  { page: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={16} /> },
  { page: 'chamados', label: 'Chamados', icon: <MessageSquare size={16} />, badge: 12 },
  { page: 'kanban', label: 'Kanban', icon: <Columns2 size={16} /> },
  { page: 'triagem', label: 'Triagem IA', icon: <Bot size={16} /> },
  { page: 'clientes', label: 'Clientes', icon: <Users size={16} /> },
  { page: 'whatsapp', label: 'WhatsApp', icon: <MessageCircle size={16} /> },
  { page: 'relatorios', label: 'Relatórios', icon: <BarChart2 size={16} /> },
  { page: 'configuracoes', label: 'Configurações', icon: <Settings size={16} /> },
];

const PAGE_TITLES: Record<Page, string> = {
  dashboard: 'Dashboard',
  chamados: 'Chamados',
  kanban: 'Kanban',
  'chamado-detalhe': 'Chamados',
  triagem: 'Triagem IA',
  clientes: 'Clientes',
  whatsapp: 'WhatsApp',
  relatorios: 'Relatórios',
  configuracoes: 'Configurações',
};

interface LayoutProps {
  currentPage: Page;
  onNavigate: NavigateFn;
  onBackToProposal: () => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentPage, onNavigate, onBackToProposal, children }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);

  const activeNavPage =
    currentPage === 'chamado-detalhe' ? 'chamados' : currentPage === 'kanban' ? 'kanban' : currentPage;

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#f1f5f9' }}>
      {/* Sidebar */}
      <aside
        className="w-60 flex-shrink-0 flex flex-col h-full"
        style={{
          background: '#1a1a1a',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Logo */}
        <div
          className="flex flex-col gap-1 px-5 py-4 flex-shrink-0"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          <img
            src="/bump-logo.png"
            alt="Bump Amortecedores"
            style={{ height: 30, width: 'auto', maxWidth: 140, objectFit: 'contain' }}
          />
          <div className="text-xs leading-none" style={{ color: '#475569' }}>
            Atendimento via WhatsApp
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto custom-scrollbar">
          <div className="mb-1">
            <p
              className="text-xs font-semibold uppercase tracking-widest px-3 mb-3"
              style={{ color: '#334155' }}
            >
              Menu
            </p>
            <div className="flex flex-col gap-0.5">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.page}
                  onClick={() => onNavigate(item.page)}
                  className={`bc-sidebar-link ${activeNavPage === item.page ? 'active' : ''}`}
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && activeNavPage !== item.page && (
                    <span
                      className="text-xs font-semibold px-1.5 py-0.5 rounded-full"
                      style={{ background: 'rgba(244,208,0,0.25)', color: '#7a6800' }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* WhatsApp status indicator */}
        <div
          className="px-4 py-3 flex-shrink-0"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md flex items-center justify-center bg-emerald-500/10">
              <Zap size={11} className="text-emerald-400" />
            </div>
            <div>
              <p className="text-xs font-medium text-emerald-400 leading-none">WhatsApp ativo</p>
              <p style={{ color: '#475569', fontSize: 11, marginTop: 2 }}>+55 (11) 9 4400-2200</p>
            </div>
          </div>
        </div>

        {/* User section */}
        <div
          className="px-3 pb-4 flex-shrink-0"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 12 }}
        >
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white"
              style={{ background: '#1d4ed8' }}
            >
              CF
            </div>
            <div className="flex-1 text-left min-w-0">
              <p className="text-sm font-medium text-slate-300 leading-none truncate">
                Carlos Ferreira
              </p>
              <p className="text-xs leading-none mt-0.5 truncate" style={{ color: '#475569' }}>
                Atendente
              </p>
            </div>
            <ChevronDown size={14} style={{ color: '#475569' }} />
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header
          className="flex-shrink-0 flex items-center justify-between px-8 h-14"
          style={{
            background: '#ffffff',
            borderBottom: '1px solid rgba(0,0,0,0.07)',
          }}
        >
          <div>
            <h1 className="text-lg font-semibold text-gray-900 leading-none">
              {PAGE_TITLES[currentPage]}
            </h1>
            <p className="text-xs mt-0.5 leading-none" style={{ color: '#475569' }}>
              Bump Amortecedores · Central de Atendimento
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onBackToProposal}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors hover:bg-gray-100"
              style={{ color: '#64748b', border: '1px solid rgba(0,0,0,0.09)', background: '#f8fafc' }}
            >
              <ArrowLeft size={13} />
              Proposta
            </button>
            <button className="relative w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors">
              <Bell size={16} style={{ color: '#64748b' }} />
              <span
                className="absolute top-1 right-1 w-2 h-2 rounded-full"
                style={{ background: '#F4D000', border: '1.5px solid #ffffff' }}
              />
            </button>

            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ background: '#1d4ed8' }}
              >
                CF
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto custom-scrollbar" style={{ background: '#f1f5f9' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
