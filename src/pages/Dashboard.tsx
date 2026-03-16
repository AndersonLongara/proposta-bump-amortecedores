import React from 'react';
import {
  MessageCircle,
  Clock,
  Wrench,
  DollarSign,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  TrendingUp,
  ChevronRight,
} from 'lucide-react';
import { StatusBadge, PriorityBadge } from '../components/Badge';
import { mockTickets } from '../data';
import type { NavigateFn } from '../types';

const weeklyData = [
  { day: 'Seg', value: 18 },
  { day: 'Ter', value: 24 },
  { day: 'Qua', value: 19 },
  { day: 'Qui', value: 28 },
  { day: 'Sex', value: 32 },
  { day: 'Sáb', value: 14 },
  { day: 'Dom', value: 6 },
];
const weekMax = Math.max(...weeklyData.map((d) => d.value));

const categoryData = [
  { name: 'Dúvida técnica', count: 36, color: '#6366f1' },
  { name: 'Orçamento', count: 28, color: '#f59e0b' },
  { name: 'Aplicação correta', count: 24, color: '#10b981' },
  { name: 'Produto sob medida', count: 19, color: '#8b5cf6' },
  { name: 'Preparação off-road', count: 12, color: '#F4D000' },
];
const catMax = 36;

const pendingTickets = mockTickets
  .filter((t) => t.status === 'novo-contato' || t.status === 'aguardando-cliente')
  .slice(0, 3);

