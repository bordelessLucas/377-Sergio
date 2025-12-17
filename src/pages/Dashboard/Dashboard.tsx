import { useState, useEffect } from 'react';
import { useAuthContext } from '../../contexts/AuthContext';
import Sidebar from '../../components/Sidebar/Sidebar';
import Header from '../../components/Header/Header';
import StatsCards from '../../components/StatsCards/StatsCards';
import CondominiosList from '../../components/CondominiosList/CondominiosList';
import DespesasList from '../../components/DespesasList/DespesasList';
import type { Condominio } from '../../types/condominio';
import type { Despesa } from '../../types/despesa';
import {
    PieChart, Pie, Cell, ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
    const { user } = useAuthContext();
    const [condominios, setCondominios] = useState<Condominio[]>([]);
    const [despesas, setDespesas] = useState<Despesa[]>([]);
    const [selectedCondominio, setSelectedCondominio] = useState<Condominio | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
        
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            // Dados mockados para demonstração
            // Em produção, substituir por chamadas reais ao Firebase
            const mockCondominios: Condominio[] = [
                {
                    id: '1',
                    nome: 'Residencial Green Park',
                    endereco: 'Rua das Flores, 123',
                    cidade: 'São Paulo',
                    estado: 'SP',
                    cep: '01234-567',
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: user?.uid || '',
                },
                {
                    id: '2',
                    nome: 'Edifício Central',
                    endereco: 'Av. Paulista, 1000',
                    cidade: 'São Paulo',
                    estado: 'SP',
                    cep: '01310-100',
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: user?.uid || '',
                },
                {
                    id: '3',
                    nome: 'Condomínio Vista Mar',
                    endereco: 'Rua do Mar, 456',
                    cidade: 'Santos',
                    estado: 'SP',
                    cep: '11000-000',
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: user?.uid || '',
                },
            ];

            const mockDespesas: Despesa[] = [
                {
                    id: '1',
                    condominioId: '1',
                    condominioNome: 'Residencial Green Park',
                    dataLancamento: new Date('2024-01-15'),
                    lancadoPor: user?.uid || '',
                    lancadoPorNome: user?.email || 'Usuário',
                    mesReferencia: '2024-01',
                    fornecedor: 'Empresa de Limpeza XYZ',
                    descricao: 'Serviço de limpeza mensal',
                    valorTotal: 2500.00,
                    numeroParcelas: 1,
                    parcelaAtual: 1,
                    tipo: 'fixa',
                    dataVencimento: new Date('2024-02-05'),
                    status: 'pendente',
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    id: '2',
                    condominioId: '1',
                    condominioNome: 'Residencial Green Park',
                    dataLancamento: new Date('2024-01-20'),
                    lancadoPor: user?.uid || '',
                    lancadoPorNome: user?.email || 'Usuário',
                    mesReferencia: '2024-01',
                    fornecedor: 'Segurança Total',
                    descricao: 'Serviço de portaria',
                    valorTotal: 3500.00,
                    numeroParcelas: 1,
                    parcelaAtual: 1,
                    tipo: 'fixa',
                    dataVencimento: new Date('2024-01-30'),
                    dataPagamento: new Date('2024-01-28'),
                    tipoPagamento: 'pix',
                    status: 'pago',
                    pagoPor: user?.uid || '',
                    pagoPorNome: user?.email || 'Usuário',
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    id: '3',
                    condominioId: '2',
                    condominioNome: 'Edifício Central',
                    dataLancamento: new Date('2024-01-10'),
                    lancadoPor: user?.uid || '',
                    lancadoPorNome: user?.email || 'Usuário',
                    mesReferencia: '2024-01',
                    fornecedor: 'Manutenção Express',
                    descricao: 'Reparo no elevador',
                    valorTotal: 5000.00,
                    numeroParcelas: 3,
                    parcelaAtual: 1,
                    tipo: 'variavel',
                    dataVencimento: new Date('2024-01-25'),
                    status: 'vencido',
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    id: '4',
                    condominioId: '2',
                    condominioNome: 'Edifício Central',
                    dataLancamento: new Date('2024-01-10'),
                    lancadoPor: user?.uid || '',
                    lancadoPorNome: user?.email || 'Usuário',
                    mesReferencia: '2024-02',
                    fornecedor: 'Manutenção Express',
                    descricao: 'Reparo no elevador - Parcela 2',
                    valorTotal: 5000.00,
                    numeroParcelas: 3,
                    parcelaAtual: 2,
                    tipo: 'variavel',
                    dataVencimento: new Date('2024-02-25'),
                    status: 'pendente',
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
            ];

            setCondominios(mockCondominios);
            setDespesas(mockDespesas);
        } catch (error) {
            console.error('Erro ao carregar dados:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSelectCondominio = (condominio: Condominio) => {
        setSelectedCondominio(condominio);
    };

    if (loading) {
        return (
            <div className="dashboard-loading">
                <div className="loading-spinner"></div>
                <p>Carregando...</p>
            </div>
        )
    }

    return (
        <div className="dashboard-container">
            <Sidebar />
            <Header />
            <main className="dashboard-main">
                <div className="dashboard-content">
                    <div className="dashboard-welcome">
                        <h1>Bem-vindo ao Sistema de Contas a Pagar</h1>
                        <p>Gerencie as despesas dos condomínios de forma centralizada e eficiente</p>
                    </div>

                    <StatsCards despesas={despesas} />

                    {/* Gráficos */}
                    <div className="charts-section">
                        <div className="chart-card">
                            <h3>Status das Despesas</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie
                                        data={[
                                            { name: 'Pendentes', value: despesas.filter(d => d.status === 'pendente').length, color: '#f59e0b' },
                                            { name: 'Vencidas', value: despesas.filter(d => d.status === 'vencido').length, color: '#ef4444' },
                                            { name: 'Pagas', value: despesas.filter(d => d.status === 'pago').length, color: '#10b981' },
                                        ].filter(d => d.value > 0)}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={90}
                                        paddingAngle={5}
                                        dataKey="value"
                                        label={({ name, value }) => `${name}: ${value}`}
                                    >
                                        {[
                                            { name: 'Pendentes', value: despesas.filter(d => d.status === 'pendente').length, color: '#f59e0b' },
                                            { name: 'Vencidas', value: despesas.filter(d => d.status === 'vencido').length, color: '#ef4444' },
                                            { name: 'Pagas', value: despesas.filter(d => d.status === 'pago').length, color: '#10b981' },
                                        ].filter(d => d.value > 0).map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="chart-card">
                            <h3>Despesas por Condomínio</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={condominios.map(c => ({
                                    name: c.nome.length > 12 ? c.nome.substring(0, 12) + '...' : c.nome,
                                    total: despesas.filter(d => d.condominioId === c.id).reduce((s, d) => s + d.valorTotal, 0),
                                }))}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                    <XAxis dataKey="name" fontSize={11} stroke="#6b7280" />
                                    <YAxis fontSize={11} stroke="#6b7280" tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`} />
                                    <Tooltip formatter={(value) => typeof value === 'number' ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value) : value} />
                                    <Bar dataKey="total" fill="#6ba88a" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="chart-card">
                            <h3>Tipo de Despesas (Valor)</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie
                                        data={[
                                            { name: 'Fixas', value: despesas.filter(d => d.tipo === 'fixa').reduce((s, d) => s + d.valorTotal, 0), color: '#3b82f6' },
                                            { name: 'Variáveis', value: despesas.filter(d => d.tipo === 'variavel').reduce((s, d) => s + d.valorTotal, 0), color: '#8b5cf6' },
                                        ].filter(d => d.value > 0)}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={90}
                                        paddingAngle={5}
                                        dataKey="value"
                                        label={({ name }) => name}
                                    >
                                        {[
                                            { name: 'Fixas', value: despesas.filter(d => d.tipo === 'fixa').reduce((s, d) => s + d.valorTotal, 0), color: '#3b82f6' },
                                            { name: 'Variáveis', value: despesas.filter(d => d.tipo === 'variavel').reduce((s, d) => s + d.valorTotal, 0), color: '#8b5cf6' },
                                        ].filter(d => d.value > 0).map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value) => typeof value === 'number' ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value) : value} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <CondominiosList
                        condominios={condominios}
                        onSelect={handleSelectCondominio}
                        selectedId={selectedCondominio?.id}
                    />

                    <DespesasList
                        despesas={despesas}
                        condominioId={selectedCondominio?.id}
                    />
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
