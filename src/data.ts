export type Screen = 'home' | 'avisos' | 'solicitacoes' | 'reservas' | 'eventos' | 'sustentabilidade' | 'comunidade' | 'achados' | 'perfil';
export type RequestStatus = 'Aberto' | 'Em andamento' | 'Resolvido';
export type Maintenance = { id: number; title: string; location: string; detail: string; status: RequestStatus };
export type FoundItem = { id: number; title: string; location: string; kind: 'Achado' | 'Perdido' };
export type EventItem = { id: number; day: string; month: string; title: string; time: string; location: string; label: string };

export const notices = [
  { id: 1, tag: 'IMPORTANTE', title: 'Limpeza da caixa d’água', desc: 'O abastecimento poderá ser interrompido durante a manutenção.', date: '15 de novembro', color: '#FCEBE7' },
  { id: 2, tag: 'MANUTENÇÃO', title: 'Revisão dos elevadores', desc: 'A equipe técnica realizará uma inspeção preventiva.', date: '18 de novembro', color: '#E7F0FA' },
  { id: 3, tag: 'COMUNIDADE', title: 'Encontro de moradores', desc: 'Participe das conversas sobre melhorias para nosso condomínio.', date: '25 de novembro', color: '#E8F7EE' },
];
export const initialRequests: Maintenance[] = [
  { id: 108, title: 'Lâmpada queimada', location: 'Garagem · Bloco A', detail: 'Ponto de iluminação perto da entrada.', status: 'Em andamento' },
  { id: 107, title: 'Portão social', location: 'Entrada principal', detail: 'Solicitação de avaliação do fechamento.', status: 'Resolvido' },
];
export const spaces = [
  { id: 1, name: 'Salão de festas', icon: '✦', people: 'Até 50 pessoas', about: 'Celebrações e confraternizações' },
  { id: 2, name: 'Churrasqueira', icon: '☼', people: 'Até 20 pessoas', about: 'Encontros ao ar livre' },
  { id: 3, name: 'Quadra', icon: '◈', people: 'Uso compartilhado', about: 'Esportes e lazer' },
];
export const events: EventItem[] = [
  { id: 1, day: '28', month: 'NOV', title: 'Encontro de moradores', time: '18h', location: 'Salão de festas', label: 'Convivência' },
  { id: 2, day: '03', month: 'DEZ', title: 'Campanha de doação', time: '9h', location: 'Hall de entrada', label: 'Solidariedade' },
  { id: 3, day: '10', month: 'DEZ', title: 'Oficina de reciclagem', time: '16h', location: 'Área de convivência', label: 'Sustentabilidade' },
];
export const initialFound: FoundItem[] = [
  { id: 1, title: 'Chave com chaveiro azul', location: 'Portaria', kind: 'Achado' },
  { id: 2, title: 'Garrafa térmica', location: 'Academia', kind: 'Perdido' },
  { id: 3, title: 'Óculos de grau', location: 'Quadra', kind: 'Achado' },
];
