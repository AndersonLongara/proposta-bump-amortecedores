import React, { useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  Plus,
  ChevronDown,
  MessageSquare,
  X,
  Phone,
  MapPin,
  Car,
  Tag,
  User,
  AlertTriangle,
  List,
  Columns2,
} from 'lucide-react';
import { StatusBadge, PriorityBadge, ProfileBadge } from '../components/Badge';
import { mockTickets } from '../data';
import type { NavigateFn, TicketStatus, TicketCategory, Priority } from '../types';

interface ChamadosPageProps {
  onNavigate: NavigateFn;
}

const ALL_STATUSES: { value: TicketStatus | ''; label: string }[] = [
  { value: '', label: 'Todos os status' },
  { value: 'novo-contato', label: 'Novo contato' },
  { value: 'em-triagem', label: 'Em triagem' },
  { value: 'aguardando-informacoes', label: 'Aguardando info.' },
  { value: 'em-analise-tecnica', label: 'Análise técnica' },
  { value: 'em-orcamento', label: 'Em orçamento' },
  { value: 'respondido', label: 'Respondido' },
  { value: 'aguardando-cliente', label: 'Aguard. cliente' },
  { value: 'concluido', label: 'Concluído' },
  { value: 'cancelado', label: 'Cancelado' },
];

const ALL_CATEGORIES: { value: TicketCategory | ''; label: string }[] = [
  { value: '', label: 'Todas as categorias' },
  { value: 'Dúvida técnica', label: 'Dúvida técnica' },
  { value: 'Orçamento', label: 'Orçamento' },
  { value: 'Aplicação correta', label: 'Aplicação correta' },
  { value: 'Produto sob medida', label: 'Produto sob medida' },
  { value: 'Suporte pós-venda', label: 'Suporte pós-venda' },
  { value: 'Ocorrência', label: 'Ocorrência' },
  { value: 'Instalação', label: 'Instalação' },
  { value: 'Preparação off-road', label: 'Preparação off-road' },
  { value: 'Track day', label: 'Track day' },
  { value: 'Arrancada', label: 'Arrancada' },
];

interface NewTicketData {
  clientName: string;
  phone: string;
  city: string;
  vehicle: string;
  category: TicketCategory | '';
  description: string;
  priority: Priority | '';
}

