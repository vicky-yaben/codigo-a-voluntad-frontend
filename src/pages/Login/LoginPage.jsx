import AppSnackbar from '../../components/ui/AppSnackbar';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import PasswordInput from '../../components/ui/PasswordInput';
import { useState } from 'react';
import { CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import './Login.css';
import { Link, useNavigate } from 'react-router';
import { getHomePath, getSessionRole, useSession } from '../../context/SessionContext';

const Login = () => {
    const [error, setError] = useState('');
    const { iniciarSesion } = useSession();
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        const datos = new FormData(e.currentTarget);
        setError('');
        try {
            const cuenta = await iniciarSesion({ usuario: datos.get('usuario'), password: datos.get('password') });
            navigate(getHomePath(getSessionRole(cuenta)), {
                replace: true,
                flushSync: true,
                state: { feedback: { severity: 'success', message: 'Iniciaste sesión correctamente.' } },
            });
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="login-page-container">

            <main className="main-content">

                <header className="form-header">
                    <h1>Qué bueno verte de nuevo</h1>
                    <p>Ingresá para continuar con tus proyectos.</p>
                </header>

                <div className="content-grid">

                    <section className="panel login-card" aria-labelledby="login-title">
                        <h2 id="login-title" className="sr-only">Formulario de Inicio de Sesión</h2>

                        <form onSubmit={handleSubmit}>
                            <div className="form-grid">

                                <div className="form-field">
                                    <label htmlFor="username">
                                        Usuario <span className="required" aria-hidden="true">*</span>
                                    </label>
                                    <Input
                                        type="text"
                                        id="username"
                                        name="usuario"
                                        autoComplete="username"
                                        placeholder="Tu usuario"
                                        required
                                        autoFocus
                                    />
                                </div>

                                <div className="form-field">
                                    <label htmlFor="password">
                                        Contraseña <span className="required" aria-hidden="true">*</span>
                                    </label>
                                    <PasswordInput
                                        id="password"
                                        name="password"
                                        autoComplete="current-password"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>

                            </div>

                            <Button type="submit" className="full-width login-submit">Ingresar</Button>
                            {error && <AppSnackbar severity="error" onClose={() => setError('')}>{error}</AppSnackbar>}
                        </form>

                        <div className="card-footer">
                            <p>
                                ¿Todavía no tenés cuenta? <Link to="/elegir-rol" className="link-primary">Crear cuenta</Link>
                            </p>
                        </div>
                    </section>

                    <aside className="panel info-card" aria-labelledby="info-title">

                        <h2 id="info-title">Tu próximo paso</h2>

                        <ul className="info-list">
                            <li>
                                <span className="info-list__icon" aria-hidden="true">
                                    <CheckCircle2 size={18} strokeWidth={2} />
                                </span>
                                <span>Retomá tus proyectos activos y revisá el estado de tus postulaciones.</span>
                            </li>
                            <li>
                                <span className="info-list__icon" aria-hidden="true">
                                    <Sparkles size={18} strokeWidth={2} />
                                </span>
                                <span>Descubrí nuevas iniciativas sociales que buscan sumar tu perfil.</span>
                            </li>
                            <li>
                                <span className="info-list__icon" aria-hidden="true">
                                    <ShieldCheck size={18} strokeWidth={2} />
                                </span>
                                <span>Ingresá con el usuario que registraste al crear tu cuenta.</span>
                            </li>
                        </ul>

                        <div className="info-footer">
                            <p className="legend" aria-hidden="true">Los campos con * son obligatorios.</p>
                        </div>
                    </aside>

                </div>
            </main>
        </div>
    );
};

export default Login;
