import { useState, useEffect } from 'react';
import { useAuthContext } from '../../contexts/AuthContext';
import Sidebar from '../../components/Sidebar/Sidebar';
import Header from '../../components/Header/Header';
import type { Condominio } from '../../types/condominio';
import type { Despesa, TipoDespesa, TipoPagamento, StatusPagamento } from '../../types/despesa';
import './Despesas.css';

const Despesas = () => {
    const { user } = useAuthContext();
    const [condominios, setCondominios] = useState<Condominio[]>([]);
    const [despesas, setDespesas] = useState<Despesa[]>([]);
    const [filteredDespesas, setFilteredDespesas] = useState<Despesa[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingDespesa, setEditingDespesa] = useState<Despesa | null>(null);
    const [viewMode, setViewMode] = useState<'todas' | 'pendente' | 'vencido' | 'pago'>('todas');
    
    // Filtros
    const [filters, setFilters] = useState({
        condominioId: '',
        status: '',
        tipo: '',
        fornecedor: '',
        mesReferencia: '',
        competencia: '',
    });

    // Form states
    const [formData, setFormData] = useState({
        condominioId: '',
        mesReferencia: '',
        fornecedor: '',
        descricao: '',
        valorTotal: '',
        numeroParcelas: '1',
        parcelaAtual: '1',
        tipo: 'variavel' as TipoDespesa,
        dataVencimento: '',
        dataPagamento: '',
        tipoPagamento: '' as TipoPagamento | '',
        status: 'pendente' as StatusPagamento,
        observacoes: '',
    });

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [despesas, filters, viewMode]);

    const loadData = async () => {
        setLoading(true);
        try {
            // Carregar condomínios
            const mockCondominios: Condominio[] = [
                {
                    id: '1',
                    nome: 'Residencial Green Park',
                    endereco: 'Rua das Flores, 123',
                    cidade: 'São Paulo',
                    estado: 'SP',
                    cep: '01234-567',
                    createdAt: new Date('2024-01-01'),
                    updatedAt: new Date('2024-01-01'),
                    createdBy: user?.uid || '',
                },
                {
                    id: '2',
                    nome: 'Edifício Central',
                    endereco: 'Av. Paulista, 1000',
                    cidade: 'São Paulo',
                    estado: 'SP',
                    cep: '01310-100',
                    createdAt: new Date('2024-01-05'),
                    updatedAt: new Date('2024-01-05'),
                    createdBy: user?.uid || '',
                },
                {
                    id: '3',
                    nome: 'Condomínio Vista Mar',
                    endereco: 'Rua do Mar, 456',
                    cidade: 'Santos',
                    estado: 'SP',
                    cep: '11000-000',
                    createdAt: new Date('2024-01-10'),
                    updatedAt: new Date('2024-01-10'),
                    createdBy: user?.uid || '',
                },
            ];

            // Carregar despesas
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

    const applyFilters = () => {
        let filtered = [...despesas];

        // Filtro por modo de visualização
        if (viewMode === 'pendente') {
            filtered = filtered.filter(d => d.status === 'pendente');
        } else if (viewMode === 'vencido') {
            filtered = filtered.filter(d => d.status === 'vencido');
        } else if (viewMode === 'pago') {
            filtered = filtered.filter(d => d.status === 'pago');
        }

        // Filtros adicionais
        if (filters.condominioId) {
            filtered = filtered.filter(d => d.condominioId === filters.condominioId);
        }
        if (filters.status) {
            filtered = filtered.filter(d => d.status === filters.status);
        }
        if (filters.tipo) {
            filtered = filtered.filter(d => d.tipo === filters.tipo);
        }
        if (filters.fornecedor) {
            filtered = filtered.filter(d => 
                d.fornecedor.toLowerCase().includes(filters.fornecedor.toLowerCase())
            );
        }
        if (filters.mesReferencia) {
            const mesRefISO = convertMonthYearToISO(filters.mesReferencia);
            filtered = filtered.filter(d => d.mesReferencia === mesRefISO);
        }
        if (filters.competencia) {
            const compISO = convertMonthYearToISO(filters.competencia);
            filtered = filtered.filter(d => d.mesReferencia === compISO);
        }

        setFilteredDespesas(filtered);
    };

    const handleOpenModal = (despesa?: Despesa) => {
        if (despesa) {
            setEditingDespesa(despesa);
            const dataVenc = formatDate(despesa.dataVencimento);
            const dataPag = despesa.dataPagamento ? formatDate(despesa.dataPagamento) : '';
            const [year, month] = despesa.mesReferencia.split('-');
            const mesRef = `${month}/${year}`;
            
            setFormData({
                condominioId: despesa.condominioId,
                mesReferencia: mesRef,
                fornecedor: despesa.fornecedor,
                descricao: despesa.descricao,
                valorTotal: despesa.valorTotal.toString(),
                numeroParcelas: despesa.numeroParcelas.toString(),
                parcelaAtual: despesa.parcelaAtual.toString(),
                tipo: despesa.tipo,
                dataVencimento: dataVenc,
                dataPagamento: dataPag,
                tipoPagamento: despesa.tipoPagamento || '',
                status: despesa.status,
                observacoes: despesa.observacoes || '',
            });
        } else {
            setEditingDespesa(null);
            const today = new Date();
            const month = String(today.getMonth() + 1).padStart(2, '0');
            const year = today.getFullYear();
            const mesReferencia = `${month}/${year}`;
            
            setFormData({
                condominioId: '',
                mesReferencia: mesReferencia,
                fornecedor: '',
                descricao: '',
                valorTotal: '',
                numeroParcelas: '1',
                parcelaAtual: '1',
                tipo: 'variavel',
                dataVencimento: '',
                dataPagamento: '',
                tipoPagamento: '',
                status: 'pendente',
                observacoes: '',
            });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingDespesa(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        try {
            const condominio = condominios.find(c => c.id === formData.condominioId);
            
            // Converter datas do formato dd/mm/yyyy para Date
            const dataVencISO = convertDateToISO(formData.dataVencimento);
            const dataPagISO = formData.dataPagamento ? convertDateToISO(formData.dataPagamento) : undefined;
            const mesRefISO = convertMonthYearToISO(formData.mesReferencia);
            
            if (!dataVencISO || dataVencISO.length !== 10) {
                alert('Data de vencimento inválida. Use o formato dd/mm/yyyy');
                return;
            }
            
            if (editingDespesa) {
                // Editar despesa existente
                const updatedDespesas = despesas.map(d =>
                    d.id === editingDespesa.id
                        ? {
                              ...d,
                              condominioId: formData.condominioId,
                              condominioNome: condominio?.nome || '',
                              mesReferencia: mesRefISO,
                              fornecedor: formData.fornecedor,
                              descricao: formData.descricao,
                              valorTotal: parseFloat(formData.valorTotal),
                              numeroParcelas: parseInt(formData.numeroParcelas),
                              parcelaAtual: parseInt(formData.parcelaAtual),
                              tipo: formData.tipo,
                              dataVencimento: new Date(dataVencISO),
                              dataPagamento: dataPagISO ? new Date(dataPagISO) : undefined,
                              tipoPagamento: formData.tipoPagamento || undefined,
                              status: formData.status,
                              observacoes: formData.observacoes || undefined,
                              updatedAt: new Date(),
                          }
                        : d
                );
                setDespesas(updatedDespesas);
            } else {
                // Criar nova despesa
                const newDespesa: Despesa = {
                    id: Date.now().toString(),
                    condominioId: formData.condominioId,
                    condominioNome: condominio?.nome || '',
                    dataLancamento: new Date(),
                    lancadoPor: user?.uid || '',
                    lancadoPorNome: user?.email || 'Usuário',
                    mesReferencia: mesRefISO,
                    fornecedor: formData.fornecedor,
                    descricao: formData.descricao,
                    valorTotal: parseFloat(formData.valorTotal),
                    numeroParcelas: parseInt(formData.numeroParcelas),
                    parcelaAtual: parseInt(formData.parcelaAtual),
                    tipo: formData.tipo,
                    dataVencimento: new Date(dataVencISO),
                    dataPagamento: dataPagISO ? new Date(dataPagISO) : undefined,
                    tipoPagamento: formData.tipoPagamento || undefined,
                    status: formData.status,
                    observacoes: formData.observacoes || undefined,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                };
                setDespesas([...despesas, newDespesa]);
            }
            handleCloseModal();
        } catch (error) {
            console.error('Erro ao salvar despesa:', error);
            alert('Erro ao salvar despesa. Verifique os dados e tente novamente.');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Tem certeza que deseja excluir esta despesa?')) {
            return;
        }

        try {
            setDespesas(despesas.filter(d => d.id !== id));
        } catch (error) {
            console.error('Erro ao excluir despesa:', error);
            alert('Erro ao excluir despesa. Tente novamente.');
        }
    };

    const handleQuitarDespesa = (despesa: Despesa) => {
        const updatedDespesas = despesas.map(d =>
            d.id === despesa.id
                ? {
                      ...d,
                      status: 'pago' as StatusPagamento,
                      dataPagamento: new Date(),
                      tipoPagamento: 'pix' as TipoPagamento,
                      pagoPor: user?.uid || '',
                      pagoPorNome: user?.email || 'Usuário',
                      updatedAt: new Date(),
                  }
                : d
        );
        setDespesas(updatedDespesas);
    };

    const getStatusColor = (status: StatusPagamento) => {
        switch (status) {
            case 'pago':
                return '#10b981';
            case 'vencido':
                return '#ef4444';
            case 'pendente':
                return '#f59e0b';
            case 'cancelado':
                return '#6b7280';
            default:
                return '#6b7280';
        }
    };

    const getStatusLabel = (status: StatusPagamento) => {
        switch (status) {
            case 'pago':
                return 'Pago';
            case 'vencido':
                return 'Vencido';
            case 'pendente':
                return 'Pendente';
            case 'cancelado':
                return 'Cancelado';
            default:
                return status;
        }
    };

    const getTipoLabel = (tipo: TipoDespesa) => {
        return tipo === 'fixa' ? 'Fixa' : 'Variável';
    };

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(value);
    };

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('pt-BR');
    };

    // Funções de máscara para inputs
    const maskDate = (value: string): string => {
        // Remove tudo que não é número
        const numbers = value.replace(/\D/g, '');
        
        // Aplica máscara dd/mm/yyyy
        if (numbers.length <= 2) {
            return numbers;
        } else if (numbers.length <= 4) {
            return `${numbers.slice(0, 2)}/${numbers.slice(2)}`;
        } else {
            return `${numbers.slice(0, 2)}/${numbers.slice(2, 4)}/${numbers.slice(4, 8)}`;
        }
    };

    const maskMonthYear = (value: string): string => {
        // Remove tudo que não é número
        const numbers = value.replace(/\D/g, '');
        
        // Aplica máscara mm/yyyy
        if (numbers.length <= 2) {
            return numbers;
        } else {
            return `${numbers.slice(0, 2)}/${numbers.slice(2, 6)}`;
        }
    };

    const handleDateChange = (value: string, field: 'dataVencimento' | 'dataPagamento') => {
        const masked = maskDate(value);
        setFormData({ ...formData, [field]: masked });
    };

    const handleMonthYearChange = (value: string, field: 'mesReferencia' | 'competencia' | 'mesReferenciaFilter') => {
        const masked = maskMonthYear(value);
        if (field === 'mesReferenciaFilter') {
            setFilters({ ...filters, mesReferencia: masked });
        } else if (field === 'competencia') {
            setFilters({ ...filters, competencia: masked });
        } else {
            setFormData({ ...formData, mesReferencia: masked });
        }
    };

    const convertDateToISO = (dateString: string): string => {
        if (!dateString) return '';
        // Se está no formato dd/mm/yyyy, converte para yyyy-mm-dd
        if (dateString.includes('/')) {
            const [day, month, year] = dateString.split('/');
            if (day && month && year && year.length === 4) {
                return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
            }
        }
        return dateString;
    };

    const convertMonthYearToISO = (value: string): string => {
        if (!value) return '';
        // Se está no formato mm/yyyy, converte para yyyy-mm
        if (value.includes('/')) {
            const [month, year] = value.split('/');
            if (month && year && year.length === 4) {
                return `${year}-${month.padStart(2, '0')}`;
            }
        }
        return value;
    };

    if (loading) {
        return (
            <div className="despesas-loading">
                <div className="loading-spinner"></div>
                <p>Carregando...</p>
            </div>
        );
    }

    return (
        <div className="despesas-container">
            <Sidebar />
            <Header />
            <main className="despesas-main">
                <div className="despesas-content">
                    <div className="despesas-header">
                        <h1>Gerenciar Despesas</h1>
                        <p>Controle e gerencie todas as despesas dos condomínios</p>
                    </div>

                    <div className="despesas-actions">
                        <button 
                            className="btn-primary"
                            onClick={() => handleOpenModal()}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                            Nova Despesa
                        </button>
                    </div>

                    {/* Filtros e Visualizações */}
                    <div className="despesas-filters">
                        <div className="view-tabs">
                            <button
                                className={`view-tab ${viewMode === 'todas' ? 'active' : ''}`}
                                onClick={() => setViewMode('todas')}
                            >
                                Todas ({despesas.length})
                            </button>
                            <button
                                className={`view-tab ${viewMode === 'pendente' ? 'active' : ''}`}
                                onClick={() => setViewMode('pendente')}
                            >
                                Pendentes ({despesas.filter(d => d.status === 'pendente').length})
                            </button>
                            <button
                                className={`view-tab ${viewMode === 'vencido' ? 'active' : ''}`}
                                onClick={() => setViewMode('vencido')}
                            >
                                Vencidas ({despesas.filter(d => d.status === 'vencido').length})
                            </button>
                            <button
                                className={`view-tab ${viewMode === 'pago' ? 'active' : ''}`}
                                onClick={() => setViewMode('pago')}
                            >
                                Pagas ({despesas.filter(d => d.status === 'pago').length})
                            </button>
                        </div>

                        <div className="filters-grid">
                            <div className="filter-group">
                                <label>Condomínio</label>
                                <select
                                    value={filters.condominioId}
                                    onChange={(e) => setFilters({ ...filters, condominioId: e.target.value })}
                                >
                                    <option value="">Todos</option>
                                    {condominios.map(c => (
                                        <option key={c.id} value={c.id}>{c.nome}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="filter-group">
                                <label>Status</label>
                                <select
                                    value={filters.status}
                                    onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                                >
                                    <option value="">Todos</option>
                                    <option value="pendente">Pendente</option>
                                    <option value="vencido">Vencido</option>
                                    <option value="pago">Pago</option>
                                    <option value="cancelado">Cancelado</option>
                                </select>
                            </div>

                            <div className="filter-group">
                                <label>Tipo</label>
                                <select
                                    value={filters.tipo}
                                    onChange={(e) => setFilters({ ...filters, tipo: e.target.value })}
                                >
                                    <option value="">Todos</option>
                                    <option value="fixa">Fixa</option>
                                    <option value="variavel">Variável</option>
                                </select>
                            </div>

                            <div className="filter-group">
                                <label>Fornecedor</label>
                                <input
                                    type="text"
                                    placeholder="Buscar fornecedor..."
                                    value={filters.fornecedor}
                                    onChange={(e) => setFilters({ ...filters, fornecedor: e.target.value })}
                                />
                            </div>

                            <div className="filter-group">
                                <label>Mês/Ano</label>
                                <input
                                    type="text"
                                    placeholder="mm/yyyy"
                                    maxLength={7}
                                    value={filters.mesReferencia}
                                    onChange={(e) => handleMonthYearChange(e.target.value, 'mesReferenciaFilter')}
                                />
                            </div>

                            <div className="filter-group">
                                <label>Competência</label>
                                <input
                                    type="text"
                                    placeholder="mm/yyyy"
                                    maxLength={7}
                                    value={filters.competencia}
                                    onChange={(e) => handleMonthYearChange(e.target.value, 'competencia')}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Lista de Despesas */}
                    <div className="despesas-list">
                        {filteredDespesas.length === 0 ? (
                            <div className="empty-state">
                                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="12" y1="1" x2="12" y2="23"></line>
                                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                                </svg>
                                <h3>Nenhuma despesa encontrada</h3>
                                <p>Ajuste os filtros ou cadastre uma nova despesa</p>
                            </div>
                        ) : (
                            <div className="despesas-table-container">
                                <table className="despesas-table">
                                    <thead>
                                        <tr>
                                            <th>Condomínio</th>
                                            <th>Fornecedor</th>
                                            <th>Descrição</th>
                                            <th>Valor</th>
                                            <th>Tipo</th>
                                            <th>Parcela</th>
                                            <th>Vencimento</th>
                                            <th>Status</th>
                                            <th>Ações</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredDespesas.map((despesa) => (
                                            <tr key={despesa.id}>
                                                <td>{despesa.condominioNome}</td>
                                                <td>{despesa.fornecedor}</td>
                                                <td>{despesa.descricao}</td>
                                                <td className="valor-cell">{formatCurrency(despesa.valorTotal)}</td>
                                                <td>
                                                    <span className={`tipo-badge ${despesa.tipo}`}>
                                                        {getTipoLabel(despesa.tipo)}
                                                    </span>
                                                </td>
                                                <td>
                                                    {despesa.parcelaAtual}/{despesa.numeroParcelas}
                                                </td>
                                                <td>{formatDate(despesa.dataVencimento)}</td>
                                                <td>
                                                    <span 
                                                        className="status-badge"
                                                        style={{ backgroundColor: getStatusColor(despesa.status) }}
                                                    >
                                                        {getStatusLabel(despesa.status)}
                                                    </span>
                                                </td>
                                                <td>
                                                    <div className="table-actions">
                                                        {despesa.status === 'pendente' && (
                                                            <button
                                                                className="btn-icon btn-success"
                                                                onClick={() => handleQuitarDespesa(despesa)}
                                                                title="Quitar"
                                                            >
                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                                    <polyline points="20 6 9 17 4 12"></polyline>
                                                                </svg>
                                                            </button>
                                                        )}
                                                        <button
                                                            className="btn-icon"
                                                            onClick={() => handleOpenModal(despesa)}
                                                            title="Editar"
                                                        >
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                                            </svg>
                                                        </button>
                                                        <button
                                                            className="btn-icon btn-danger"
                                                            onClick={() => handleDelete(despesa.id)}
                                                            title="Excluir"
                                                        >
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                                <polyline points="3 6 5 6 21 6"></polyline>
                                                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Modal de Cadastro/Edição */}
            {showModal && (
                <div className="modal-overlay" onClick={handleCloseModal}>
                    <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{editingDespesa ? 'Editar Despesa' : 'Nova Despesa'}</h2>
                            <button className="btn-icon" onClick={handleCloseModal}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="modal-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="condominioId">Condomínio *</label>
                                    <select
                                        id="condominioId"
                                        value={formData.condominioId}
                                        onChange={(e) => setFormData({ ...formData, condominioId: e.target.value })}
                                        required
                                    >
                                        <option value="">Selecione...</option>
                                        {condominios.map(c => (
                                            <option key={c.id} value={c.id}>{c.nome}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="mesReferencia">Mês de Referência *</label>
                                    <input
                                        type="text"
                                        id="mesReferencia"
                                        placeholder="mm/yyyy"
                                        maxLength={7}
                                        value={formData.mesReferencia}
                                        onChange={(e) => handleMonthYearChange(e.target.value, 'mesReferencia')}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="fornecedor">Fornecedor *</label>
                                    <input
                                        type="text"
                                        id="fornecedor"
                                        value={formData.fornecedor}
                                        onChange={(e) => setFormData({ ...formData, fornecedor: e.target.value })}
                                        required
                                        placeholder="Nome do fornecedor"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="descricao">Descrição *</label>
                                    <input
                                        type="text"
                                        id="descricao"
                                        value={formData.descricao}
                                        onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                                        required
                                        placeholder="Descrição do pagamento"
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="valorTotal">Valor Total *</label>
                                    <input
                                        type="number"
                                        id="valorTotal"
                                        step="0.01"
                                        min="0"
                                        value={formData.valorTotal}
                                        onChange={(e) => setFormData({ ...formData, valorTotal: e.target.value })}
                                        required
                                        placeholder="0.00"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="tipo">Tipo *</label>
                                    <select
                                        id="tipo"
                                        value={formData.tipo}
                                        onChange={(e) => setFormData({ ...formData, tipo: e.target.value as TipoDespesa })}
                                        required
                                    >
                                        <option value="variavel">Variável</option>
                                        <option value="fixa">Fixa</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="numeroParcelas">Número de Parcelas *</label>
                                    <input
                                        type="number"
                                        id="numeroParcelas"
                                        min="1"
                                        value={formData.numeroParcelas}
                                        onChange={(e) => {
                                            const numParcelas = e.target.value;
                                            const numParcelasInt = parseInt(numParcelas) || 1;
                                            const parcelaAtualInt = parseInt(formData.parcelaAtual) || 1;
                                            setFormData({ 
                                                ...formData, 
                                                numeroParcelas: numParcelas,
                                                parcelaAtual: parcelaAtualInt > numParcelasInt ? numParcelas : formData.parcelaAtual
                                            });
                                        }}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="parcelaAtual">Parcela Atual *</label>
                                    <input
                                        type="number"
                                        id="parcelaAtual"
                                        min="1"
                                        max={formData.numeroParcelas}
                                        value={formData.parcelaAtual}
                                        onChange={(e) => setFormData({ ...formData, parcelaAtual: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="dataVencimento">Data de Vencimento *</label>
                                    <input
                                        type="text"
                                        id="dataVencimento"
                                        placeholder="dd/mm/yyyy"
                                        maxLength={10}
                                        value={formData.dataVencimento}
                                        onChange={(e) => handleDateChange(e.target.value, 'dataVencimento')}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="status">Status *</label>
                                    <select
                                        id="status"
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value as StatusPagamento })}
                                        required
                                    >
                                        <option value="pendente">Pendente</option>
                                        <option value="vencido">Vencido</option>
                                        <option value="pago">Pago</option>
                                        <option value="cancelado">Cancelado</option>
                                    </select>
                                </div>
                            </div>

                            {formData.status === 'pago' && (
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="dataPagamento">Data de Pagamento</label>
                                        <input
                                            type="text"
                                            id="dataPagamento"
                                            placeholder="dd/mm/yyyy"
                                            maxLength={10}
                                            value={formData.dataPagamento}
                                            onChange={(e) => handleDateChange(e.target.value, 'dataPagamento')}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="tipoPagamento">Tipo de Pagamento</label>
                                        <select
                                            id="tipoPagamento"
                                            value={formData.tipoPagamento}
                                            onChange={(e) => setFormData({ ...formData, tipoPagamento: e.target.value as TipoPagamento })}
                                        >
                                            <option value="">Selecione...</option>
                                            <option value="boleto">Boleto</option>
                                            <option value="pix">PIX</option>
                                            <option value="transferencia">Transferência</option>
                                            <option value="dinheiro">Dinheiro</option>
                                            <option value="outro">Outro</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            <div className="form-group">
                                <label htmlFor="observacoes">Observações</label>
                                <textarea
                                    id="observacoes"
                                    value={formData.observacoes}
                                    onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                                    rows={3}
                                    placeholder="Observações adicionais..."
                                />
                            </div>

                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                                    Cancelar
                                </button>
                                <button type="submit" className="btn-primary">
                                    {editingDespesa ? 'Salvar Alterações' : 'Cadastrar'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Despesas;

