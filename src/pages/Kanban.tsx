import React, { useState, useRef } from 'react';
import { MessageCircle, MapPin, Car, List } from 'lucide-react';
import { mockTickets } from '../data';
import type { Ticket, TicketStatus, NavigateFn } from '../types';
import { ProfileBadge, PriorityBadge } from '../components/Badge';

interface KanbanPageProps {
  onNavigate: NavigateFn;
}

const KANBAN_COLUMNS: {
  status: TicketStatus;
  label: string;
  color: string;
  bg: string;
}[] = [
  {
    status: 'novo-contato',
    label: 'Novo contato',
    color: '#3b82f6',
    bg: 'rgba(59,130,246,0.06)',
  },
  {
    status: 'em-triagem',
    label: 'Em triagem',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.06)',
  },
  {
    status: 'em-analise-tecnica',
    label: 'Análise técnica',
    color: '#a855f7',
    bg: 'rgba(168,85,247,0.06)',
  },
  {
    status: 'em-orcamento',
    label: 'Em orçamento',
    color: '#06b6d4',
    bg: 'rgba(6,182,212,0.06)',
  },
  {
    status: 'respondido',
    label: 'Respondido',
    color: '#14b8a6',
    bg: 'rgba(20,184,166,0.06)',
  },
  {
    status: 'aguardando-cliente',
    label: 'Aguard. cliente',
    color: '#eab308',
    bg: 'rgba(234,179,8,0.06)',
  },
  {
    status: 'concluido',
    label: 'Concluído',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.06)',
  },
];

const PRIORITY_ACCENT: Record<string, string> = {
  urgente: '#ef4444',
  alta: '#f97316',
  media: '#3b82f6',
  baixa: '#94a3b8',
};

// ─── Card ─────────────────────────────────────────────────────────────────────

interface KanbanCardProps {
  ticket: Ticket;
  isDragging: boolean;
  onDragStart: () => void;
  onDragEnd: () => void;
  onClick: () => void;
}

