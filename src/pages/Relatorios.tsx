import React, { useState } from 'react';
import {
  BarChart2,
  TrendingUp,
  Clock,
  CheckCircle2,
  MapPin,
  Tag,
  Calendar,
} from 'lucide-react';

type Period = '7d' | '30d' | '90d';

const DATA: Record<Period, { totalAttendances: number; avgResponseTime: string; conclusionRate: number; weeklyBars: { label: string; value: number }[]; categories: { name: string; count: number; color: string }[]; cities: { name: string; state: string; count: number }[] }> = {
  '7d': {
    totalAttendances: 47,
    avgResponseTime: '1h 48min',
    conclusionRate: 72,
    weeklyBars: [
      { label: 'Seg', value: 5 },
      { label: 'Ter', value: 9 },
      { label: 'Qua', value: 7 },
      { label: 'Qui', value: 11 },
      { label: 'Sex', value: 10 },
      { label: 'Sáb', value: 5 },
    ],
    categories: [
      { name: 'Dúvida técnica', count: 14, color: '#6366f1' },
      { name: 'Orçamento', count: 11, color: '#f59e0b' },
      { name: 'Aplicação correta', count: 9, color: '#10b981' },
      { name: 'Produto sob medida', count: 8, color: '#8b5cf6' },
      { name: 'Preparação off-road', count: 5, color: '#F4D000' },
    ],
    cities: [
      { name: 'São Paulo', state: 'SP', count: 12 },
      { name: 'Campinas', state: 'SP', count: 6 },
      { name: 'Curitiba', state: 'PR', count: 5 },
      { name: 'Belo Horizonte', state: 'MG', count: 4 },
      { name: 'Porto Alegre', state: 'RS', count: 3 },
    ],
  },
  '30d': {
    totalAttendances: 127,
    avgResponseTime: '2h 34min',
    conclusionRate: 78,
    weeklyBars: [
      { label: 'Sem 1', value: 28 },
      { label: 'Sem 2', value: 34 },
      { label: 'Sem 3', value: 30 },
      { label: 'Sem 4', value: 35 },
    ],
    categories: [
      { name: 'Dúvida técnica', count: 36, color: '#6366f1' },
      { name: 'Orçamento', count: 28, color: '#f59e0b' },
      { name: 'Aplicação correta', count: 24, color: '#10b981' },
      { name: 'Produto sob medida', count: 19, color: '#8b5cf6' },
      { name: 'Preparação off-road', count: 12, color: '#F4D000' },
      { name: 'Suporte pós-venda', count: 8, color: '#3b82f6' },
    ],
    cities: [
      { name: 'São Paulo', state: 'SP', count: 34 },
      { name: 'Campinas', state: 'SP', count: 18 },
      { name: 'Curitiba', state: 'PR', count: 15 },
      { name: 'Belo Horizonte', state: 'MG', count: 12 },
      { name: 'Porto Alegre', state: 'RS', count: 10 },
      { name: 'Goiânia', state: 'GO', count: 8 },
    ],
  },
  '90d': {
    totalAttendances: 342,
    avgResponseTime: '3h 12min',
    conclusionRate: 81,
    weeklyBars: [
      { label: 'Jan', value: 98 },
      { label: 'Fev', value: 112 },
      { label: 'Mar', value: 132 },
    ],
    categories: [
      { name: 'Dúvida técnica', count: 98, color: '#6366f1' },
      { name: 'Orçamento', count: 76, color: '#f59e0b' },
      { name: 'Aplicação correta', count: 65, color: '#10b981' },
      { name: 'Produto sob medida', count: 52, color: '#8b5cf6' },
      { name: 'Preparação off-road', count: 31, color: '#F4D000' },
      { name: 'Track day', count: 20, color: '#06b6d4' },
    ],
    cities: [
      { name: 'São Paulo', state: 'SP', count: 88 },
      { name: 'Campinas', state: 'SP', count: 47 },
      { name: 'Curitiba', state: 'PR', count: 39 },
      { name: 'Belo Horizonte', state: 'MG', count: 33 },
      { name: 'Porto Alegre', state: 'RS', count: 28 },
      { name: 'Rio de Janeiro', state: 'RJ', count: 22 },
    ],
  },
};

