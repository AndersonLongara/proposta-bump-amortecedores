import React from 'react';
import type { TicketStatus, Priority } from '../types';

const STATUS_CONFIG: Record<TicketStatus, { label: string; className: string }> = {
  'novo-contato': {
    label: 'Novo contato',
    className: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  },
  'em-triagem': {
    label: 'Em triagem',
    className: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
  },
  'aguardando-informacoes': {
    label: 'Aguardando info.',
    className: 'bg-orange-500/10 text-orange-400 border border-orange-500/20',
  },
  'em-analise-tecnica': {
    label: 'Análise técnica',
    className: 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
  },
  'em-orcamento': {
    label: 'Em orçamento',
    className: 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20',
  },
  'respondido': {
    label: 'Respondido',
    className: 'bg-teal-500/10 text-teal-400 border border-teal-500/20',
  },
  'aguardando-cliente': {
    label: 'Aguard. cliente',
    className: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
  },
  'concluido': {
    label: 'Concluído',
    className: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
  },
  'cancelado': {
    label: 'Cancelado',
    className: 'bg-slate-500/10 text-slate-500 border border-slate-500/20',
  },
};

const PRIORITY_CONFIG: Record<Priority, { label: string; className: string; dot: string }> = {
  baixa: {
    label: 'Baixa',
    className: 'text-slate-500',
    dot: 'bg-slate-500',
  },
  media: {
    label: 'Média',
    className: 'text-blue-400',
    dot: 'bg-blue-400',
  },
  alta: {
    label: 'Alta',
    className: 'text-orange-400',
    dot: 'bg-orange-400',
  },
  urgente: {
    label: 'Urgente',
    className: 'text-red-400',
    dot: 'bg-red-400',
  },
};

export const StatusBadge: React.FC<{ status: TicketStatus }> = ({ status }) => {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${config.className}`}
    >
      {config.label}
    </span>
  );
};

export const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => {
  const config = PRIORITY_CONFIG[priority];
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${config.className}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${config.dot}`} />
      {config.label}
    </span>
  );
};

export const ProfileBadge: React.FC<{ profile: string }> = ({ profile }) => {
  const classes: Record<string, string> = {
    'Cliente final': 'bg-slate-500/10 text-slate-400 border border-slate-500/20',
    'Mecânico': 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
    'Oficina': 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20',
    'Preparador': 'bg-red-500/10 text-red-400 border border-red-500/20',
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${
        classes[profile] ?? 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
      }`}
    >
      {profile}
    </span>
  );
};
