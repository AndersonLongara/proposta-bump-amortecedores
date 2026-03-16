export type TicketStatus =
  | 'novo-contato'
  | 'em-triagem'
  | 'aguardando-informacoes'
  | 'em-analise-tecnica'
  | 'em-orcamento'
  | 'respondido'
  | 'aguardando-cliente'
  | 'concluido'
  | 'cancelado';

export type TicketCategory =
  | 'Dúvida técnica'
  | 'Orçamento'
  | 'Aplicação correta'
  | 'Produto sob medida'
  | 'Suporte pós-venda'
  | 'Ocorrência'
  | 'Instalação'
  | 'Preparação off-road'
  | 'Track day'
  | 'Arrancada';

export type Priority = 'baixa' | 'media' | 'alta' | 'urgente';

export type ClientProfile = 'Cliente final' | 'Mecânico' | 'Oficina' | 'Preparador';

export interface ChatMessage {
  id: string;
  sender: 'client' | 'agent' | 'system';
  senderName: string;
  content: string;
  timestamp: string;
  type: 'text' | 'system' | 'image';
}

export interface Ticket {
  id: string;
  number: string;
  clientName: string;
  phone: string;
  city: string;
  state: string;
  vehicle: string;
  vehicleYear: number;
  category: TicketCategory;
  status: TicketStatus;
  attendant: string;
  openDate: string;
  openTime: string;
  description: string;
  priority: Priority;
  profile: ClientProfile;
  messages: ChatMessage[];
  diagnosis?: string;
  technicalGuidance?: string;
  productSuggestion?: string;
  estimatedQuote?: string;
  internalNotes?: string;
  applicationType?: string;
  technicalNotes?: string;
  origin: 'WhatsApp';
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  city: string;
  state: string;
  lastVehicle: string;
  totalAttendances: number;
  lastContact: string;
  profile: ClientProfile;
}

export type Page =
  | 'dashboard'
  | 'chamados'
  | 'kanban'
  | 'chamado-detalhe'
  | 'triagem'
  | 'whatsapp'
  | 'clientes'
  | 'relatorios'
  | 'configuracoes';

export type NavigateFn = (page: Page, ticketId?: string) => void;