const RelatoriosPage: React.FC = () => {
  const [period, setPeriod] = useState<Period>('30d');
  const data = DATA[period];
  const barMax = Math.max(...data.weeklyBars.map((b) => b.value));
  const catMax = Math.max(...data.categories.map((c) => c.count));
  const cityMax = Math.max(...data.cities.map((c) => c.count));

  return (
    <div>
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900" style={{ letterSpacing: '-0.02em' }}>
              Relatórios
            </h2>
            <p className="text-sm mt-1" style={{ color: '#64748b' }}>
              Visão analítica da operação de atendimento
            </p>
          </div>
          {/* Period selector */}
          <div
            className="flex items-center rounded-xl p-1"
            style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.07)' }}
          >
            {(['7d', '30d', '90d'] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all"
                style={{
                  background: period === p ? '#F4D000' : 'transparent',
                  color: period === p ? 'white' : '#64748b',
                }}
              >
                {p === '7d' ? 'Última semana' : p === '30d' ? 'Últimos 30 dias' : 'Últimos 90 dias'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="page-content flex flex-col gap-5">
        {/* KPI cards */}
        <div className="grid grid-cols-4 gap-4">
          {[
            {
              label: 'Total de atendimentos',
              value: data.totalAttendances,
              icon: <BarChart2 size={18} className="text-indigo-400" />,
              iconBg: 'rgba(99,102,241,0.1)',
              delta: period === '30d' ? '+29% vs período anterior' : '+18% vs período anterior',
              deltaColor: '#10b981',
            },
            {
              label: 'Tempo médio de resposta',
              value: data.avgResponseTime,
              icon: <Clock size={18} className="text-amber-400" />,
              iconBg: 'rgba(245,158,11,0.1)',
              delta: '-12min vs período anterior',
              deltaColor: '#10b981',
            },
            {
              label: 'Taxa de conclusão',
              value: `${data.conclusionRate}%`,
              icon: <CheckCircle2 size={18} className="text-emerald-400" />,
              iconBg: 'rgba(16,185,129,0.1)',
              delta: `+${data.conclusionRate - 68}pp vs período anterior`,
              deltaColor: '#10b981',
            },
            {
              label: 'Tendência geral',
              value: '+18%',
              icon: <TrendingUp size={18} className="text-red-400" />,
              iconBg: 'rgba(244,208,0,0.1)',
              delta: 'Crescimento consistente',
              deltaColor: '#f87171',
            },
          ].map((card) => (
            <div key={card.label} className="stat-card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#475569' }}>
                    {card.label}
                  </p>
                  <p
                    className="text-2xl font-bold text-gray-900 mt-2"
                    style={{ letterSpacing: '-0.02em' }}
                  >
                    {card.value}
                  </p>
                </div>
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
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
          {/* Bar chart */}
          <div className="col-span-2 bc-card p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                  <Calendar size={14} className="text-red-400" />
                  Atendimentos por período
                </p>
                <p className="text-xs mt-0.5" style={{ color: '#475569' }}>
                  Total: {data.totalAttendances} atendimentos
                </p>
              </div>
            </div>
            <div
              className="flex items-end gap-3"
              style={{ height: 140 }}
            >
              {data.weeklyBars.map((bar) => (
                <div key={bar.label} className="flex flex-col items-center gap-2 flex-1">
                  <span className="text-xs" style={{ color: '#475569' }}>
                    {bar.value}
                  </span>
                  <div
                    className="w-full rounded-t-sm transition-all duration-700"
                    style={{
                      height: `${(bar.value / barMax) * 110}px`,
                      background: `linear-gradient(to top, #F4D000, rgba(239,68,68,0.6))`,
                    }}
                  />
                  <span className="text-xs" style={{ color: '#475569' }}>
                    {bar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Category breakdown */}
          <div className="bc-card p-5">
            <p className="text-sm font-semibold text-gray-900 flex items-center gap-2 mb-5">
              <Tag size={14} className="text-amber-400" />
              Por categoria
            </p>
            <div className="flex flex-col gap-3.5">
              {data.categories.map((cat) => (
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
        <div className="grid grid-cols-2 gap-4">
          {/* Cities */}
          <div className="bc-card p-5">
            <p className="text-sm font-semibold text-gray-900 flex items-center gap-2 mb-5">
              <MapPin size={14} className="text-blue-400" />
              Cidades com mais solicitações
            </p>
            <div className="flex flex-col gap-3">
              {data.cities.map((city, i) => (
                <div key={city.name} className="flex items-center gap-3">
                  <span
                    className="w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{
                      background: i === 0 ? 'rgba(244,208,0,0.2)' : 'rgba(0,0,0,0.06)',
                      color: i === 0 ? '#f87171' : '#475569',
                    }}
                  >
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-slate-300 truncate">
                        {city.name},{' '}
                        <span style={{ color: '#64748b' }}>{city.state}</span>
                      </span>
                      <span className="text-xs font-semibold text-slate-400 ml-2 flex-shrink-0">
                        {city.count}
                      </span>
                    </div>
                    <div
                      className="h-1 rounded-full overflow-hidden"
                      style={{ background: 'rgba(0,0,0,0.06)' }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(city.count / cityMax) * 100}%`,
                          background: i === 0 ? '#F4D000' : 'rgba(0,0,0,0.1)',
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conclusion funnel */}
          <div className="bc-card p-5">
            <p className="text-sm font-semibold text-gray-900 flex items-center gap-2 mb-5">
              <TrendingUp size={14} className="text-emerald-400" />
              Funil de atendimento
            </p>
            <div className="flex flex-col gap-2.5">
              {[
                {
                  label: 'Total de contatos recebidos',
                  value: data.totalAttendances,
                  pct: 100,
                  color: '#3b82f6',
                },
                {
                  label: 'Triados pela IA',
                  value: Math.round(data.totalAttendances * 0.88),
                  pct: 88,
                  color: '#6366f1',
                },
                {
                  label: 'Chamados abertos',
                  value: Math.round(data.totalAttendances * 0.82),
                  pct: 82,
                  color: '#f59e0b',
                },
                {
                  label: 'Respondidos',
                  value: Math.round(data.totalAttendances * 0.79),
                  pct: 79,
                  color: '#10b981',
                },
                {
                  label: 'Concluídos',
                  value: Math.round(data.totalAttendances * (data.conclusionRate / 100)),
                  pct: data.conclusionRate,
                  color: '#22c55e',
                },
              ].map((step) => (
                <div key={step.label} className="flex items-center gap-3">
                  <div className="w-28 flex-shrink-0">
                    <span className="text-xs" style={{ color: '#94a3b8' }}>
                      {step.label}
                    </span>
                  </div>
                  <div
                    className="flex-1 h-5 rounded-md overflow-hidden relative"
                    style={{ background: 'rgba(0,0,0,0.04)' }}
                  >
                    <div
                      className="h-full rounded-md flex items-center justify-end pr-2 transition-all duration-700"
                      style={{ width: `${step.pct}%`, background: step.color + '40' }}
                    >
                      <span className="text-xs font-semibold" style={{ color: step.color }}>
                        {step.value}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-medium w-10 text-right flex-shrink-0" style={{ color: step.color }}>
                    {step.pct}%
                  </span>
                </div>
              ))}
            </div>

            <div
              className="mt-4 pt-4 flex items-center gap-2 text-xs"
              style={{ borderTop: '1px solid rgba(0,0,0,0.06)', color: '#64748b' }}
            >
              <CheckCircle2 size={12} className="text-emerald-400" />
              <span>
                Taxa de conclusão:{' '}
                <strong className="text-emerald-400">{data.conclusionRate}%</strong> comparado a{' '}
                <span style={{ color: '#334155' }}>68% com planilha manual</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RelatoriosPage;
