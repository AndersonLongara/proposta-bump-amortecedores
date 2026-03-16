import React, { useState } from 'react';
import { Eye, EyeOff, MessageCircle, Shield, Zap, ArrowLeft } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
  onBackToProposal: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBackToProposal }) => {
  const [email, setEmail] = useState('carlos@bumpeamortecedores.com.br');
  const [password, setPassword] = useState('•••••••••');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Preencha todos os campos.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1200);
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: '#f1f5f9' }}
    >
      {/* Left panel — branding */}
      <div
        className="hidden lg:flex flex-col justify-between w-[480px] flex-shrink-0 p-12"
        style={{
          background: '#1a1a1a',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Top logo */}
        <div>
          <img
            src="/bump-logo.png"
            alt="Bump Amortecedores"
            style={{ height: 38, width: 'auto', maxWidth: 180, objectFit: 'contain' }}
          />
        </div>

        {/* Main copy */}
        <div>
          <h2
            className="text-4xl font-bold leading-tight text-white"
            style={{ letterSpacing: '-0.02em' }}
          >
            Central de Atendimento
            <br />
            <span style={{ color: '#F4D000' }}>Técnico e Comercial</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed" style={{ color: '#94a3b8' }}>
            Organize os atendimentos recebidos via WhatsApp em um único sistema. Do primeiro
            contato à conclusão — com histórico, triagem inteligente e resposta rápida.
          </p>

          <div className="mt-10 flex flex-col gap-4">
            {[
              {
                icon: <MessageCircle size={18} className="text-emerald-400" />,
                title: 'WhatsApp integrado',
                desc: 'Receba e responda mensagens sem sair do sistema',
              },
              {
                icon: <Zap size={18} className="text-amber-400" />,
                title: 'Triagem com IA',
                desc: 'Classificação automática de categoria e urgência',
              },
              {
                icon: <Shield size={18} className="text-blue-400" />,
                title: 'Histórico estruturado',
                desc: 'Nada se perde — cada atendimento com rastreabilidade completa',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                >
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer tagline */}
        <div>
          <p className="text-sm font-medium" style={{ color: '#334155' }}>
            "Menos planilha. Mais controle."
          </p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-8 relative">
        <button
          onClick={onBackToProposal}
          className="absolute top-6 left-6 flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors hover:bg-gray-100"
          style={{ color: '#64748b', border: '1px solid rgba(0,0,0,0.09)', background: '#f8fafc' }}
        >
          <ArrowLeft size={13} />
          Voltar à Proposta
        </button>
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="mb-10 lg:hidden">
            <img
              src="/bump-logo.png"
              alt="Bump Amortecedores"
              style={{ height: 30, width: 'auto', maxWidth: 160, objectFit: 'contain' }}
            />
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900" style={{ letterSpacing: '-0.01em' }}>
              Acessar sistema
            </h1>
            <p className="text-sm mt-1.5" style={{ color: '#64748b' }}>
              Entre com suas credenciais de atendente
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                E-mail
              </label>
              <input
                type="email"
                className="bc-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                autoComplete="email"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                Senha
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  className="bc-input pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Sua senha"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: '#475569' }}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <button
                type="button"
                className="text-xs mt-2 hover:text-red-400 transition-colors"
                style={{ color: '#475569' }}
              >
                Esqueci minha senha
              </button>
            </div>

            {error && (
              <p className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="bc-btn-primary justify-center py-3 text-sm font-semibold mt-1"
              style={{ width: '100%' }}
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
                  />
                  Entrando…
                </span>
              ) : (
                'Entrar no Bump Control'
              )}
            </button>
          </form>

          <p className="text-xs text-center mt-8" style={{ color: '#334155' }}>
            Bump Control · Central de Atendimento via WhatsApp
            <br />
            Versão demo 1.0 · Março 2026
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
