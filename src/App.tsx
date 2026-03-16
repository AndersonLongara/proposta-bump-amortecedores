import React, { useState } from 'react';
import ProposalPage from './ProposalPage';
import LoginPage from './pages/Login';
import Layout from './components/Layout';
import DashboardPage from './pages/Dashboard';
import ChamadosPage from './pages/Chamados';
import KanbanPage from './pages/Kanban';
import ChamadoDetalhePage from './pages/ChamadoDetalhe';
import TriagemPage from './pages/Triagem';
import WhatsAppPage from './pages/WhatsApp';
import ClientesPage from './pages/Clientes';
import RelatoriosPage from './pages/Relatorios';
import ConfiguracoesPage from './pages/Configuracoes';
import type { Page, NavigateFn } from './types';

type AppView = 'proposal' | 'demo';

const App: React.FC = () => {
  const [appView, setAppView] = useState<AppView>('proposal');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  if (appView === 'proposal') {
    return <ProposalPage onDemoClick={() => setAppView('demo')} />;
  }

  const navigate: NavigateFn = (page: Page, ticketId?: string) => {
    setCurrentPage(page);
    if (ticketId !== undefined) setSelectedTicketId(ticketId);
  };

  const backToProposal = () => { setAppView('proposal'); setIsLoggedIn(false); };

  if (!isLoggedIn) return <LoginPage onLogin={() => setIsLoggedIn(true)} onBackToProposal={backToProposal} />;

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <DashboardPage onNavigate={navigate} />;
      case 'chamados': return <ChamadosPage onNavigate={navigate} />;
      case 'kanban': return <KanbanPage onNavigate={navigate} />;
      case 'chamado-detalhe': return <ChamadoDetalhePage ticketId={selectedTicketId} onNavigate={navigate} />;
      case 'triagem': return <TriagemPage onNavigate={navigate} />;
      case 'whatsapp': return <WhatsAppPage />;
      case 'clientes': return <ClientesPage onNavigate={navigate} />;
      case 'relatorios': return <RelatoriosPage />;
      case 'configuracoes': return <ConfiguracoesPage />;
      default: return <DashboardPage onNavigate={navigate} />;
    }
  };

  return <Layout currentPage={currentPage} onNavigate={navigate} onBackToProposal={backToProposal}>{renderPage()}</Layout>;
};

export default App;
