import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import RegistrarseColectivo from '../registrarse/RegistrarseColectivo';
import './EditarPerfilColevtico.css';

const API_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');

export default function EditarPerfilColectivo() {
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
                const respuesta = await fetch(`${API_URL}/colectivos/${encodeURIComponent(id)}`, {
                    signal: controller.signal
                });
                if (!respuesta.ok) {
                    throw new Error(respuesta.status === 404
                        ? 'No encontramos ese colectivo.' : 'No pudimos cargar el perfil del colectivo.');
                }
                const datos = await respuesta.json();
                if (!controller.signal.aborted) setPerfil(datos);
            } catch (error) {
                if (!controller.signal.aborted) setError(error.message || 'No pudimos cargar el perfil.');
            } finally {
                if (!controller.signal.aborted) setCargando(false);
            }
        }

        cargarPerfil();
        return () => controller.abort();
    }, [id, intento]);

    async function guardarPerfil(datos) {
        const respuesta = await fetch(`${API_URL}/colectivos/${encodeURIComponent(id)}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });
        if (!respuesta.ok) throw new Error('No se pudieron guardar los cambios.');
    }

    if (cargando || error) {
        return (
            <main className="registro-colectivo" aria-busy={cargando}>
                <div className="registro-colectivo__contenido">
                    <h1>Editá el perfil de tu colectivo</h1>
                    <div className="registro-colectivo__formulario editar-colectivo__estado">
                        {cargando ? <p role="status">Cargando el perfil del colectivo…</p> : (
                            <>
                                <p className="registro-colectivo__error" role="alert">{error}</p>
                                <button type="button" onClick={() => setIntento(actual => actual + 1)}>
                                    Reintentar
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </main>
        );
    }

    return <RegistrarseColectivo key={id} modo="edicion" datosIniciales={perfil} onGuardar={guardarPerfil} />;
}
