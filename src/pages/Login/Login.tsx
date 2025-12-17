import { useState, type FormEvent, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthContext } from '../../contexts/AuthContext';
import { paths } from '../../routes/path';
import logo from '../../assets/ADMPAULISTA.jpg';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, user, loading: authLoading } = useAuthContext();
    const navigate = useNavigate();

    useEffect(() => {
        if (!authLoading && user) {
            navigate(paths.dashboard);
        }
    }, [user, authLoading, navigate]);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(email, password);
            navigate(paths.dashboard);
        } catch (err: any) {
            let errorMessage = 'Erro ao fazer login. Tente novamente.';
            
            if (err.code === 'auth/invalid-email') {
                errorMessage = 'Email inválido.';
            } else if (err.code === 'auth/user-not-found') {
                errorMessage = 'Usuário não encontrado.';
            } else if (err.code === 'auth/wrong-password') {
                errorMessage = 'Senha incorreta.';
            } else if (err.code === 'auth/invalid-credential') {
                errorMessage = 'Credenciais inválidas.';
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
                        <h2 className="auth-form-title">ENTRAR</h2>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        {error && (
                            <div className="auth-error">
                                <span className="error-icon">⚠️</span>
                                {error}
                            </div>
                        )}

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
                                placeholder="••••••••"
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
                            {loading ? 'Entrando...' : 'Entrar'}
                        </button>

                        <div className="auth-footer">
                            <p>
                                Não tem uma conta?{' '}
                                <Link to={paths.register} className="auth-link">
                                    Criar conta
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;