const KanbanCard: React.FC<KanbanCardProps> = ({
  ticket,
  isDragging,
  onDragStart,
  onDragEnd,
  onClick,
}) => {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onClick}
      style={{
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderLeft: `3px solid ${PRIORITY_ACCENT[ticket.priority]}`,
        borderRadius: 8,
        padding: '10px 12px',
        cursor: 'grab',
        opacity: isDragging ? 0.35 : 1,
        boxShadow: isDragging
          ? '0 12px 28px rgba(0,0,0,0.14)'
          : '0 1px 3px rgba(0,0,0,0.05)',
        transition: 'opacity 0.15s, box-shadow 0.15s',
        userSelect: 'none',
      }}
    >
      {/* Header: client name + WhatsApp icon */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 6,
          marginBottom: 6,
        }}
      >
        <span
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: '#0f172a',
            lineHeight: 1.3,
            flex: 1,
          }}
        >
          {ticket.clientName}
        </span>
        <MessageCircle size={13} style={{ color: '#25d366', flexShrink: 0, marginTop: 2 }} />
      </div>

      {/* Vehicle */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          marginBottom: 3,
        }}
      >
        <Car size={11} style={{ color: '#94a3b8', flexShrink: 0 }} />
        <span style={{ fontSize: 11, color: '#475569', lineHeight: 1.3 }}>
          {ticket.vehicle}
        </span>
      </div>

      {/* City */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          marginBottom: 9,
        }}
      >
        <MapPin size={11} style={{ color: '#94a3b8', flexShrink: 0 }} />
        <span style={{ fontSize: 11, color: '#475569' }}>
          {ticket.city}, {ticket.state}
        </span>
      </div>

      {/* Badges */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        <span
          style={{
            fontSize: 10,
            fontWeight: 500,
            background: 'rgba(100,116,139,0.09)',
            color: '#475569',
            padding: '2px 7px',
            borderRadius: 4,
            border: '1px solid rgba(100,116,139,0.14)',
            whiteSpace: 'nowrap',
          }}
        >
          {ticket.category}
        </span>
        <ProfileBadge profile={ticket.profile} />
        <PriorityBadge priority={ticket.priority} />
      </div>
    </div>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

const KanbanPage: React.FC<KanbanPageProps> = ({ onNavigate }) => {
  // Local copy so drag-and-drop status changes are reflected immediately
  const [tickets, setTickets] = useState<Ticket[]>(() =>
    mockTickets.filter(
      (t) => t.status !== 'aguardando-informacoes' && t.status !== 'cancelado',
    ),
  );
  const [dragId, setDragId] = useState<string | null>(null);
  const [overColumn, setOverColumn] = useState<TicketStatus | null>(null);
  const dragRef = useRef<Ticket | null>(null);

  const handleDragStart = (ticket: Ticket) => {
    setDragId(ticket.id);
    dragRef.current = ticket;
  };

  const handleDragEnd = () => {
    setDragId(null);
    setOverColumn(null);
    dragRef.current = null;
  };

  const handleDrop = (status: TicketStatus) => {
    if (!dragRef.current) return;
    const id = dragRef.current.id;
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    setDragId(null);
    setOverColumn(null);
    dragRef.current = null;
  };

  const total = tickets.length;

  return (
    <div>
      {/* ── Header ── */}
      <div className="page-header">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2
              className="text-2xl font-bold text-gray-900"
              style={{ letterSpacing: '-0.02em' }}
            >
              Kanban
            </h2>
            <p className="text-sm mt-1" style={{ color: '#64748b' }}>
              {total} chamados · arraste para mover entre etapas
            </p>
          </div>

          {/* View toggle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: '#f1f5f9',
              border: '1px solid #e2e8f0',
              borderRadius: 8,
              padding: 3,
              gap: 2,
            }}
          >
            <button
              onClick={() => onNavigate('chamados')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 14px',
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 500,
                background: 'transparent',
                color: '#64748b',
                border: 'none',
                cursor: 'pointer',
                transition: 'background 0.15s',
              }}
            >
              <List size={14} />
              Lista
            </button>
            <button
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 14px',
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 600,
                background: '#1a1a1a',
                color: '#F4D000',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="4" rx="1" />
                <rect x="3" y="11" width="7" height="10" rx="1" />
                <rect x="14" y="11" width="7" height="5" rx="1" />
              </svg>
              Kanban
            </button>
          </div>
        </div>
      </div>

      {/* ── Board ── */}
      <div
        className="page-content"
        style={{ overflowX: 'auto', paddingBottom: 24 }}
      >
        <div
          style={{
            display: 'flex',
            gap: 12,
            minWidth: 'max-content',
            alignItems: 'flex-start',
          }}
        >
          {KANBAN_COLUMNS.map((col) => {
            const colTickets = tickets.filter((t) => t.status === col.status);
            const isOver = overColumn === col.status;

            return (
              <div
                key={col.status}
                style={{ width: 252, flexShrink: 0, display: 'flex', flexDirection: 'column' }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setOverColumn(col.status);
                }}
                onDragLeave={(e) => {
                  // Only clear if leaving the column entirely (not entering a child)
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                    setOverColumn(null);
                  }
                }}
                onDrop={() => handleDrop(col.status)}
              >
                {/* Column header */}
                <div
                  style={{
                    padding: '9px 12px',
                    borderRadius: '10px 10px 0 0',
                    background: col.bg,
                    borderTop: `3px solid ${col.color}`,
                    borderLeft: '1px solid rgba(0,0,0,0.07)',
                    borderRight: '1px solid rgba(0,0,0,0.07)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: '#1e293b',
                      letterSpacing: '0.01em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {col.label}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      background: col.color,
                      color: '#fff',
                      borderRadius: 999,
                      padding: '1px 8px',
                      minWidth: 20,
                      textAlign: 'center',
                    }}
                  >
                    {colTickets.length}
                  </span>
                </div>

                {/* Drop zone */}
                <div
                  style={{
                    flex: 1,
                    minHeight: 160,
                    padding: 8,
                    borderLeft: '1px solid rgba(0,0,0,0.07)',
                    borderRight: '1px solid rgba(0,0,0,0.07)',
                    borderBottom: '1px solid rgba(0,0,0,0.07)',
                    borderRadius: '0 0 10px 10px',
                    background: isOver ? `rgba(241,245,249,0.95)` : '#f8fafc',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    transition: 'background 0.12s',
                    outline: isOver ? `2px dashed ${col.color}` : '2px solid transparent',
                    outlineOffset: -2,
                  }}
                >
                  {colTickets.map((ticket) => (
                    <KanbanCard
                      key={ticket.id}
                      ticket={ticket}
                      isDragging={dragId === ticket.id}
                      onDragStart={() => handleDragStart(ticket)}
                      onDragEnd={handleDragEnd}
                      onClick={() => onNavigate('chamado-detalhe', ticket.id)}
                    />
                  ))}

                  {colTickets.length === 0 && (
                    <div
                      style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: 80,
                        color: '#cbd5e1',
                        fontSize: 12,
                        fontStyle: 'italic',
                      }}
                    >
                      Sem chamados
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default KanbanPage;
