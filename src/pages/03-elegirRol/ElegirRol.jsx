import Button from '../../components/ui/Button';
import './ElegirRole.css';
import { UserRound, LayoutGrid } from 'lucide-react';

export default function ElegirRol() {
    return (
        <main className="elegir-rol">
            <h1>¿Cómo querés participar?</h1>
            <p>Elegí el espacio desde el que querés empezar.</p>

            <div className="elegir-rol__opciones">
                <article className="panel elegir-rol__tarjeta">
                    <UserRound size={28} aria-hidden="true" />

                    <h2>Colaborador</h2>
                    <p>
                        Quiero aportar mis habilidades y participar
                        en proyectos.
                    </p>
                    <Button
                      variant="secondary"
                        className="elegir-rol__enlace"
                        to="/registrarse/colaborador"
                    >
                        Elegir este espacio
                    </Button>
                </article>

                <article className="panel elegir-rol__tarjeta">
                    <LayoutGrid size={28} aria-hidden="true" />

                    <h2>Organización / Colectivo</h2>
                    <p>
                        Quiero publicar proyectos y encontrar
                        colaboradores.
                    </p>

                    <Button
                      variant="secondary"
                        className="elegir-rol__enlace"
                        to="/registrarse/colectivo"
                    >
                        Elegir este espacio
                    </Button>
                </article>
            </div>
        </main>
    );
}
