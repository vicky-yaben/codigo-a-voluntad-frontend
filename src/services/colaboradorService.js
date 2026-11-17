import { api } from './api';

export const colaboradorService = {
    obtenerTodos({ signal } = {}) {
        return api('/colaboradores', { signal });
    },

    obtenerCandidatos(idProyecto, idPerfil, { signal } = {}) {
        const parametros = new URLSearchParams({ idProyecto, idPerfil });
        return api(`/colaboradores?${parametros}`, { signal });
    },

    async obtenerCompatiblesConProyecto(proyecto, { signal } = {}) {
        const resultados = await Promise.all(proyecto.perfilesRequeridos.map(async perfil => ({
            perfil,
            candidatos: await colaboradorService.obtenerCandidatos(proyecto.idProyecto, perfil.id, { signal })
        })));
        const personas = new Map();
        for (const { perfil, candidatos } of resultados) {
            for (const candidato of candidatos) {
                if (!personas.has(candidato.idColaborador)) {
                    personas.set(candidato.idColaborador, { ...candidato, perfilesCompatibles: [], idsPerfilesCompatibles: [] });
                }
                personas.get(candidato.idColaborador).perfilesCompatibles.push(perfil.descripcion);
                personas.get(candidato.idColaborador).idsPerfilesCompatibles.push(perfil.id);
            }
        }
        return [...personas.values()];
    },

    obtenerPorId(id, { signal } = {}) {
        return api(`/colaboradores/${encodeURIComponent(id)}`, { signal });
    },

    actualizar(id, datos) {
        return api(`/colaboradores/${encodeURIComponent(id)}`, {
            method: 'PUT',
            body: datos
        });
    }
};
