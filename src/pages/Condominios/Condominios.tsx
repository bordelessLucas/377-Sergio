import { useState, useEffect } from 'react';
import { useAuthContext } from '../../contexts/AuthContext';
import Sidebar from '../../components/Sidebar/Sidebar';
import Header from '../../components/Header/Header';
import type { Condominio } from '../../types/condominio';
import './Condominios.css';

const Condominios = () => {
    const { user } = useAuthContext();
    const [condominios, setCondominios] = useState<Condominio[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingCondominio, setEditingCondominio] = useState<Condominio | null>(null);
    const [selectedCondominio, setSelectedCondominio] = useState<Condominio | null>(null);
    
    // Form states
    const [formData, setFormData] = useState({
        nome: '',
        endereco: '',
        cidade: '',
        estado: '',
        cep: '',
    });

    useEffect(() => {
        loadCondominios();
    }, []);

    const loadCondominios = async () => {
        setLoading(true);
        try {
            // Dados mockados - em produção, substituir por chamadas ao Firebase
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
            setCondominios(mockCondominios);
        } catch (error) {
            console.error('Erro ao carregar condomínios:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (condominio?: Condominio) => {
        if (condominio) {
            setEditingCondominio(condominio);
            setFormData({
                nome: condominio.nome || '',
                endereco: condominio.endereco || '',
                cidade: condominio.cidade || '',
                estado: condominio.estado || '',
                cep: condominio.cep || '',
            });
        } else {
            setEditingCondominio(null);
            setFormData({
                nome: '',
                endereco: '',
                cidade: '',
                estado: '',
                cep: '',
            });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingCondominio(null);
        setFormData({
            nome: '',
            endereco: '',
            cidade: '',
            estado: '',
            cep: '',
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        try {
            if (editingCondominio) {
                // Editar condomínio existente
                const updatedCondominios = condominios.map(c =>
                    c.id === editingCondominio.id
                        ? {
                              ...c,
                              ...formData,
                              updatedAt: new Date(),
                          }
                        : c
                );
                setCondominios(updatedCondominios);
                // Em produção: await updateCondominio(editingCondominio.id, formData);
            } else {
                // Criar novo condomínio
                const newCondominio: Condominio = {
                    id: Date.now().toString(),
                    ...formData,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    createdBy: user?.uid || '',
                };
                setCondominios([...condominios, newCondominio]);
                // Em produção: await createCondominio(newCondominio);
            }
            handleCloseModal();
        } catch (error) {
            console.error('Erro ao salvar condomínio:', error);
            alert('Erro ao salvar condomínio. Tente novamente.');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Tem certeza que deseja excluir este condomínio?')) {
            return;
        }

        try {
            setCondominios(condominios.filter(c => c.id !== id));
            if (selectedCondominio?.id === id) {
                setSelectedCondominio(null);
            }
            // Em produção: await deleteCondominio(id);
        } catch (error) {
            console.error('Erro ao excluir condomínio:', error);
            alert('Erro ao excluir condomínio. Tente novamente.');
        }
    };

    const handleSelectCondominio = (condominio: Condominio) => {
        setSelectedCondominio(condominio);
    };

    if (loading) {
        return (
            <div className="condominios-loading">
                <div className="loading-spinner"></div>
                <p>Carregando...</p>
            </div>
        );
    }

    return (
        <div className="condominios-container">
            <Sidebar />
            <Header />
            <main className="condominios-main">
                <div className="condominios-content">
                    <div className="condominios-header">
                        <h1>Gerenciar Condomínios</h1>
                        <p>Cadastre e gerencie os condomínios administrados pela ADM Paulista</p>
                    </div>

                    <div className="condominios-actions">
                        <button 
                            className="btn-primary"
                            onClick={() => handleOpenModal()}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                            Novo Condomínio
                        </button>
                    </div>

                    <div className="condominios-grid">
                        {condominios.map((condominio) => (
                            <div 
                                key={condominio.id} 
                                className={`condominio-card ${selectedCondominio?.id === condominio.id ? 'selected' : ''}`}
                                onClick={() => handleSelectCondominio(condominio)}
                            >
                                <div className="condominio-card-header">
                                    <h3>{condominio.nome}</h3>
                                    <div className="condominio-actions">
                                        <button
                                            className="btn-icon"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleOpenModal(condominio);
                                            }}
                                            title="Editar"
                                        >
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                            </svg>
                                        </button>
                                        <button
                                            className="btn-icon btn-danger"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleDelete(condominio.id);
                                            }}
                                            title="Excluir"
                                        >
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <polyline points="3 6 5 6 21 6"></polyline>
                                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                                
                                <div className="condominio-card-body">
                                    {condominio.endereco && (
                                        <div className="condominio-info">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                                <circle cx="12" cy="10" r="3"></circle>
                                            </svg>
                                            <span>{condominio.endereco}</span>
                                        </div>
                                    )}
                                    {(condominio.cidade || condominio.estado) && (
                                        <div className="condominio-info">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                                <circle cx="12" cy="10" r="3"></circle>
                                            </svg>
                                            <span>
                                                {condominio.cidade}
                                                {condominio.cidade && condominio.estado && ', '}
                                                {condominio.estado}
                                            </span>
                                        </div>
                                    )}
                                    {condominio.cep && (
                                        <div className="condominio-info">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                            </svg>
                                            <span>CEP: {condominio.cep}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="condominio-card-footer">
                                    <span className="condominio-date">
                                        Criado em {new Date(condominio.createdAt).toLocaleDateString('pt-BR')}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {condominios.length === 0 && (
                        <div className="empty-state">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                <polyline points="9 22 9 12 15 12 15 22"></polyline>
                            </svg>
                            <h3>Nenhum condomínio cadastrado</h3>
                            <p>Comece cadastrando seu primeiro condomínio</p>
                            <button className="btn-primary" onClick={() => handleOpenModal()}>
                                Cadastrar Condomínio
                            </button>
                        </div>
                    )}
                </div>
            </main>

            {/* Modal de Cadastro/Edição */}
            {showModal && (
                <div className="modal-overlay" onClick={handleCloseModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{editingCondominio ? 'Editar Condomínio' : 'Novo Condomínio'}</h2>
                            <button className="btn-icon" onClick={handleCloseModal}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="modal-form">
                            <div className="form-group">
                                <label htmlFor="nome">Nome do Condomínio *</label>
                                <input
                                    type="text"
                                    id="nome"
                                    value={formData.nome}
                                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                                    required
                                    placeholder="Ex: Residencial Green Park"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="endereco">Endereço</label>
                                <input
                                    type="text"
                                    id="endereco"
                                    value={formData.endereco}
                                    onChange={(e) => setFormData({ ...formData, endereco: e.target.value })}
                                    placeholder="Ex: Rua das Flores, 123"
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="cidade">Cidade</label>
                                    <input
                                        type="text"
                                        id="cidade"
                                        value={formData.cidade}
                                        onChange={(e) => setFormData({ ...formData, cidade: e.target.value })}
                                        placeholder="Ex: São Paulo"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="estado">Estado</label>
                                    <input
                                        type="text"
                                        id="estado"
                                        value={formData.estado}
                                        onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                                        placeholder="Ex: SP"
                                        maxLength={2}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="cep">CEP</label>
                                <input
                                    type="text"
                                    id="cep"
                                    value={formData.cep}
                                    onChange={(e) => setFormData({ ...formData, cep: e.target.value })}
                                    placeholder="Ex: 01234-567"
                                />
                            </div>

                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                                    Cancelar
                                </button>
                                <button type="submit" className="btn-primary">
                                    {editingCondominio ? 'Salvar Alterações' : 'Cadastrar'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Condominios;