interface DashboardPageProps {
  onNavigate: NavigateFn;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const recentTickets = [...mockTickets].slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900" style={{ letterSpacing: '-0.02em' }}>
              Visão geral
            </h2>
            <p className="text-sm mt-1" style={{ color: '#64748b' }}>
              Segunda-feira, 16 de março de 2026 · Atualizado há 2 min
            </p>
          </div>
          <button
            onClick={() => onNavigate('chamados')}
            className="bc-btn-secondary text-sm"
          >
            Ver todos os chamados
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <div className="page-content flex flex-col gap-6">
        {/* Metric cards */}
        <div className="grid grid-cols-5 gap-4">
          {[
            {
              label: 'Novos contatos',
              value: 7,
              delta: '+3 hoje',
              icon: <MessageCircle size={18} className="text-blue-400" />,
              iconBg: 'rgba(59,130,246,0.1)',
              deltaColor: '#3b82f6',
            },
            {
              label: 'Em triagem',
              value: 12,
              delta: '4 aguardando IA',
              icon: <Clock size={18} className="text-amber-400" />,
              iconBg: 'rgba(245,158,11,0.1)',
              deltaColor: '#f59e0b',
            },
            {
              label: 'Análise técnica',
              value: 8,
              delta: '2 em alta prioridade',
              icon: <Wrench size={18} className="text-purple-400" />,
              iconBg: 'rgba(139,92,246,0.1)',
              deltaColor: '#a78bfa',
            },
            {
              label: 'Em orçamento',
              value: 5,
              delta: 'R$ 24.000 potencial',
              icon: <DollarSign size={18} className="text-cyan-400" />,
              iconBg: 'rgba(34,211,238,0.1)',
              deltaColor: '#22d3ee',
            },
            {
              label: 'Concluídos hoje',
              value: 14,
              delta: '+2 vs ontem',
              icon: <CheckCircle2 size={18} className="text-emerald-400" />,
              iconBg: 'rgba(16,185,129,0.1)',
              deltaColor: '#10b981',
            },
          ].map((card) => (
            <div key={card.label} className="stat-card">
              <div className="flex items-start justify-between">
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-widest leading-none"
                    style={{ color: '#475569' }}
                  >
                    {card.label}
                  </p>
                  <p
                    className="text-3xl font-bold text-gray-900 mt-2 leading-none"
                    style={{ letterSpacing: '-0.02em' }}
                  >
                    {card.value}
                  </p>
                </div>
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: card.iconBg }}
                >
                  {card.icon}
                </div>
              </div>
              <p className="text-xs mt-3" style={{ color: card.deltaColor }}>
                {card.delta}
              </p>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-3 gap-4">
          {/* Weekly bar chart */}
          <div className="col-span-2 bc-card p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-sm font-semibold text-gray-900">Atendimentos por dia</p>
                <p className="text-xs mt-0.5" style={{ color: '#475569' }}>
                  141 na última semana
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                <TrendingUp size={13} />
                <span>+18% vs semana anterior</span>
              </div>
            </div>
            <div className="flex items-end gap-2.5" style={{ height: 120 }}>
              {weeklyData.map((item) => (
                <div key={item.day} className="flex flex-col items-center gap-1.5 flex-1">
                  <span className="text-xs" style={{ color: '#475569' }}>
                    {item.value}
                  </span>
                  <div
                    className="w-full rounded-t-sm transition-all duration-700"
                    style={{
                      height: `${(item.value / weekMax) * 90}px`,
                      background:
                        item.day === 'Sex'
                          ? 'linear-gradient(to top, #F4D000, #FFDD00)'
                          : 'rgba(244,208,0,0.3)',
                    }}
                  />
                  <span className="text-xs" style={{ color: '#475569' }}>
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Category distribution */}
          <div className="bc-card p-5">
            <div className="mb-5">
              <p className="text-sm font-semibold text-gray-900">Por categoria</p>
              <p className="text-xs mt-0.5" style={{ color: '#475569' }}>
                Últimos 30 dias
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {categoryData.map((cat) => (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs" style={{ color: '#94a3b8' }}>
                      {cat.name}
                    </span>
                    <span className="text-xs font-semibold" style={{ color: '#64748b' }}>
                      {cat.count}
                    </span>
                  </div>
                  <div
                    className="h-1.5 rounded-full overflow-hidden"
                    style={{ background: 'rgba(0,0,0,0.06)' }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${(cat.count / catMax) * 100}%`,
                        background: cat.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-3 gap-4">
          {/* Recent tickets */}
          <div className="col-span-2 table-container">
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}
            >
              <p className="text-sm font-semibold text-gray-900">Últimos chamados</p>
              <button
                onClick={() => onNavigate('chamados')}
                className="text-xs flex items-center gap-1 hover:text-red-400 transition-colors"
                style={{ color: '#475569' }}
              >
                Ver todos <ChevronRight size={12} />
              </button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Cliente</th>
                  <th>Veículo</th>
                  <th>Categoria</th>
                  <th>Status</th>
                  <th>Prioridade</th>
                </tr>
              </thead>
              <tbody>
                {recentTickets.map((ticket) => (
                  <tr
                    key={ticket.id}
                    style={{ cursor: 'pointer' }}
                    onClick={() => onNavigate('chamado-detalhe', ticket.id)}
                  >
                    <td>
                      <span className="font-mono text-xs font-semibold" style={{ color: '#F4D000' }}>
                        #{ticket.number}
                      </span>
                    </td>
                    <td>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{ticket.clientName}</p>
                        <p className="text-xs" style={{ color: '#475569' }}>
                          {ticket.city}, {ticket.state}
                        </p>
                      </div>
                    </td>
                    <td>
                      <span className="text-sm" style={{ color: '#374151' }}>
                        {ticket.vehicle.split(' ').slice(0, 3).join(' ')}
                      </span>
                    </td>
                    <td>
                      <span className="text-sm" style={{ color: '#374151' }}>
                        {ticket.category}
                      </span>
                    </td>
                    <td>
                      <StatusBadge status={ticket.status} />
                    </td>
                    <td>
                      <PriorityBadge priority={ticket.priority} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pending responses */}
          <div className="bc-card p-5 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle size={15} className="text-amber-400" />
              <p className="text-sm font-semibold text-gray-900">Aguardando ação</p>
            </div>
            <div className="flex flex-col gap-3 flex-1">
              {pendingTickets.map((t) => (
                <div
                  key={t.id}
                  className="p-3 rounded-xl cursor-pointer hover:bg-white/5 transition-colors"
                  style={{
                    background: 'rgba(0,0,0,0.03)',
                    border: '1px solid rgba(0,0,0,0.06)',
                  }}
                  onClick={() => onNavigate('chamado-detalhe', t.id)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className="font-mono text-xs font-semibold"
                      style={{ color: '#F4D000' }}
                    >
                      #{t.number}
                    </span>
                    <StatusBadge status={t.status} />
                  </div>
                  <p className="text-xs font-medium text-slate-700">{t.clientName}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#475569' }}>
                    {t.vehicle}
                  </p>
                  <p className="text-xs mt-2" style={{ color: '#f59e0b' }}>
                    {t.status === 'novo-contato' ? '⏱ Aguardando 1ª resposta' : '⏱ Sem resposta há 4h'}
                  </p>
                </div>
              ))}
            </div>
            <button
              onClick={() => onNavigate('chamados')}
              className="bc-btn-secondary w-full justify-center mt-4 text-xs"
            >
              Ver todos pendentes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
