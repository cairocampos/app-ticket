export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high" | "urgent";

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  requester: string;
  assignee: string | null;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// Armazenamento em memória com dados fictícios.
// Os dados são reiniciados sempre que o servidor reinicia.
const tickets: Ticket[] = [
  {
    id: "TCK-1001",
    title: "Erro ao fazer login no portal",
    description:
      "Usuário recebe mensagem 'credenciais inválidas' mesmo com a senha correta.",
    status: "open",
    priority: "high",
    requester: "Usuário Exemplo A",
    assignee: null,
    tags: ["autenticação", "portal"],
    createdAt: "2026-12-15T09:12:00.000Z",
    updatedAt: "2026-12-15T09:12:00.000Z",
  },
  {
    id: "TCK-1002",
    title: "Lentidão na geração de relatórios",
    description:
      "O relatório mensal de vendas leva mais de 5 minutos para ser gerado.",
    status: "in_progress",
    priority: "medium",
    requester: "Usuário Exemplo B",
    assignee: "Analista Suporte 1",
    tags: ["performance", "relatórios"],
    createdAt: "2026-12-16T14:30:00.000Z",
    updatedAt: "2026-12-18T10:05:00.000Z",
  },
  {
    id: "TCK-1003",
    title: "Solicitação de acesso ao sistema financeiro",
    description:
      "Novo colaborador precisa de acesso de leitura ao módulo financeiro.",
    status: "resolved",
    priority: "low",
    requester: "Usuário Exemplo C",
    assignee: "Analista Suporte 2",
    tags: ["acesso", "financeiro"],
    createdAt: "2026-12-17T08:45:00.000Z",
    updatedAt: "2026-12-17T16:20:00.000Z",
  },
  {
    id: "TCK-1004",
    title: "Impressora do 3º andar não responde",
    description:
      "A impressora compartilhada aparece offline para todos os usuários.",
    status: "closed",
    priority: "low",
    requester: "Usuário Exemplo D",
    assignee: "Analista Suporte 1",
    tags: ["hardware", "impressora"],
    createdAt: "2026-12-18T11:00:00.000Z",
    updatedAt: "2026-12-19T09:30:00.000Z",
  },
  {
    id: "TCK-1005",
    title: "Sistema de pagamentos fora do ar",
    description: "Checkout retorna erro 502 para todas as transações.",
    status: "in_progress",
    priority: "urgent",
    requester: "Usuário Exemplo E",
    assignee: "Analista Suporte 3",
    tags: ["pagamentos", "incidente"],
    createdAt: "2026-12-21T07:55:00.000Z",
    updatedAt: "2026-12-21T08:10:00.000Z",
  },
];

export function listTickets(): Ticket[] {
  return tickets;
}
