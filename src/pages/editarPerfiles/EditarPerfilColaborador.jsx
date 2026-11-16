import Button from '../../components/ui/Button';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import RegistrarseColaborador from '../registrarse/RegistrarseColaborador';

const API_URL = (
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'
).replace(/\/$/, '');

export default function EditarPerfilColaborador() {
    const { id } = useParams();

    const [perfil, setPerfil] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [intento, setIntento] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function cargarPerfil() {
            setCargando(true);
            setError('');
            setPerfil(null);

            try {
                const respuesta = await fetch(
                    `${API_URL}/colaboradores/${encodeURIComponent(id)}`,
                    { signal: controller.signal }
                );

                if (!respuesta.ok) {
                    throw new Error(
                        respuesta.status === 404
                            ? 'No encontramos ese perfil.'
                            : 'No pudimos cargar el perfil.'
                    );
                }

                const datos = await respuesta.json();

                if (!controller.signal.aborted) {
                    setPerfil(datos);
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(
                        error.message || 'No pudimos cargar el perfil.'
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setCargando(false);
                }
            }
        }

        cargarPerfil();

        return () => controller.abort();
    }, [id, intento]);

    async function guardarPerfil(datos) {
        const respuesta = await fetch(
            `${API_URL}/colaboradores/${encodeURIComponent(id)}`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datos)
            }
        );

        if (!respuesta.ok) {
            throw new Error(
                'No se pudieron guardar los cambios. Tus datos siguen en el formulario.'
            );
        }
    }

    if (cargando) {
        return (
            <main className="form-page registro-colaborador" aria-busy="true">
                <div className="form-page__content">
                    <h1>Editá tu perfil de colaborador</h1>
                    <p role="status">Cargando tu perfil…</p>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="form-page registro-colaborador">
                <div className="form-page__content editar-colaborador__estado">
                <h1>No pudimos abrir el perfil</h1>

                <p role="alert">{error}</p>

                <Button
                    type="button"
                    onClick={() => setIntento(actual => actual + 1)}
                >
                    Reintentar
                </Button>
                </div>
            </main>
        );
    }

    return (
        <RegistrarseColaborador
            key={id}
            modo="edicion"
            datosIniciales={perfil}
            onGuardar={guardarPerfil}
        />
    );
}