const ChamadosPage: React.FC<ChamadosPageProps> = ({ onNavigate }) => {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<TicketStatus | ''>('');
  const [filterCategory, setFilterCategory] = useState<TicketCategory | ''>('');
  const [showModal, setShowModal] = useState(false);
  const [newTicket, setNewTicket] = useState<NewTicketData>({
    clientName: '',
    phone: '',
    city: '',
    vehicle: '',
    category: '',
    description: '',
    priority: '',
  });
  const [modalError, setModalError] = useState('');
  const [modalSuccess, setModalSuccess] = useState(false);

  const filtered = mockTickets.filter((t) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      t.clientName.toLowerCase().includes(q) ||
      t.phone.includes(q) ||
      t.vehicle.toLowerCase().includes(q) ||
      t.number.includes(q);
    const matchStatus = !filterStatus || t.status === filterStatus;
    const matchCat = !filterCategory || t.category === filterCategory;
    return matchSearch && matchStatus && matchCat;
  });

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const { clientName, phone, vehicle, category, description, priority } = newTicket;
    if (!clientName || !phone || !vehicle || !category || !description || !priority) {
      setModalError('Preencha todos os campos obrigatórios.');
      return;
    }
    setModalError('');
    setModalSuccess(true);
    setTimeout(() => {
      setShowModal(false);
      setModalSuccess(false);
      setNewTicket({
        clientName: '',
        phone: '',
        city: '',
        vehicle: '',
        category: '',
        description: '',
        priority: '',
      });
    }, 1500);
  };

  return (
    <div>
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900" style={{ letterSpacing: '-0.02em' }}>
              Chamados
            </h2>
            <p className="text-sm mt-1" style={{ color: '#64748b' }}>
              {mockTickets.length} chamados no total · {filtered.length} exibidos
            </p>
          </div>
          <div className="flex items-center gap-3">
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
                <List size={14} />
                Lista
              </button>
              <button
                onClick={() => onNavigate('kanban')}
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
                }}
              >
                <Columns2 size={14} />
                Kanban
              </button>
            </div>

            <button className="bc-btn-primary" onClick={() => setShowModal(true)}>
              <Plus size={15} />
              Novo chamado
            </button>
          </div>
        </div>
      </div>

      <div className="page-content flex flex-col gap-5">
        {/* Filters bar */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Search */}
          <div className="relative flex-1 min-w-60">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: '#475569' }}
            />
            <input
              type="text"
              className="bc-input pl-9"
              placeholder="Buscar por nome, telefone, veículo ou nº do chamado…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Status filter */}
          <div className="relative">
            <select
              className="bc-input pr-8 appearance-none cursor-pointer"
              style={{ minWidth: 180 }}
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as TicketStatus | '')}
            >
              {ALL_STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={13}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: '#475569' }}
            />
          </div>

          {/* Category filter */}
          <div className="relative">
            <select
              className="bc-input pr-8 appearance-none cursor-pointer"
              style={{ minWidth: 200 }}
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value as TicketCategory | '')}
            >
              {ALL_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={13}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: '#475569' }}
            />
          </div>

          <button
            className="bc-btn-secondary"
            style={{ padding: '8px 14px' }}
            onClick={() => {
              setSearch('');
              setFilterStatus('');
              setFilterCategory('');
            }}
          >
            <SlidersHorizontal size={15} />
            Limpar filtros
          </button>
        </div>

        {/* Table */}
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Cliente</th>
                <th>Telefone</th>
                <th>Cidade</th>
                <th>Veículo</th>
                <th>Categoria</th>
                <th>Perfil</th>
                <th>Status</th>
                <th>Prioridade</th>
                <th>Atendente</th>
                <th>Data</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={11} className="text-center py-10" style={{ color: '#475569' }}>
                    <MessageSquare size={32} className="mx-auto mb-3 opacity-30" />
                    <p className="text-sm">Nenhum chamado encontrado</p>
                  </td>
                </tr>
              )}
              {filtered.map((ticket) => (
                <tr
                  key={ticket.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => onNavigate('chamado-detalhe', ticket.id)}
                >
                  <td>
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color: '#F4D000' }}
                    >
                      #{ticket.number}
                    </span>
                  </td>
                  <td>
                    <span className="font-medium text-gray-900">{ticket.clientName}</span>
                  </td>
                  <td>
                    <span className="font-mono text-xs" style={{ color: '#374151' }}>
                      {ticket.phone}
                    </span>
                  </td>
                  <td>
                    <span style={{ color: '#374151' }}>
                      {ticket.city}, {ticket.state}
                    </span>
                  </td>
                  <td>
                    <span style={{ color: '#374151' }}>{ticket.vehicle}</span>
                  </td>
                  <td>
                    <span style={{ color: '#374151' }}>{ticket.category}</span>
                  </td>
                  <td>
                    <ProfileBadge profile={ticket.profile} />
                  </td>
                  <td>
                    <StatusBadge status={ticket.status} />
                  </td>
                  <td>
                    <PriorityBadge priority={ticket.priority} />
                  </td>
                  <td>
                    <span className="text-xs" style={{ color: '#374151' }}>
                      {ticket.attendant}
                    </span>
                  </td>
                  <td>
                    <div>
                      <p className="text-xs" style={{ color: '#374151' }}>
                        {ticket.openDate}
                      </p>
                      <p className="text-xs" style={{ color: '#475569' }}>
                        {ticket.openTime}
                      </p>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Simple pagination indicator */}
        <div className="flex items-center justify-between">
          <p className="text-xs" style={{ color: '#475569' }}>
            Mostrando {filtered.length} de {mockTickets.length} chamados
          </p>
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                className="w-7 h-7 rounded-md text-xs font-medium transition-colors"
                style={{
                  background: p === 1 ? 'rgba(244,208,0,0.15)' : 'rgba(0,0,0,0.04)',
                  color: p === 1 ? '#f87171' : '#475569',
                  border: p === 1 ? '1px solid rgba(244,208,0,0.25)' : '1px solid transparent',
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* New Ticket Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div
            className="w-full max-w-xl rounded-2xl flex flex-col"
            style={{
              background: '#ffffff',
              border: '1px solid rgba(0,0,0,0.1)',
              maxHeight: '90vh',
              overflow: 'hidden',
            }}
          >
            {/* Modal header */}
            <div
              className="flex items-center justify-between px-6 py-4 flex-shrink-0"
              style={{ borderBottom: '1px solid rgba(0,0,0,0.07)' }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(244,208,0,0.15)' }}
                >
                  <Plus size={16} className="text-red-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Novo chamado</p>
                  <p className="text-xs" style={{ color: '#475569' }}>
                    Abrir atendimento manualmente
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <X size={15} style={{ color: '#64748b' }} />
              </button>
            </div>

            {/* Modal body */}
            <div className="overflow-y-auto custom-scrollbar p-6">
              {modalSuccess ? (
                <div className="text-center py-8">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(16,185,129,0.15)' }}
                  >
                    <Plus size={24} className="text-emerald-400" />
                  </div>
                  <p className="text-gray-900 font-semibold">Chamado criado com sucesso!</p>
                  <p className="text-sm mt-1" style={{ color: '#64748b' }}>
                    Atribuído à fila de triagem
                  </p>
                </div>
              ) : (
                <form onSubmit={handleCreateTicket} className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">
                        <User size={11} className="inline mr-1" />
                        Nome do cliente *
                      </label>
                      <input
                        type="text"
                        className="bc-input"
                        placeholder="Ex: João Silva"
                        value={newTicket.clientName}
                        onChange={(e) =>
                          setNewTicket({ ...newTicket, clientName: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">
                        <Phone size={11} className="inline mr-1" />
                        WhatsApp *
                      </label>
                      <input
                        type="text"
                        className="bc-input"
                        placeholder="(11) 9 0000-0000"
                        value={newTicket.phone}
                        onChange={(e) => setNewTicket({ ...newTicket, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">
                        <MapPin size={11} className="inline mr-1" />
                        Cidade / Estado
                      </label>
                      <input
                        type="text"
                        className="bc-input"
                        placeholder="Ex: São Paulo, SP"
                        value={newTicket.city}
                        onChange={(e) => setNewTicket({ ...newTicket, city: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">
                        <Car size={11} className="inline mr-1" />
                        Veículo *
                      </label>
                      <input
                        type="text"
                        className="bc-input"
                        placeholder="Ex: Toyota Hilux 2019"
                        value={newTicket.vehicle}
                        onChange={(e) => setNewTicket({ ...newTicket, vehicle: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">
                        <Tag size={11} className="inline mr-1" />
                        Categoria *
                      </label>
                      <div className="relative">
                        <select
                          className="bc-input pr-8 appearance-none cursor-pointer"
                          value={newTicket.category}
                          onChange={(e) =>
                            setNewTicket({
                              ...newTicket,
                              category: e.target.value as TicketCategory,
                            })
                          }
                        >
                          <option value="">Selecionar…</option>
                          {ALL_CATEGORIES.filter((c) => c.value).map((c) => (
                            <option key={c.value} value={c.value}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={13}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          style={{ color: '#475569' }}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">
                        <AlertTriangle size={11} className="inline mr-1" />
                        Prioridade *
                      </label>
                      <div className="relative">
                        <select
                          className="bc-input pr-8 appearance-none cursor-pointer"
                          value={newTicket.priority}
                          onChange={(e) =>
                            setNewTicket({ ...newTicket, priority: e.target.value as Priority })
                          }
                        >
                          <option value="">Selecionar…</option>
                          <option value="baixa">Baixa</option>
                          <option value="media">Média</option>
                          <option value="alta">Alta</option>
                          <option value="urgente">Urgente</option>
                        </select>
                        <ChevronDown
                          size={13}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          style={{ color: '#475569' }}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">
                      Descrição da solicitação *
                    </label>
                    <textarea
                      className="bc-input resize-none"
                      rows={3}
                      placeholder="Descreva o problema ou solicitação do cliente…"
                      value={newTicket.description}
                      onChange={(e) =>
                        setNewTicket({ ...newTicket, description: e.target.value })
                      }
                    />
                  </div>

                  {modalError && (
                    <p className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
                      {modalError}
                    </p>
                  )}

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      className="bc-btn-secondary"
                      onClick={() => setShowModal(false)}
                    >
                      Cancelar
                    </button>
                    <button type="submit" className="bc-btn-primary">
                      <Plus size={14} />
                      Abrir chamado
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChamadosPage;
