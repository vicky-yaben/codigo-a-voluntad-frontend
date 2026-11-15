import './ElegirRole.css';
import { UserRound, LayoutGrid } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function ElegirRol() {
     const navigate = useNavigate();
    return (
        <main className="elegir-rol">
            <h1>¿Cómo querés participar?</h1>
            <p>Elegí el espacio desde el que querés empezar.</p>

            <div className="elegir-rol__opciones">
                <article className="elegir-rol__tarjeta">
                    <UserRound size={28} aria-hidden="true" />

                    <h2>Colaborador</h2>
                    <p>
                        Quiero aportar mis habilidades y participar
                        en proyectos.
                    </p>
                    <button
                        type="button"
                        onClick={() => navigate('/registrarse/colaborador')}
                    >
                        Elegir este espacio
                    </button>
                </article>

                <article className="elegir-rol__tarjeta">
                    <LayoutGrid size={28} aria-hidden="true" />

                    <h2>Organización / Colectivo</h2>
                    <p>
                        Quiero publicar proyectos y encontrar
                        colaboradores.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate('/registrarse/colectivo')}
                    >
                        Elegir este espacio
                    </button>
                </article>
            </div>
        </main>
    );
}