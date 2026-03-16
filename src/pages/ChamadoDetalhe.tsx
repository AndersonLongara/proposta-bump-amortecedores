import React, { useState } from 'react';
import {
  ArrowLeft,
  Phone,
  MapPin,
  Car,
  MessageCircle,
  User,
  Calendar,
  Wrench,
  FileText,
  Send,
  Save,
  CheckCircle2,
  Tag,
  ExternalLink,
  Image,
  Info,
  DollarSign,
  ChevronDown,
} from 'lucide-react';
import { StatusBadge, PriorityBadge, ProfileBadge } from '../components/Badge';
import { mockTickets } from '../data';
import type { NavigateFn, TicketStatus } from '../types';

interface ChamadoDetalhePageProps {
  ticketId: string | null;
  onNavigate: NavigateFn;
}

const ALL_STATUSES: { value: TicketStatus; label: string }[] = [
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

const ChamadoDetalhePage: React.FC<ChamadoDetalhePageProps> = ({ ticketId, onNavigate }) => {
  const ticket = mockTickets.find((t) => t.id === ticketId) ?? mockTickets[0];
  const [replyText, setReplyText] = useState('');
  const [internalNote, setInternalNote] = useState(ticket.internalNotes ?? '');
  const [diagnosis, setDiagnosis] = useState(ticket.diagnosis ?? '');
  const [guidance, setGuidance] = useState(ticket.technicalGuidance ?? '');
  const [product, setProduct] = useState(ticket.productSuggestion ?? '');
  const [quote, setQuote] = useState(ticket.estimatedQuote ?? '');
  const [currentStatus, setCurrentStatus] = useState<TicketStatus>(ticket.status);
  const [saved, setSaved] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSend = () => {
    if (!replyText.trim()) return;
    setSent(true);
    setReplyText('');
    setTimeout(() => setSent(false), 2000);
  };

  return (
    <div>
      {/* Top bar */}
      <div
        className="sticky top-0 z-30 flex items-center justify-between px-8 py-3"
        style={{
          background: '#f1f5f9',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('chamados')}
            className="flex items-center gap-2 text-sm hover:text-gray-900 transition-colors"
            style={{ color: '#64748b' }}
          >
            <ArrowLeft size={15} />
            Chamados
          </button>
          <span style={{ color: '#1e2235' }}>/</span>
          <span className="text-sm font-mono font-bold" style={{ color: '#F4D000' }}>
            #{ticket.number}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Status selector */}
          <div className="relative">
            <select
              className="bc-input text-xs pr-8 appearance-none cursor-pointer"
              style={{ padding: '7px 32px 7px 10px', minWidth: 170 }}
              value={currentStatus}
              onChange={(e) => setCurrentStatus(e.target.value as TicketStatus)}
            >
              {ALL_STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={12}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: '#475569' }}
            />
          </div>

          <button
            onClick={handleSave}
            className="bc-btn-secondary text-sm"
            style={{ padding: '7px 14px' }}
          >
            {saved ? (
              <>
                <CheckCircle2 size={14} className="text-emerald-400" />
                <span className="text-emerald-400">Salvo!</span>
              </>
            ) : (
              <>
                <Save size={14} />
                Salvar
              </>
            )}
          </button>

          <button
            className="bc-btn-primary text-sm"
            style={{ padding: '7px 14px', background: '#25d366' }}
            onClick={handleSend}
          >
            <ExternalLink size={14} />
            Ver no WhatsApp
          </button>
        </div>
      </div>

      {/* Ticket header */}
      <div
        className="px-8 py-5"
        style={{ borderBottom: '1px solid rgba(0,0,0,0.06)', background: '#f1f5f9' }}
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <StatusBadge status={currentStatus} />
              <PriorityBadge priority={ticket.priority} />
              <ProfileBadge profile={ticket.profile} />
              <span className="text-xs" style={{ color: '#475569' }}>
                Origem: WhatsApp
              </span>
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ letterSpacing: '-0.01em' }}
            >
              {ticket.clientName}{' '}
              <span style={{ color: '#475569', fontWeight: 400 }}>·</span>{' '}
              <span className="font-normal text-lg" style={{ color: '#475569' }}>
                {ticket.category}
              </span>
            </h2>
            <p className="text-sm mt-1" style={{ color: '#64748b' }}>
              Aberto em {ticket.openDate} às {ticket.openTime} · Atendente:{' '}
              <span className="text-slate-600">{ticket.attendant}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col gap-6">
        {/* Row 1: Info blocks + Chat */}
        <div className="grid grid-cols-5 gap-5">
          {/* Left: Info blocks */}
          <div className="col-span-2 flex flex-col gap-4">
            {/* Block 1: Client data */}
            <div className="bc-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(59,130,246,0.1)' }}
                >
                  <User size={14} className="text-blue-400" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Dados do cliente
                </p>
              </div>
              <dl className="flex flex-col gap-3">
                {[
                  { label: 'Nome', value: ticket.clientName, icon: <User size={12} /> },
                  {
                    label: 'WhatsApp',
                    value: ticket.phone,
                    icon: <Phone size={12} />,
                    mono: true,
                  },
                  {
                    label: 'Cidade',
                    value: `${ticket.city}, ${ticket.state}`,
                    icon: <MapPin size={12} />,
                  },
                  {
                    label: 'Perfil',
                    value: ticket.profile,
                    icon: <Tag size={12} />,
                  },
                  {
                    label: 'Abertura',
                    value: `${ticket.openDate} ${ticket.openTime}`,
                    icon: <Calendar size={12} />,
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <span style={{ color: '#475569', marginTop: 2 }}>{item.icon}</span>
                    <div>
                      <p className="text-xs" style={{ color: '#475569' }}>
                        {item.label}
                      </p>
                      <p
                        className={`text-sm mt-0.5 text-gray-800 ${item.mono ? 'font-mono' : ''}`}
                      >
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            {/* Block 2: Vehicle data */}
            <div className="bc-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(244,208,0,0.1)' }}
                >
                  <Car size={14} className="text-red-400" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Dados do veículo
                </p>
              </div>
              <dl className="flex flex-col gap-3">
                <div>
                  <p className="text-xs" style={{ color: '#475569' }}>
                    Veículo
                  </p>
                  <p className="text-sm mt-0.5 text-gray-800 font-medium">{ticket.vehicle}</p>
                </div>
                <div>
                  <p className="text-xs" style={{ color: '#475569' }}>
                    Ano
                  </p>
                  <p className="text-sm mt-0.5 text-gray-800">{ticket.vehicleYear}</p>
                </div>
                {ticket.applicationType && (
                  <div>
                    <p className="text-xs" style={{ color: '#475569' }}>
                      Tipo de uso
                    </p>
                    <p className="text-sm mt-0.5 text-gray-800">{ticket.applicationType}</p>
                  </div>
                )}
                {ticket.technicalNotes && (
                  <div>
                    <p className="text-xs" style={{ color: '#475569' }}>
                      Obs. inicial
                    </p>
                    <p className="text-sm mt-0.5" style={{ color: '#374151' }}>
                      {ticket.technicalNotes}
                    </p>
                  </div>
                )}
              </dl>
            </div>

            {/* Block 3: Request summary */}
            <div className="bc-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(139,92,246,0.1)' }}
                >
                  <FileText size={14} className="text-purple-400" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Resumo da solicitação
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs" style={{ color: '#475569' }}>
                    Categoria:
                  </span>
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-md"
                    style={{ background: 'rgba(139,92,246,0.1)', color: '#a78bfa' }}
                  >
                    {ticket.category}
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#374151' }}>
                  {ticket.description}
                </p>
                <div className="pt-2" style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                  <p className="text-xs mb-2" style={{ color: '#475569' }}>
                    Anexos simulados:
                  </p>
                  <div className="flex gap-2">
                    <div
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg cursor-pointer hover:bg-white/10 transition-colors text-xs"
                      style={{
                        background: 'rgba(0,0,0,0.04)',
                        border: '1px solid rgba(0,0,0,0.1)',
                        color: '#374151',
                      }}
                    >
                      <Image size={12} />
                      foto_01.jpg
                    </div>
                    <div
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg cursor-pointer hover:bg-white/10 transition-colors text-xs"
                      style={{
                        background: 'rgba(0,0,0,0.04)',
                        border: '1px solid rgba(0,0,0,0.1)',
                        color: '#374151',
                      }}
                    >
                      <Image size={12} />
                      foto_02.jpg
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Chat timeline */}
          <div
            className="col-span-3 bc-card flex flex-col"
            style={{ minHeight: 520 }}
          >
            <div
              className="flex items-center gap-2 px-5 py-4 flex-shrink-0"
              style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}
            >
              <MessageCircle size={15} className="text-emerald-400" />
              <p className="text-sm font-semibold text-gray-900">Conversa via WhatsApp</p>
              <span
                className="ml-auto text-xs px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(16,185,129,0.1)', color: '#34d399' }}
              >
                {ticket.messages.length} mensagens
              </span>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto custom-scrollbar px-5 py-4 flex flex-col gap-3"
              style={{ maxHeight: 380 }}
            >
              {ticket.messages.map((msg) => {
                if (msg.type === 'system') {
                  return (
                    <div key={msg.id} className="flex justify-center">
                      <div
                        className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs"
                        style={{
                          background: 'rgba(0,0,0,0.04)',
                          border: '1px solid rgba(0,0,0,0.08)',
                          color: '#64748b',
                        }}
                      >
                        <Info size={11} />
                        {msg.content}
                        <span className="ml-1 opacity-60">{msg.timestamp}</span>
                      </div>
                    </div>
                  );
                }

                const isAgent = msg.sender === 'agent';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col gap-1 ${isAgent ? 'items-end' : 'items-start'}`}
                  >
                    <div className="flex items-center gap-2 px-1">
                      <span className="text-xs font-medium" style={{ color: '#64748b' }}>
                        {msg.senderName}
                      </span>
                      <span className="text-xs" style={{ color: '#334155' }}>
                        {msg.timestamp}
                      </span>
                    </div>
                    <div className={isAgent ? 'chat-bubble-agent' : 'chat-bubble-client'}>
                      {msg.type === 'image' ? (
                        <div className="flex items-center gap-2 text-xs" style={{ color: '#374151' }}>
                          <Image size={13} className="text-blue-400" />
                          {msg.content.replace('[', '').replace(']', '')}
                        </div>
                      ) : (
                        <p className="text-sm leading-relaxed" style={{ color: '#1e293b' }}>
                          {msg.content}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Reply area */}
            <div
              className="px-5 py-4 flex-shrink-0"
              style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}
            >
              {sent && (
                <div className="flex items-center gap-2 mb-2 text-emerald-400 text-xs">
                  <CheckCircle2 size={13} />
                  Mensagem enviada no WhatsApp!
                </div>
              )}
              <div className="flex gap-2">
                <textarea
                  className="bc-input flex-1 resize-none text-sm"
                  style={{ padding: '9px 12px' }}
                  rows={2}
                  placeholder="Digite a resposta para enviar via WhatsApp…"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                />
                <button
                  onClick={handleSend}
                  className="bc-btn-primary flex-shrink-0 self-end"
                  style={{ height: 38, background: '#25d366', padding: '0 16px' }}
                >
                  <Send size={15} />
                  Enviar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Technical panel */}
        <div className="grid grid-cols-2 gap-5">
          {/* Technical panel */}
          <div className="bc-card p-5">
            <div className="flex items-center gap-2 mb-5">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(244,208,0,0.1)' }}
              >
                <Wrench size={14} className="text-red-400" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                Painel técnico interno
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
                  Diagnóstico
                </label>
                <textarea
                  className="bc-input resize-none text-sm"
                  rows={3}
                  placeholder="Insira o diagnóstico técnico…"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
                  Orientação técnica
                </label>
                <textarea
                  className="bc-input resize-none text-sm"
                  rows={3}
                  placeholder="Recomendação técnica ao cliente…"
                  value={guidance}
                  onChange={(e) => setGuidance(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
                    Sugestão de produto
                  </label>
                  <input
                    type="text"
                    className="bc-input text-sm"
                    placeholder="Ex: Bump R3000-HD"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
                    <DollarSign size={11} className="inline mr-0.5" />
                    Orçamento estimado
                  </label>
                  <input
                    type="text"
                    className="bc-input text-sm"
                    placeholder="Ex: R$ 1.480,00"
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Internal notes + Actions */}
          <div className="flex flex-col gap-4">
            <div className="bc-card p-5 flex-1">
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(245,158,11,0.1)' }}
                >
                  <FileText size={14} className="text-amber-400" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Observações internas
                </p>
                <span
                  className="ml-auto text-xs px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(245,158,11,0.1)', color: '#fbbf24' }}
                >
                  Não visível ao cliente
                </span>
              </div>
              <textarea
                className="bc-input resize-none text-sm w-full"
                rows={5}
                placeholder="Notas internas da equipe, alertas, informações de contexto…"
                value={internalNote}
                onChange={(e) => setInternalNote(e.target.value)}
              />
            </div>

            {/* Action buttons */}
            <div
              className="bc-card p-5"
            >
              <p
                className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4"
              >
                Ações do chamado
              </p>
              <div className="flex flex-col gap-2.5">
                <button
                  onClick={handleSend}
                  className="bc-btn-primary w-full justify-center"
                  style={{ background: '#25d366', padding: '11px' }}
                >
                  <MessageCircle size={16} />
                  Enviar resposta no WhatsApp
                </button>
                <button
                  onClick={handleSave}
                  className="bc-btn-secondary w-full justify-center"
                  style={{ padding: '11px' }}
                >
                  <Save size={16} />
                  {saved ? 'Salvo com sucesso!' : 'Salvar como rascunho'}
                </button>
                <button
                  className="w-full justify-center text-emerald-400 text-sm font-medium transition-colors rounded-lg"
                  style={{
                    background: 'rgba(16,185,129,0.08)',
                    border: '1px solid rgba(16,185,129,0.2)',
                    padding: '11px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                  onClick={() => setCurrentStatus('concluido')}
                >
                  <CheckCircle2 size={16} />
                  Concluir atendimento
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChamadoDetalhePage;
