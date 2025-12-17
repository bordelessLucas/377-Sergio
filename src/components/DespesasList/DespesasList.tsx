import { useState } from 'react';
import type { Despesa, StatusPagamento, TipoDespesa } from '../../types/despesa';
import './DespesasList.css';

interface DespesasListProps {
    despesas: Despesa[];
    condominioId?: string;
}

const DespesasList = ({ despesas, condominioId }: DespesasListProps) => {
    const [filtroStatus, setFiltroStatus] = useState<StatusPagamento | 'todos'>('todos');
    const [filtroTipo, setFiltroTipo] = useState<TipoDespesa | 'todos'>('todos');
    const [filtroMes, setFiltroMes] = useState<string>('');

    const despesasFiltradas = despesas.filter(despesa => {
        if (condominioId && despesa.condominioId !== condominioId) return false;
        if (filtroStatus !== 'todos' && despesa.status !== filtroStatus) return false;
        if (filtroTipo !== 'todos' && despesa.tipo !== filtroTipo) return false;
        if (filtroMes && despesa.mesReferencia !== filtroMes) return false;
        return true;
    });

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    };

    const formatDate = (date: Date | string) => {
        const d = typeof date === 'string' ? new Date(date) : date;
        return new Intl.DateTimeFormat('pt-BR').format(d);
    };

    const getStatusBadge = (status: StatusPagamento) => {
        const badges = {
            pendente: { label: 'Pendente', class: 'badge-pendente' },
            pago: { label: 'Pago', class: 'badge-pago' },
            vencido: { label: 'Vencido', class: 'badge-vencido' },
            cancelado: { label: 'Cancelado', class: 'badge-cancelado' },
        };
        return badges[status] || badges.pendente;
    };

    const getTipoBadge = (tipo: TipoDespesa) => {
        return tipo === 'fixa' 
            ? { label: 'Fixa', class: 'badge-fixa' }
            : { label: 'Variável', class: 'badge-variavel' };
    };

    // Gerar lista de meses para o filtro
    const meses = Array.from({ length: 12 }, (_, i) => {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        return date.toISOString().slice(0, 7);
    });

    return (
        <div className="despesas-list">
            <div className="despesas-header">
                <h3 className="section-title">Despesas</h3>
                <div className="filtros">
                    <select
                        className="filtro-select"
                        value={filtroStatus}
                        onChange={(e) => setFiltroStatus(e.target.value as StatusPagamento | 'todos')}
                    >
                        <option value="todos">Todos os status</option>
                        <option value="pendente">Pendente</option>
                        <option value="pago">Pago</option>
                        <option value="vencido">Vencido</option>
                        <option value="cancelado">Cancelado</option>
                    </select>
                    <select
                        className="filtro-select"
                        value={filtroTipo}
                        onChange={(e) => setFiltroTipo(e.target.value as TipoDespesa | 'todos')}
                    >
                        <option value="todos">Todos os tipos</option>
                        <option value="fixa">Fixa</option>
                        <option value="variavel">Variável</option>
                    </select>
                    <input
                        type="month"
                        className="filtro-input"
                        value={filtroMes}
                        onChange={(e) => setFiltroMes(e.target.value)}
                        placeholder="Mês/Ano"
                    />
                </div>
            </div>

            {despesasFiltradas.length === 0 ? (
                <div className="despesas-empty">
                    <p>Nenhuma despesa encontrada com os filtros selecionados.</p>
                </div>
            ) : (
                <div className="despesas-table-container">
                    <table className="despesas-table">
                        <thead>
                            <tr>
                                <th>Fornecedor</th>
                                <th>Descrição</th>
                                <th>Condomínio</th>
                                <th>Valor</th>
                                <th>Vencimento</th>
                                <th>Parcela</th>
                                <th>Tipo</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {despesasFiltradas.map((despesa) => {
                                const statusBadge = getStatusBadge(despesa.status);
                                const tipoBadge = getTipoBadge(despesa.tipo);
                                return (
                                    <tr key={despesa.id}>
                                        <td>{despesa.fornecedor}</td>
                                        <td>{despesa.descricao}</td>
                                        <td>{despesa.condominioNome}</td>
                                        <td className="valor-cell">{formatCurrency(despesa.valorTotal)}</td>
                                        <td>{formatDate(despesa.dataVencimento)}</td>
                                        <td>{despesa.parcelaAtual}/{despesa.numeroParcelas}</td>
                                        <td>
                                            <span className={`badge ${tipoBadge.class}`}>
                                                {tipoBadge.label}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`badge ${statusBadge.class}`}>
                                                {statusBadge.label}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default DespesasList;

