import React, { useState, useRef, useEffect } from 'react';
import {
  MessageCircle,
  Wifi,
  ExternalLink,
  Send,
  Sparkles,
  CheckCheck,
  Check,
  Image,
  Ticket,
  ChevronRight,
} from 'lucide-react';

interface Msg {
  id: number;
  from: 'client' | 'agent';
  text: string;
  time: string;
  status?: 'sent' | 'delivered' | 'read';
  isImage?: boolean;
}

const MESSAGES: Msg[] = [
  { id: 1, from: 'client', text: 'Boa tarde! Comprei amortecedores mês passado pro meu Troller e um deles veio com vazamento. O que eu faço?', time: '14:02' },
  { id: 2, from: 'agent', text: 'Boa tarde! Que chato isso. Pode me passar o nº do pedido e uma foto do amortecedor com o vazamento?', time: '14:05', status: 'read' },
  { id: 3, from: 'client', text: 'Pedido #BMP-4471. Vou tirar a foto agora.', time: '14:06' },
  { id: 4, from: 'client', text: 'foto_amortecedor.jpg', time: '14:08', isImage: true },
  { id: 5, from: 'agent', text: 'Perfeito, dá pra ver claramente o vazamento. Vou abrir um chamado de garantia. Qual é o seu endereço para retirada do produto?', time: '14:10', status: 'read' },
  { id: 6, from: 'client', text: 'Rua das Palmeiras, 342 – Porto Alegre, RS, 90000-000', time: '14:12' },
];

const SUGGESTIONS = [
  'Chamado de garantia registrado. Em 3 dias úteis nossa equipe entrará em contato.',
  'Pode enviar o produto com o código #BMP-4471 na embalagem.',
  'Vou transferir para nossa equipe técnica que vai analisar a foto e retornar.',
];

