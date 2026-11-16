import './ElegirRole.css';
import { UserRound, LayoutGrid } from 'lucide-react';
import { Link } from 'react-router';

export default function ElegirRol() {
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
                    <Link
                        className="elegir-rol__enlace"
                        to="/registrarse/colaborador"
                    >
                        Elegir este espacio
                    </Link>
                </article>

                <article className="elegir-rol__tarjeta">
                    <LayoutGrid size={28} aria-hidden="true" />

                    <h2>Organización / Colectivo</h2>
                    <p>
                        Quiero publicar proyectos y encontrar
                        colaboradores.
                    </p>

                    <Link
                        className="elegir-rol__enlace"
                        to="/registrarse/colectivo"
                    >
                        Elegir este espacio
                    </Link>
                </article>
            </div>
        </main>
    );
}