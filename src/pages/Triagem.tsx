import React, { useState } from 'react';
import {
  Bot,
  Zap,
  MessageCircle,
  Car,
  User,
  Tag,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Sparkles,
  ChevronRight,
  RotateCcw,
  Plus,
  FileSearch,
} from 'lucide-react';
import type { NavigateFn } from '../types';

const EXAMPLE_MESSAGES = [
  {
    id: 1,
    text: 'Boa tarde, tenho uma Pajero TR4 2012 e queria saber qual amortecedor seria ideal porque uso na cidade e estrada de chão e está dando muito fim de curso.',
  },
  {
    id: 2,
    text: 'Oi, sou mecânico. Meu cliente tem uma Hilux 2019 com 95mil km e está batendo o amortecedor dianteiro. Preciso de opinião técnica.',
  },
  {
    id: 3,
    text: 'Boa noite! Queria orçamento para um kit de suspensão rosqueada para Civic 2018 para track day. O carro é preparado.',
  },
];

interface ExtractedField {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

interface AnalysisResult {
  fields: ExtractedField[];
  action: {
    title: string;
    description: string;
    color: string;
    bgColor: string;
    steps: string[];
  };
}

function analyzeMessage(text: string): AnalysisResult {
  const lower = text.toLowerCase();
  const isPajero = lower.includes('pajero') || lower.includes('tr4');
  const isHilux = lower.includes('hilux');
  const isCivic = lower.includes('civic');
  const isTrack = lower.includes('track') || lower.includes('pista');
  const isMecanic = lower.includes('mecânico') || lower.includes('mecanico') || lower.includes('sou mec');

  if (isPajero) {
    return {
      fields: [
        { label: 'Cliente', value: 'Pedro Augusto', icon: <User size={14} />, color: '#94a3b8' },
        { label: 'Veículo', value: 'Mitsubishi Pajero TR4', icon: <Car size={14} />, color: '#f87171' },
        { label: 'Ano', value: '2012', icon: <Car size={14} />, color: '#94a3b8' },
        { label: 'Tipo de uso', value: 'Misto — cidade + estrada de chão', icon: <Tag size={14} />, color: '#fbbf24' },
        { label: 'Categoria', value: 'Aplicação correta', icon: <Tag size={14} />, color: '#818cf8' },
        { label: 'Problema', value: 'Fim de curso — possível subdimensionamento', icon: <AlertTriangle size={14} />, color: '#fb923c' },
        { label: 'Prioridade', value: 'Média', icon: <AlertTriangle size={14} />, color: '#60a5fa' },
      ],
      action: {
        title: 'Chamado + Análise Técnica',
        description: 'Criar chamado e encaminhar para análise técnica com indicação de aplicação',
        color: '#818cf8',
        bgColor: 'rgba(129,140,248,0.1)',
        steps: [
          'Abrir chamado #0340 — Aplicação correta',
          'Solicitar dados completos do veículo (km, tipo de estrada)',
          'Encaminhar para análise técnica',
          'Sugerir kit Bump Trail — Long Travel para TR4',
        ],
      },
    };
  }

  if (isHilux || isMecanic) {
    return {
      fields: [
        { label: 'Perfil', value: 'Mecânico / Parceiro', icon: <User size={14} />, color: '#60a5fa' },
        { label: 'Veículo', value: 'Toyota Hilux SW4', icon: <Car size={14} />, color: '#f87171' },
        { label: 'Ano', value: '2019', icon: <Car size={14} />, color: '#94a3b8' },
        { label: 'Quilometragem', value: '95.000 km', icon: <Tag size={14} />, color: '#fbbf24' },
        { label: 'Categoria', value: 'Dúvida técnica', icon: <Tag size={14} />, color: '#818cf8' },
        { label: 'Problema', value: 'Batida no amortecedor dianteiro', icon: <AlertTriangle size={14} />, color: '#fb923c' },
        { label: 'Prioridade', value: 'Alta — mecânico parceiro', icon: <AlertTriangle size={14} />, color: '#f87171' },
      ],
      action: {
        title: 'Chamado + Análise Técnica (Alta Prioridade)',
        description: 'Abrir chamado de dúvida técnica e priorizar por ser parceiro',
        color: '#f87171',
        bgColor: 'rgba(248,113,113,0.1)',
        steps: [
          'Abrir chamado — Dúvida técnica (Alta prioridade)',
          'Solicitar fotos do amortecedor dianteiro',
          'Verificar se há vazamento de fluido',
          'Indicar Bump R3000-HD para Hilux 2019',
        ],
      },
    };
  }

  if (isCivic && isTrack) {
    return {
      fields: [
        { label: 'Perfil', value: 'Preparador', icon: <User size={14} />, color: '#f87171' },
        { label: 'Veículo', value: 'Honda Civic', icon: <Car size={14} />, color: '#f87171' },
        { label: 'Ano', value: '2018', icon: <Car size={14} />, color: '#94a3b8' },
        { label: 'Tipo de uso', value: 'Track day / Pista', icon: <Tag size={14} />, color: '#fbbf24' },
        { label: 'Categoria', value: 'Track day', icon: <Tag size={14} />, color: '#818cf8' },
        { label: 'Necessidade', value: 'Suspensão rosqueada com regulagem', icon: <AlertTriangle size={14} />, color: '#fb923c' },
        { label: 'Prioridade', value: 'Urgente — preparador', icon: <AlertTriangle size={14} />, color: '#f87171' },
      ],
      action: {
        title: 'Chamado + Orçamento Track Day',
        description: 'Abrir chamado urgente e preparar orçamento de kit rosqueado',
        color: '#f87171',
        bgColor: 'rgba(248,113,113,0.1)',
        steps: [
          'Abrir chamado — Track day (Urgente)',
          'Solicitar especificações do carro (peso, molas atuais)',
          'Preparar orçamento para kit Bump Sport Coilover',
          'Incluir informação sobre regulagem de altura e dureza',
        ],
      },
    };
  }

  return {
    fields: [
      { label: 'Cliente', value: 'Não identificado', icon: <User size={14} />, color: '#64748b' },
      { label: 'Veículo', value: 'Não identificado', icon: <Car size={14} />, color: '#64748b' },
      { label: 'Categoria', value: 'Dúvida técnica', icon: <Tag size={14} />, color: '#818cf8' },
      { label: 'Prioridade', value: 'Média', icon: <AlertTriangle size={14} />, color: '#60a5fa' },
    ],
    action: {
      title: 'Solicitar mais informações',
      description: 'A mensagem não contém dados suficientes para classificar automaticamente',
      color: '#f59e0b',
      bgColor: 'rgba(245,158,11,0.1)',
      steps: [
        'Abrir chamado genérico',
        'Solicitar: veículo, ano, tipo de uso',
        'Aguardar resposta do cliente',
      ],
    },
  };
}

interface TriagemPageProps {
  onNavigate: NavigateFn;
}

const TriagemPage: React.FC<TriagemPageProps> = ({ onNavigate }) => {
  const [inputText, setInputText] = useState(EXAMPLE_MESSAGES[0].text);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [visibleFields, setVisibleFields] = useState(0);

  const STEPS = [
    'Lendo mensagem recebida…',
    'Identificando veículo e perfil…',
    'Classificando categoria…',
    'Avaliando prioridade…',
    'Gerando ação sugerida…',
  ];

  const handleAnalyze = () => {
    if (!inputText.trim() || analyzing) return;
    setResult(null);
    setVisibleFields(0);
    setAnalyzing(true);
    setAnalysisStep(0);

    let step = 0;
    const stepInterval = setInterval(() => {
      step++;
      setAnalysisStep(step);
      if (step >= STEPS.length - 1) {
        clearInterval(stepInterval);
        setTimeout(() => {
          setAnalyzing(false);
          const res = analyzeMessage(inputText);
          setResult(res);
          let f = 0;
          const fieldInterval = setInterval(() => {
            f++;
            setVisibleFields(f);
            if (f >= res.fields.length) clearInterval(fieldInterval);
          }, 120);
        }, 300);
      }
    }, 380);
  };

  const handleReset = () => {
    setResult(null);
    setAnalyzing(false);
    setAnalysisStep(0);
    setVisibleFields(0);
  };

  return (
    <div>
      <div className="page-header">
        <div className="flex items-start gap-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(129,140,248,0.15)', border: '1px solid rgba(129,140,248,0.2)' }}
          >
            <Bot size={20} className="text-indigo-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900" style={{ letterSpacing: '-0.02em' }}>
              Triagem com IA
            </h2>
            <p className="text-sm mt-1" style={{ color: '#64748b' }}>
              Analise mensagens recebidas via WhatsApp e gere chamados automaticamente com classificação
              inteligente
            </p>
          </div>
        </div>
      </div>

      <div className="page-content">
        <div className="grid grid-cols-5 gap-5">
          {/* Left: Input + Examples */}
          <div className="col-span-2 flex flex-col gap-4">
            {/* Message input */}
            <div className="bc-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <MessageCircle size={15} className="text-emerald-400" />
                <p className="text-sm font-semibold text-gray-900">Mensagem recebida</p>
                <span
                  className="ml-auto text-xs px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(16,185,129,0.1)', color: '#34d399' }}
                >
                  WhatsApp
                </span>
              </div>
              <textarea
                className="bc-input resize-none text-sm w-full"
                rows={5}
                placeholder="Cole ou digite a mensagem recebida via WhatsApp…"
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  handleReset();
                }}
              />
              <div className="flex gap-2 mt-3">
                {!result && !analyzing && (
                  <button
                    onClick={handleAnalyze}
                    className="bc-btn-primary flex-1 justify-center"
                    disabled={!inputText.trim()}
                  >
                    <Sparkles size={15} />
                    Analisar com IA
                  </button>
                )}
                {(result || analyzing) && (
                  <button onClick={handleReset} className="bc-btn-secondary flex-1 justify-center">
                    <RotateCcw size={14} />
                    Nova análise
                  </button>
                )}
              </div>
            </div>

