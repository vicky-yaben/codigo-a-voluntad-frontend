import './RegistrarseColaborador.css';
import { useEffect, useRef, useState } from 'react';

export default function RegistrarseColaborador() {
    const [identidad, setIdentidad] = useState({
        usuario: '',
        nombre: '',
        apellido: '',
        usuarioGit: '',
        pronombres: [],
        descripcion: ''
    });

    const [identidadCompleta, setIdentidadCompleta] = useState(false);
    const [error, setError] = useState('');

    const usuarioRef = useRef(null);

    useEffect(() => {
        if (!identidadCompleta) {
            usuarioRef.current?.focus();
        }
    }, [identidadCompleta]);



    function actualizarCampo(event) {
        const { name, value } = event.target;

        setIdentidad(actual => ({
            ...actual,
            [name]: value
        }));

        if (name === 'usuario') {
            setError('');
        }
    }

    function continuar(event) {
        event.preventDefault();

        if (!identidad.usuario.trim()) {
            setError('Ingresá un usuario o nombre de fantasía.');
            return;
        }

        setIdentidadCompleta(true);
    }


    function actualizarPronombres(event) {
        const { value, checked } = event.target;

        setIdentidad(actual => ({
            ...actual,
            pronombres: checked
                ? [...actual.pronombres, value]
                : actual.pronombres.filter(pronombre => pronombre !== value)
        }));
    }

    return (
        <main className="registro-colaborador">
            <div className="registro-colaborador__contenido">
                <h1>
                    {identidadCompleta
                        ? 'Tus habilidades'
                        : 'Empecemos por vos'}
                </h1>

                <p className="registro-colaborador__paso">
                    {identidadCompleta
                        ? 'Paso 2 de 3 · Habilidades'
                        : 'Paso 1 de 3 · Identidad'}
                </p>

                {identidadCompleta ? (
                    <section
                        className="registro-colaborador__formulario"
                        aria-label="Habilidades"
                    >
                        <p>Acá vamos a incorporar la selección de habilidades.</p>

                        <button
                            type="button"
                            onClick={() => setIdentidadCompleta(false)}
                        >
                            Volver a identidad
                        </button>
                    </section>
                ) : (
                    <form
                        className="registro-colaborador__formulario"
                        onSubmit={continuar}
                  
                    >
                        <p className="registro-colaborador__aviso">
                            Los campos con * son obligatorios.
                        </p>

                        <div className="registro-colaborador__campos">
                            <div className="registro-colaborador__campo registro-colaborador__campo--completo">
                                <label htmlFor="usuario">
                                    Usuario / nombre de fantasía *
                                </label>

                                <input
                                    ref={usuarioRef}
                                    id="usuario"
                                    name="usuario"
                                    type="text"
                                    autoComplete="username"
                                    value={identidad.usuario}
                                    onChange={actualizarCampo}
                                    aria-describedby={
                                        error
                                            ? 'usuario-ayuda usuario-error'
                                            : 'usuario-ayuda'
                                    }
                                    aria-invalid={Boolean(error)}
                                    required
                                />

                                <p id="usuario-ayuda">
                                    Podés usar un alias. No necesitás indicar
                                    tu nombre real para participar.
                                </p>

                                {error && (
                                    <p
                                        id="usuario-error"
                                        className="registro-colaborador__error"
                                        role="alert"
                                    >
                                        {error}
                                    </p>
                                )}
                            </div>

                            <div className="registro-colaborador__campo">
                                <label htmlFor="nombre">
                                    Nombre (opcional)
                                </label>
                                <input
                                    id="nombre"
                                    name="nombre"
                                    type="text"
                                    autoComplete="given-name"
                                    value={identidad.nombre}
                                    onChange={actualizarCampo}
                                />
                            </div>

                            <div className="registro-colaborador__campo">
                                <label htmlFor="apellido">
                                    Apellido (opcional)
                                </label>
                                <input
                                    id="apellido"
                                    name="apellido"
                                    type="text"
                                    autoComplete="family-name"
                                    value={identidad.apellido}
                                    onChange={actualizarCampo}
                                />
                            </div>

                            <div className="registro-colaborador__campo">
                                <label htmlFor="usuarioGit">
                                    Usuario de GitHub o GitLab (opcional)
                                </label>
                                <input
                                    id="usuarioGit"
                                    name="usuarioGit"
                                    type="text"
                                    value={identidad.usuarioGit}
                                    onChange={actualizarCampo}
                                />
                            </div>

                            <div className="registro-colaborador__campo">
                                <span id="pronombres-etiqueta">
                                    Pronombres (opcional)
                                </span>

                                <details className="pronombres-desplegable">
                                    <summary
                                        id="pronombres-control"
                                        aria-labelledby="pronombres-etiqueta pronombres-seleccion"
                                    >
                                        <span id="pronombres-seleccion">
                                            {identidad.pronombres.length > 0
                                                ? identidad.pronombres.join(', ')
                                                : 'Seleccionar pronombres'}
                                        </span>
                                    </summary>

                                    <fieldset className="pronombres-desplegable__opciones">
                                        <legend>Elegí uno o más pronombres</legend>

                                        {[
                                            { value: 'ella/ellas', label: 'Ella / ellas' },
                                            { value: 'el/ellos', label: 'Él / ellos' },
                                            { value: 'elle/elles', label: 'Elle / elles' }
                                        ].map(opcion => (
                                            <label
                                                className="pronombres-desplegable__opcion"
                                                key={opcion.value}
                                            >
                                                <input
                                                    type="checkbox"
                                                    name="pronombres"
                                                    value={opcion.value}
                                                    checked={identidad.pronombres.includes(opcion.value)}
                                                    onChange={actualizarPronombres}
                                                />
                                                {opcion.label}
                                            </label>
                                        ))}
                                    </fieldset>
                                </details>
                            </div>

                            <div className="registro-colaborador__campo registro-colaborador__campo--completo">
                                <label htmlFor="descripcion">
                                    Breve presentación (opcional)
                                </label>
                                <textarea
                                    id="descripcion"
                                    name="descripcion"
                                    rows={4}
                                    value={identidad.descripcion}
                                    onChange={actualizarCampo}
                                />
                            </div>
                        </div>

                        <button type="submit">
                            Continuar
                        </button>
                    </form>
                )}
            </div>
        </main>
    );
}