import type { Despesa } from '../../types/despesa';
import { HiClock, HiExclamationCircle, HiCheckCircle, HiCalendar } from 'react-icons/hi';
import './StatsCards.css';

interface StatsCardsProps {
    despesas: Despesa[];
}

const StatsCards = ({ despesas }: StatsCardsProps) => {
    const hoje = new Date();
    const mesAtual = hoje.getMonth();
    const anoAtual = hoje.getFullYear();

    const despesasPendentes = despesas.filter(d => d.status === 'pendente');
    const despesasVencidas = despesas.filter(d => {
        const vencimento = new Date(d.dataVencimento);
        return d.status === 'pendente' && vencimento < hoje;
    });
    const despesasPagas = despesas.filter(d => d.status === 'pago');
    
    const despesasMesAtual = despesas.filter(d => {
        const data = new Date(d.dataVencimento);
        return data.getMonth() === mesAtual && data.getFullYear() === anoAtual;
    });

    const totalPendente = despesasPendentes.reduce((sum, d) => sum + d.valorTotal, 0);
    const totalVencido = despesasVencidas.reduce((sum, d) => sum + d.valorTotal, 0);
    const totalPago = despesasPagas.reduce((sum, d) => sum + d.valorTotal, 0);
    const totalMesAtual = despesasMesAtual.reduce((sum, d) => sum + d.valorTotal, 0);

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    };

    const cards = [
        {
            title: 'Pendentes',
            value: formatCurrency(totalPendente),
            count: despesasPendentes.length,
            color: '#7CFC00',
            icon: HiClock
        },
        {
            title: 'Vencidas',
            value: formatCurrency(totalVencido),
            count: despesasVencidas.length,
            color: '#dc2626',
            icon: HiExclamationCircle
        },
        {
            title: 'Pagas',
            value: formatCurrency(totalPago),
            count: despesasPagas.length,
            color: '#10b981',
            icon: HiCheckCircle
        },
        {
            title: 'Mês Atual',
            value: formatCurrency(totalMesAtual),
            count: despesasMesAtual.length,
            color: '#2F2F2F',
            icon: HiCalendar
        },
    ];

    return (
        <div className="stats-cards">
            {cards.map((card, index) => {
                const IconComponent = card.icon;
                return (
                    <div key={index} className="stat-card">
                        <div className="stat-card-header">
                            <IconComponent className="stat-icon" style={{ color: card.color }} />
                            <h3 className="stat-title">{card.title}</h3>
                        </div>
                        <div className="stat-card-body">
                            <p className="stat-value">{card.value}</p>
                            <p className="stat-count">{card.count} despesa{card.count !== 1 ? 's' : ''}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default StatsCards;