            {/* Example messages */}
            <div className="bc-card p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
                Exemplos para testar
              </p>
              <div className="flex flex-col gap-2">
                {EXAMPLE_MESSAGES.map((ex) => (
                  <button
                    key={ex.id}
                    onClick={() => {
                      setInputText(ex.text);
                      handleReset();
                    }}
                    className="text-left p-3 rounded-xl text-xs leading-relaxed transition-all hover:bg-white/5"
                    style={{
                      background: inputText === ex.text ? 'rgba(129,140,248,0.08)' : 'rgba(0,0,0,0.03)',
                      border: `1px solid ${inputText === ex.text ? 'rgba(129,140,248,0.2)' : 'rgba(0,0,0,0.06)'}`,
                      color: '#94a3b8',
                    }}
                  >
                    "{ex.text.slice(0, 90)}…"
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Analysis result */}
          <div className="col-span-3 flex flex-col gap-4">
            {/* Analyzing state */}
            {analyzing && (
              <div className="bc-card p-8 flex flex-col items-center justify-center text-center gap-5">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ background: 'rgba(129,140,248,0.15)', border: '1px solid rgba(129,140,248,0.2)' }}
                >
                  <Loader2 size={28} className="text-indigo-400 animate-spin" />
                </div>
                <div>
                  <p className="text-gray-900 font-semibold mb-1">Analisando mensagem…</p>
                  <p className="text-sm" style={{ color: '#64748b' }}>
                    {STEPS[Math.min(analysisStep, STEPS.length - 1)]}
                  </p>
                </div>
                <div className="w-full max-w-xs flex flex-col gap-1.5">
                  {STEPS.map((step, i) => (
                    <div key={step} className="flex items-center gap-2.5 text-xs">
                      {i < analysisStep ? (
                        <CheckCircle2 size={13} className="text-emerald-400 flex-shrink-0" />
                      ) : i === analysisStep ? (
                        <Loader2 size={13} className="text-indigo-400 flex-shrink-0 animate-spin" />
                      ) : (
                        <div
                          className="w-3.5 h-3.5 rounded-full border flex-shrink-0"
                          style={{ borderColor: '#1e2235' }}
                        />
                      )}
                      <span style={{ color: i <= analysisStep ? '#94a3b8' : '#334155' }}>
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Empty state */}
            {!analyzing && !result && (
              <div
                className="bc-card p-8 flex flex-col items-center justify-center text-center gap-4"
                style={{ minHeight: 320 }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: 'rgba(0,0,0,0.04)', border: '1px solid rgba(0,0,0,0.08)' }}
                >
                  <FileSearch size={24} style={{ color: '#334155' }} />
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: '#475569' }}>
                    Aguardando análise
                  </p>
                  <p className="text-xs mt-1.5 leading-relaxed max-w-xs" style={{ color: '#334155' }}>
                    Cole uma mensagem no campo ao lado e clique em "Analisar com IA" para ver a
                    classificação automática
                  </p>
                </div>
              </div>
            )}

            {/* Result */}
            {!analyzing && result && (
              <>
                {/* Extracted fields */}
                <div className="bc-card p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Zap size={15} className="text-amber-400" />
                    <p className="text-sm font-semibold text-gray-900">Dados extraídos automaticamente</p>
                    <span
                      className="ml-auto text-xs px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(16,185,129,0.1)', color: '#34d399' }}
                    >
                      IA Bump Control
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {result.fields.slice(0, visibleFields).map((field) => (
                      <div
                        key={field.label}
                        className="flex items-start gap-2.5 p-3 rounded-xl"
                        style={{
                          background: 'rgba(0,0,0,0.03)',
                          border: '1px solid rgba(0,0,0,0.06)',
                          transition: 'opacity 0.3s',
                        }}
                      >
                        <span style={{ color: field.color, marginTop: 2 }}>{field.icon}</span>
                        <div>
                          <p className="text-xs" style={{ color: '#475569' }}>
                            {field.label}
                          </p>
                          <p className="text-sm font-medium mt-0.5 text-slate-200">{field.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Suggested action */}
                {visibleFields >= result.fields.length && (
                  <div
                    className="bc-card p-5"
                    style={{
                      border: `1px solid ${result.action.color}30`,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center"
                        style={{ background: result.action.bgColor }}
                      >
                        <Bot size={14} style={{ color: result.action.color }} />
                      </div>
                      <p className="text-sm font-semibold text-gray-900">Ação sugerida pela IA</p>
                    </div>
                    <div
                      className="flex items-start gap-3 p-3 rounded-xl mb-4"
                      style={{ background: result.action.bgColor }}
                    >
                      <div>
                        <p className="text-sm font-semibold" style={{ color: result.action.color }}>
                          {result.action.title}
                        </p>
                        <p className="text-xs mt-1" style={{ color: '#94a3b8' }}>
                          {result.action.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 mb-4">
                      {result.action.steps.map((step, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs">
                          <span
                            className="w-4 h-4 rounded-full flex items-center justify-center text-gray-900 flex-shrink-0 font-bold"
                            style={{ background: result.action.color, fontSize: 9 }}
                          >
                            {i + 1}
                          </span>
                          <span style={{ color: '#94a3b8' }}>{step}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onNavigate('chamados')}
                        className="bc-btn-primary flex-1 justify-center text-sm"
                      >
                        <Plus size={15} />
                        Criar chamado
                      </button>
                      <button className="bc-btn-secondary flex-1 justify-center text-sm">
                        <ChevronRight size={15} />
                        Encaminhar para análise
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-4 mt-5">
          {[
            { label: 'Mensagens processadas hoje', value: '47', color: '#6366f1', icon: <Bot size={16} /> },
            { label: 'Taxa de acerto na categoria', value: '94%', color: '#10b981', icon: <CheckCircle2 size={16} /> },
            { label: 'Chamados criados via IA', value: '38', color: '#f59e0b', icon: <Zap size={16} /> },
            { label: 'Tempo médio de triagem', value: '< 3s', color: '#3b82f6', icon: <Loader2 size={16} /> },
          ].map((stat) => (
            <div key={stat.label} className="bc-card p-4 flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: `${stat.color}18` }}
              >
                <span style={{ color: stat.color }}>{stat.icon}</span>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs" style={{ color: '#475569' }}>
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TriagemPage;
