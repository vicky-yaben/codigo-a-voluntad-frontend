export const proyectoVacio = {
  titulo: '', descripcion: '', tipoCompromiso: 'semanal', cantidadHoras: 0,
  tipoModalidad: 'gratuito', busquedaAbierta: true, fechaLimiteBusqueda: '',
};

export function datosPerfil(perfil) {
  return {
    descripcion: perfil.descripcion,
    habilidadesRequeridas: perfil.habilidadesRequeridas.map(habilidad => typeof habilidad === 'string' ? habilidad : habilidad.codigoHabilidad),
    habilidadesOpcionales: perfil.habilidadesOpcionales.map(habilidad => typeof habilidad === 'string' ? habilidad : habilidad.codigoHabilidad),
    horasCompromiso: perfil.horasCompromiso,
    cantidadDeHoras: Number(perfil.cantidadDeHoras),
    tipoModalidad: perfil.tipoModalidad,
    ...(perfil.limiteColaboraciones !== '' && perfil.limiteColaboraciones != null && {
      limiteColaboraciones: Number(perfil.limiteColaboraciones),
    }),
  };
}

export function datosProyecto(proyecto, perfiles, incluirIds = false) {
  return {
    titulo: proyecto.titulo,
    descripcion: proyecto.descripcion,
    tipoCompromiso: proyecto.tipoCompromiso,
    cantidadHoras: Number(proyecto.cantidadHoras),
    tipoModalidad: proyecto.tipoModalidad,
    busquedaAbierta: proyecto.busquedaAbierta,
    ...(proyecto.fechaLimiteBusqueda && { fechaLimiteBusqueda: new Date(proyecto.fechaLimiteBusqueda).toISOString() }),
    perfilesRequeridos: perfiles.map(perfil => ({
      ...(incluirIds && { id: perfil.id }),
      ...datosPerfil(perfil),
    })),
  };
}

export function fechaParaInput(fecha) {
  if (!fecha) return '';
  const local = new Date(fecha);
  local.setMinutes(local.getMinutes() - local.getTimezoneOffset());
  return local.toISOString().slice(0, 16);
}
