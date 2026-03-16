import React from 'react';
import { Settings, Bell, Users, Lock, Sliders, Palette, Database } from 'lucide-react';

const ConfiguracoesPage: React.FC = () => {
  return (
    <div>
      <div className="page-header">
        <h2 className="text-2xl font-bold text-gray-900" style={{ letterSpacing: '-0.02em' }}>
          Configurações
        </h2>
        <p className="text-sm mt-1" style={{ color: '#64748b' }}>
          Configurações gerais do sistema
        </p>
      </div>

      <div className="page-content">
        <div className="grid grid-cols-3 gap-4">
          {[
            {
              icon: <Users size={20} className="text-blue-500" />,
              iconBg: 'rgba(59,130,246,0.1)',
              title: 'Equipe e atendentes',
              desc: 'Gerenciar usuários, perfis e permissões de acesso',
            },
            {
              icon: <Bell size={20} className="text-amber-500" />,
              iconBg: 'rgba(245,158,11,0.1)',
              title: 'Notificações',
              desc: 'Configurar alertas, lembretes e notificações automáticas',
            },
            {
              icon: <Sliders size={20} className="text-purple-500" />,
              iconBg: 'rgba(139,92,246,0.1)',
              title: 'Regras de triagem',
              desc: 'Personalizar categorias e critérios da triagem automática',
            },
            {
              icon: <Lock size={20} className="text-red-500" />,
              iconBg: 'rgba(239,68,68,0.1)',
              title: 'Segurança',
              desc: 'Senha, autenticação em dois fatores e sessões ativas',
            },
            {
              icon: <Palette size={20} className="text-emerald-500" />,
              iconBg: 'rgba(16,185,129,0.1)',
              title: 'Aparência',
              desc: 'Tema, cores e personalização da interface',
            },
            {
              icon: <Database size={20} className="text-cyan-500" />,
              iconBg: 'rgba(6,182,212,0.1)',
              title: 'Dados e exportação',
              desc: 'Exportar relatórios, backup e integração com planilhas',
            },
          ].map((item) => (
            <button
              key={item.title}
              className="bc-card p-6 text-left flex items-start gap-4 hover:shadow-md transition-all cursor-pointer group"
              style={{ width: '100%' }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: item.iconBg }}
              >
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                <p className="text-xs mt-1.5 leading-relaxed" style={{ color: '#475569' }}>
                  {item.desc}
                </p>
              </div>
              <Settings size={14} className="ml-auto mt-1 flex-shrink-0 opacity-40 group-hover:opacity-70 transition-opacity" style={{ color: '#334155' }} />
            </button>
          ))}
        </div>

        <div
          className="mt-6 bc-card p-6"
          style={{ borderColor: 'rgba(244,208,0,0.2)' }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#64748b' }}>
            Informações do sistema
          </p>
          <div className="grid grid-cols-6 gap-6 text-xs">
            {[
              { label: 'Versão', value: '1.0.0-demo' },
              { label: 'Ambiente', value: 'Demonstração' },
              { label: 'Plano', value: 'Business Pro' },
              { label: 'Última atualização', value: '16/03/2026' },
              { label: 'Chamados este mês', value: '341' },
              { label: 'Uptime', value: '99,8%' },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-xs mb-1" style={{ color: '#64748b' }}>{item.label}</p>
                <p className="font-semibold text-gray-800 text-sm">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfiguracoesPage;
