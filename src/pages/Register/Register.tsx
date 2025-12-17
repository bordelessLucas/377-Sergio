import { useState, type FormEvent, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthContext } from '../../contexts/AuthContext';
import { paths } from '../../routes/path';
import logo from '../../assets/ADMPAULISTA.jpg';
import './Register.css';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register, user, loading: authLoading } = useAuthContext();
    const navigate = useNavigate();

    useEffect(() => {
        if (!authLoading && user) {
            navigate(paths.dashboard);
        }
    }, [user, authLoading, navigate]);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('As senhas não coincidem.');
            return;
        }

        if (password.length < 6) {
            setError('A senha deve ter pelo menos 6 caracteres.');
            return;
        }

        setLoading(true);

        try {
            await register(email, password, name);
            navigate(paths.dashboard);
        } catch (err: any) {
            let errorMessage = 'Erro ao criar conta. Tente novamente.';
            
            if (err.code === 'auth/email-already-in-use') {
                errorMessage = 'Este email já está em uso.';
            } else if (err.code === 'auth/invalid-email') {
                errorMessage = 'Email inválido.';
            } else if (err.code === 'auth/weak-password') {
                errorMessage = 'Senha muito fraca. Use uma senha mais forte.';
            } else if (err.message) {
                errorMessage = err.message;
            }
            
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    if (authLoading) {
        return (
            <div className="auth-container">
                <div className="auth-background"></div>
                <div className="auth-content">
                    <div className="auth-card">
                        <div style={{ textAlign: 'center', padding: '2rem' }}>
                            <p>Carregando...</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="auth-container">
            <div className="auth-background"></div>
            <div className="auth-content">
                <div className="auth-card">
                    <div className="auth-header">
                        <img src={logo} alt="ADM Paulista Logo" className="auth-logo" />
                        <p className="auth-subtitle">Sistema de Contas a Pagar</p>
                        <h2 className="auth-form-title">CRIAR CONTA</h2>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        {error && (
                            <div className="auth-error">
                                <span className="error-icon">⚠️</span>
                                {error}
                            </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="name">Nome Completo</label>
                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Seu nome completo"
                                required
                                disabled={loading}
                                className="form-input"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="seu@email.com"
                                required
                                disabled={loading}
                                className="form-input"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Senha</label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Mínimo 6 caracteres"
                                required
                                disabled={loading}
                                className="form-input"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="confirmPassword">Confirmar Senha</label>
                            <input
                                id="confirmPassword"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Digite a senha novamente"
                                required
                                disabled={loading}
                                className="form-input"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="auth-button"
                        >
                            {loading ? 'Criando conta...' : 'Criar Conta'}
                        </button>

                        <div className="auth-footer">
                            <p>
                                Já tem uma conta?{' '}
                                <Link to={paths.login} className="auth-link">
                                    Fazer login
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;