const WhatsAppPage: React.FC = () => {
  const [reply, setReply] = useState('');
  const [messages, setMessages] = useState<Msg[]>(MESSAGES);
  const [activeSugg, setActiveSugg] = useState<number | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    const text = reply.trim();
    if (!text) return;
    const now = new Date();
    const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    setMessages((prev) => [...prev, { id: Date.now(), from: 'agent', text, time, status: 'sent' }]);
    setReply('');
    setActiveSugg(null);
  };

  const handleSugg = (i: number) => {
    setActiveSugg(i);
    setReply(SUGGESTIONS[i]);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Page header */}
      <div className="page-header pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-start gap-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(37,211,102,0.12)', border: '1px solid rgba(37,211,102,0.2)' }}
            >
              <MessageCircle size={20} style={{ color: '#25d366' }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-gray-900" style={{ letterSpacing: '-0.02em' }}>
                  Conversa do Chamado
                </h2>
                {/* Connection pill */}
                <span
                  className="flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(37,211,102,0.1)', color: '#16a34a', border: '1px solid rgba(37,211,102,0.2)' }}
                >
                  <Wifi size={10} />
                  WhatsApp ativo
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-1 text-sm" style={{ color: '#64748b' }}>
                <Ticket size={13} />
                <span>Chamado #0347 · Ricardo Oliveira · Troller — Amortecedor com vazamento</span>
              </div>
            </div>
          </div>

          {/* Ver no WhatsApp */}
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="bc-btn-secondary flex items-center gap-2"
            style={{ fontSize: 13 }}
          >
            <ExternalLink size={14} style={{ color: '#25d366' }} />
            Ver no WhatsApp
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="page-content pt-0 flex-1 flex flex-col min-h-0">
        <div className="flex gap-5 flex-1 min-h-0">

          {/* Left: chat timeline */}
          <div className="flex-1 flex flex-col min-h-0 gap-3">

            {/* Timeline label */}
            <div className="flex items-center gap-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                Timeline da interação
              </p>
              <div className="flex-1 h-px" style={{ background: 'rgba(0,0,0,0.06)' }} />
              <span className="text-xs" style={{ color: '#94a3b8' }}>Hoje, 14:02</span>
            </div>

            {/* Chat bubbles */}
            <div
              className="bc-card flex-1 overflow-y-auto custom-scrollbar p-5 flex flex-col gap-3"
              style={{ minHeight: 0 }}
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.from === 'agent' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  {/* Avatar */}
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold self-end"
                    style={
                      msg.from === 'client'
                        ? { background: '#e2e8f0', color: '#475569' }
                        : { background: '#F4D000', color: '#1a1a1a' }
                    }
                  >
                    {msg.from === 'client' ? 'RO' : 'BC'}
                  </div>

                  {/* Bubble */}
                  <div
                    className="max-w-[72%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed"
                    style={
                      msg.from === 'client'
                        ? { background: '#f1f5f9', color: '#1e293b', borderBottomLeftRadius: 4 }
                        : { background: '#dcfce7', color: '#14532d', borderBottomRightRadius: 4 }
                    }
                  >
                    {msg.isImage ? (
                      <span className="flex items-center gap-2" style={{ color: '#64748b' }}>
                        <Image size={14} />
                        {msg.text}
                      </span>
                    ) : (
                      msg.text
                    )}
                    <div
                      className={`flex items-center gap-1 mt-1 ${msg.from === 'agent' ? 'justify-end' : ''}`}
                    >
                      <span className="text-xs" style={{ color: '#94a3b8', fontSize: 10 }}>
                        {msg.time}
                      </span>
                      {msg.from === 'agent' && msg.status && (
                        msg.status === 'read'
                          ? <CheckCheck size={12} style={{ color: '#25d366' }} />
                          : <Check size={12} style={{ color: '#94a3b8' }} />
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Reply area */}
            <div className="bc-card p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Sparkles size={13} style={{ color: '#F4D000' }} />
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Resposta assistida
                </p>
              </div>

              {/* Suggestions */}
              <div className="flex flex-col gap-1.5">
                {SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSugg(i)}
                    className="text-left text-xs px-3 py-2 rounded-lg transition-colors flex items-center gap-2"
                    style={{
                      background: activeSugg === i ? 'rgba(244,208,0,0.12)' : 'rgba(0,0,0,0.025)',
                      border: `1px solid ${activeSugg === i ? 'rgba(244,208,0,0.35)' : 'rgba(0,0,0,0.06)'}`,
                      color: '#374151',
                    }}
                  >
                    <ChevronRight size={11} style={{ color: '#9ca3af', flexShrink: 0 }} />
                    {s}
                  </button>
                ))}
              </div>

              {/* Textarea + send */}
              <div className="flex gap-2 items-end">
                <textarea
                  className="bc-input flex-1 resize-none text-sm"
                  rows={2}
                  placeholder="Digite ou selecione uma sugestão acima…"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
                  }}
                />
                <button
                  onClick={handleSend}
                  className="bc-btn-primary"
                  style={{ padding: '10px 14px', alignSelf: 'flex-end' }}
                  disabled={!reply.trim()}
                >
                  <Send size={15} />
                  Enviar
                </button>
              </div>
            </div>
          </div>

          {/* Right: ticket context + connection status */}
          <div className="w-72 flex-shrink-0 flex flex-col gap-4">

            {/* Ticket context */}
            <div className="bc-card p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">
                Histórico do chamado
              </p>
              <div className="flex flex-col gap-2.5">
                {[
                  { label: 'Cliente', value: 'Ricardo Oliveira' },
                  { label: 'Telefone', value: '+55 (51) 9 9870-3341' },
                  { label: 'Veículo', value: 'Ford Troller 2021' },
                  { label: 'Assunto', value: 'Garantia — amortecedor' },
                  { label: 'Pedido', value: '#BMP-4471' },
                  { label: 'Aberto em', value: '16/03/2026 às 14:02' },
                ].map((row) => (
                  <div key={row.label}>
                    <p className="text-xs" style={{ color: '#94a3b8' }}>{row.label}</p>
                    <p className="text-sm font-medium" style={{ color: '#1e293b' }}>{row.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Connection status */}
            <div
              className="bc-card p-4"
              style={{ border: '1px solid rgba(37,211,102,0.2)' }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">
                Integração WhatsApp
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(37,211,102,0.1)' }}
                >
                  <Wifi size={15} style={{ color: '#25d366' }} />
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: '#16a34a' }}>Ativo</p>
                  <p className="text-xs" style={{ color: '#64748b' }}>+55 (11) 9 4400-2200</p>
                </div>
              </div>
              <p className="text-xs mt-3 leading-relaxed" style={{ color: '#94a3b8' }}>
                Mensagens recebidas via WhatsApp Business são vinculadas automaticamente ao chamado correspondente.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppPage;
