import React, { useState } from 'react';
import { Search, Users, Phone, MapPin, Car, MessageCircle, ChevronRight } from 'lucide-react';
import { ProfileBadge } from '../components/Badge';
import { mockClients } from '../data';
import type { NavigateFn } from '../types';

interface ClientesPageProps {
  onNavigate: NavigateFn;
}

const ClientesPage: React.FC<ClientesPageProps> = ({ onNavigate }) => {
  const [search, setSearch] = useState('');

  const filtered = mockClients.filter((c) => {
    const q = search.toLowerCase();
    return (
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.lastVehicle.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900" style={{ letterSpacing: '-0.02em' }}>
              Clientes
            </h2>
            <p className="text-sm mt-1" style={{ color: '#64748b' }}>
              {mockClients.length} clientes cadastrados · histórico de atendimentos
            </p>
          </div>
        </div>
      </div>

      <div className="page-content flex flex-col gap-5">
        {/* Summary cards */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total de clientes', value: mockClients.length.toString(), color: '#3b82f6', icon: <Users size={18} className="text-blue-400" />, iconBg: 'rgba(59,130,246,0.1)' },
            { label: 'Clientes finais', value: mockClients.filter(c => c.profile === 'Cliente final').length.toString(), color: '#94a3b8', icon: <Users size={18} className="text-slate-400" />, iconBg: 'rgba(148,163,184,0.1)' },
            { label: 'Preparadores', value: mockClients.filter(c => c.profile === 'Preparador').length.toString(), color: '#f87171', icon: <Car size={18} className="text-red-400" />, iconBg: 'rgba(248,113,113,0.1)' },
            { label: 'Oficinas & Mecânicos', value: mockClients.filter(c => c.profile === 'Oficina' || c.profile === 'Mecânico').length.toString(), color: '#60a5fa', icon: <MessageCircle size={18} className="text-blue-400" />, iconBg: 'rgba(96,165,250,0.1)' },
          ].map((card) => (
            <div key={card.label} className="stat-card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#475569' }}>
                    {card.label}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-2" style={{ letterSpacing: '-0.02em' }}>
                    {card.value}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: card.iconBg }}>
                  {card.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#475569' }} />
          <input
            type="text"
            className="bc-input pl-9"
            placeholder="Buscar por nome, telefone, cidade ou veículo…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Telefone</th>
                <th>Cidade</th>
                <th>Perfil</th>
                <th>Último veículo</th>
                <th>Atendimentos</th>
                <th>Último contato</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-10" style={{ color: '#475569' }}>
                    <Users size={32} className="mx-auto mb-3 opacity-30" />
                    <p className="text-sm">Nenhum cliente encontrado</p>
                  </td>
                </tr>
              )}
              {filtered.map((client) => (
                <tr key={client.id} style={{ cursor: 'pointer' }} onClick={() => onNavigate('chamados')}>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-gray-900"
                        style={{
                          background: client.profile === 'Preparador'
                            ? 'rgba(244,208,0,0.5)'
                            : client.profile === 'Oficina'
                            ? 'rgba(99,102,241,0.5)'
                            : client.profile === 'Mecânico'
                            ? 'rgba(59,130,246,0.5)'
                            : 'rgba(100,116,139,0.5)',
                        }}
                      >
                        {client.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-slate-200">{client.name}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <Phone size={12} style={{ color: '#475569' }} />
                      <span className="font-mono text-xs" style={{ color: '#94a3b8' }}>
                        {client.phone}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={12} style={{ color: '#475569' }} />
                      <span style={{ color: '#94a3b8' }}>
                        {client.city}, {client.state}
                      </span>
                    </div>
                  </td>
                  <td>
                    <ProfileBadge profile={client.profile} />
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <Car size={12} style={{ color: '#475569' }} />
                      <span className="text-xs" style={{ color: '#94a3b8' }}>
                        {client.lastVehicle}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-sm font-bold"
                        style={{
                          color: client.totalAttendances >= 5 ? '#f87171' : '#94a3b8',
                        }}
                      >
                        {client.totalAttendances}
                      </span>
                      {client.totalAttendances >= 5 && (
                        <span
                          className="text-xs px-1.5 py-0.5 rounded-md"
                          style={{ background: 'rgba(248,113,113,0.1)', color: '#f87171' }}
                        >
                          recorrente
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <span className="text-xs" style={{ color: '#64748b' }}>
                      {client.lastContact}
                    </span>
                  </td>
                  <td>
                    <ChevronRight size={14} style={{ color: '#334155' }} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs" style={{ color: '#334155' }}>
          Mostrando {filtered.length} de {mockClients.length} clientes
        </p>
      </div>
    </div>
  );
};

export default ClientesPage;
