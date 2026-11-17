const MODALIDADES = {
    gratuito: 'Gratuito',
    pago: 'Pago',
    contratacion: 'Contratación'
};

const COMPROMISOS = {
    semanal: 'semanales',
    mensual: 'mensuales',
    total: 'totales'
};

export function presentarProyecto(proyecto, colectivo) {
    const perfiles = proyecto.perfilesRequeridos ?? [];
    const habilidades = new Map();
    const modalidades = new Set();
    const detalles = new Set();

    for (const perfil of perfiles) {
        for (const habilidad of perfil.habilidadesRequeridas) {
            habilidades.set(habilidad.codigoHabilidad, habilidad.titulo);
        }

        const modalidad = MODALIDADES[perfil.tipoModalidad];
        const compromiso = COMPROMISOS[perfil.horasCompromiso];
        modalidades.add(modalidad);
        detalles.add(`${perfil.cantidadDeHoras} h ${compromiso} · ${modalidad}`);
    }

    const logros = proyecto.logros ?? [];
    const completados = logros.filter(logro => logro.completado).length;
    const porcentajeCompletado = logros.length ? Math.round(completados / logros.length * 100) : 0;
    const organizacion = colectivo
        ? [colectivo.nombre, colectivo.ubicacion?.nombre].filter(Boolean).join(' · ')
        : '';
    const href = `/proyectos/${encodeURIComponent(proyecto.idProyecto)}`;

    return {
        id: proyecto.idProyecto,
        title: proyecto.titulo,
        description: proyecto.descripcion ?? '',
        org: organizacion,
        status: proyecto.estado,
        modalidades: [...modalidades],
        tags: [...habilidades.values()],
        details: [...detalles].join(' / '),
        completion: porcentajeCompletado,
        href,
        achievementsHref: `${href}/logros`
    };
}
