export type TipoDespesa = 'fixa' | 'variavel';
export type TipoPagamento = 'boleto' | 'pix' | 'transferencia' | 'dinheiro' | 'outro';
export type StatusPagamento = 'pendente' | 'pago' | 'vencido' | 'cancelado';

export interface Despesa {
    id: string;
    condominioId: string;
    condominioNome: string;
    dataLancamento: Date;
    lancadoPor: string;
    lancadoPorNome: string;
    mesReferencia: string;
    fornecedor: string;
    descricao: string;
    valorTotal: number;
    numeroParcelas: number;
    parcelaAtual: number;
    tipo: TipoDespesa;
    dataVencimento: Date;
    dataPagamento?: Date;
    tipoPagamento?: TipoPagamento;
    status: StatusPagamento;
    pagoPor?: string;
    pagoPorNome?: string;
    observacoes?: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface AuditLog {
    id: string;
    despesaId: string;
    acao: 'criado' | 'editado' | 'quitado' | 'cancelado';
    usuarioId: string;
    usuarioNome: string;
    data: Date;
    alteracoes?: Record<string, { anterior: any; novo: any }>;
}
