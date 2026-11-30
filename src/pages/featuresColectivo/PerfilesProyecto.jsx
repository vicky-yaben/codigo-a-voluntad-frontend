import { useEffect, useRef, useState } from 'react';
import { BriefcaseBusiness, Check, Clock3, FileText, ListChecks, Pencil, Plus, Sparkles, Timer, Trash2, UserRound, Users } from 'lucide-react';
import { habilidadService } from '../../services/habilidadService';
import { perfilesProyectoService } from '../../services/perfilesProyectoService';
import { useSession } from '../../context/SessionContext';
import { datosPerfil } from '../../utils/formularioProyecto';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import SkillInput from '../../components/ui/SkillInput';
import './crearPerfiles.css';

const perfilVacio = {
  descripcion: '', habilidadesRequeridas: [], habilidadesOpcionales: [],
  horasCompromiso: 'semanal', cantidadDeHoras: 0, tipoModalidad: 'gratuito', limiteColaboraciones: '',
};

export default function PerfilesProyecto({ perfiles, onChange, projectId, pendiente, setPendiente, onEditingChange }) {
  const { manejarErrorSesion } = useSession();
  const [habilidades, setHabilidades] = useState(null);
  const [editor, setEditor] = useState(null);
  const [error, setError] = useState('');
  const agregarRef = useRef(null);
  const editando = editor !== null;

  useEffect(() => { if (!editando) agregarRef.current?.focus(); }, [editando]);

  useEffect(() => {
    const controlador = new AbortController();
    habilidadService.obtenerTodas({ signal: controlador.signal }).then(setHabilidades).catch(error => {
      if (!controlador.signal.aborted) { manejarErrorSesion(error); setError(error.message); }
    });
    return () => controlador.abort();
  }, [manejarErrorSesion]);

  function abrirEditor(perfil) {
    setError('');
    setEditor(perfil);
    onEditingChange?.(true);
  }

  function cerrarEditor() {
    setEditor(null);
    onEditingChange?.(false);
  }

  async function guardar(event) {
    event.preventDefault();
    setError('');
    if (!editor.habilidadesRequeridas.length) { setError('Agregá al menos una habilidad requerida.'); return; }
    if (!editor.descripcion.trim()) { setError('La descripción es obligatoria.'); return; }
    const perfil = datosPerfil(editor);
    setPendiente(true);
    try {
      if (projectId) {
        if (editor.id) await perfilesProyectoService.actualizar(projectId, editor.id, perfil);
        else await perfilesProyectoService.crear(projectId, perfil);
        cerrarEditor();
        await onChange();
      } else {
        onChange(editor.id ? perfiles.map(actual => actual.id === editor.id ? { id: editor.id, ...perfil } : actual)
          : [...perfiles, { id: crypto.randomUUID(), ...perfil }]);
        cerrarEditor();
      }
    } catch (error) { manejarErrorSesion(error); setError(error.message); }
    finally { setPendiente(false); }
  }

  async function eliminar(perfil) {
    if (projectId && !window.confirm(`¿Eliminar el perfil «${perfil.descripcion}»?`)) return;
    setError('');
    setPendiente(true);
    try {
      if (projectId) { await perfilesProyectoService.eliminar(projectId, perfil.id); await onChange(); }
      else onChange(perfiles.filter(actual => actual.id !== perfil.id));
    } catch (error) { manejarErrorSesion(error); setError(error.message); }
    finally { setPendiente(false); }
  }

  const cambiar = event => setEditor({ ...editor, [event.target.name]: event.target.value });
  const tituloHabilidad = habilidad => typeof habilidad === 'string'
    ? habilidades?.find(opcion => opcion.codigoHabilidad === habilidad)?.titulo ?? habilidad : habilidad.titulo;

  return <section className="profiles-section" aria-labelledby="profiles-heading">
    <header className="page-header-with-action">
      <h2 id="profiles-heading">Perfiles requeridos</h2>
      <Button ref={agregarRef} disabled={pendiente || !!editor} onClick={() => abrirEditor({ ...perfilVacio })}><Plus size={18} aria-hidden="true" /> Agregar perfil</Button>
    </header>
    {!habilidades && !error && <p role="status">Cargando habilidades…</p>}
    {error && <p className="form-error" role="alert">{error}</p>}
    {editor && <form className="panel form-card profile-editor" onSubmit={guardar}>
      <h3><UserRound size={20} aria-hidden="true" />{editor.id ? 'Editar perfil' : 'Nuevo perfil'}</h3>
      <fieldset className="form-columns" disabled={pendiente || !habilidades}>
        <legend className="sr-only">Datos del perfil</legend>
        <div className="form-field form-field--full">
          <label htmlFor="perfil-descripcion"><FileText size={16} aria-hidden="true" /> Descripción *</label>
          <Input autoFocus id="perfil-descripcion" name="descripcion" required value={editor.descripcion} onChange={cambiar} />
        </div>
        <SkillInput label="Habilidades requeridas *" icon={<ListChecks size={16} aria-hidden="true" />} habilidades={habilidades ?? []} value={editor.habilidadesRequeridas} excluidas={editor.habilidadesOpcionales} onChange={value => setEditor({ ...editor, habilidadesRequeridas: value })} />
        <SkillInput label="Habilidades opcionales" icon={<Sparkles size={16} aria-hidden="true" />} habilidades={habilidades ?? []} value={editor.habilidadesOpcionales} excluidas={editor.habilidadesRequeridas} onChange={value => setEditor({ ...editor, habilidadesOpcionales: value })} />
        <div className="form-field">
          <label htmlFor="horasCompromiso"><Clock3 size={16} aria-hidden="true" /> Horas de compromiso *</label>
          <Select id="horasCompromiso" name="horasCompromiso" value={editor.horasCompromiso} onChange={cambiar}>
            <option value="total">Total</option><option value="semanal">Semanal</option><option value="mensual">Mensual</option>
          </Select>
        </div>
        <div className="form-field">
          <label htmlFor="cantidadDeHoras"><Timer size={16} aria-hidden="true" /> Cantidad de horas *</label>
          <Input id="cantidadDeHoras" name="cantidadDeHoras" type="number" min="0" step="any" required value={editor.cantidadDeHoras} onChange={cambiar} />
        </div>
        <div className="form-field">
          <label htmlFor="perfil-modalidad"><BriefcaseBusiness size={16} aria-hidden="true" /> Modalidad *</label>
          <Select id="perfil-modalidad" name="tipoModalidad" value={editor.tipoModalidad} onChange={cambiar}>
            <option value="gratuito">Gratuito</option><option value="pago">Pago</option><option value="contratacion">Contratación</option>
          </Select>
        </div>
        <div className="form-field">
          <label htmlFor="limiteColaboraciones"><Users size={16} aria-hidden="true" /> Cupo (opcional)</label>
          <Input id="limiteColaboraciones" name="limiteColaboraciones" type="number" min="1" step="1" value={editor.limiteColaboraciones} onChange={cambiar} />
        </div>
      </fieldset>
      <div className="form-actions form-actions--end">
        <Button variant="secondary" disabled={pendiente} onClick={cerrarEditor}>Cancelar</Button>
        <Button type="submit" disabled={pendiente || !habilidades}><Check size={18} aria-hidden="true" />{pendiente ? 'Guardando…' : 'Guardar perfil'}</Button>
      </div>
    </form>}
    {!perfiles.length && <p>Agregá al menos un perfil para crear el proyecto.</p>}
    <div className="profiles-grid">
      {perfiles.map(perfil => <article className="panel profile-card" key={perfil.id}>
        <header className="profile-card-heading">
          <span className="profile-card-icon" aria-hidden="true"><UserRound size={22} /></span>
          <h3 className="profile-title">{perfil.descripcion}</h3>
        </header>
        <div className="profile-badges">
          <span className="status-badge profile-modality"><BriefcaseBusiness size={14} aria-hidden="true" />{perfil.tipoModalidad === 'contratacion' ? 'Contratación' : perfil.tipoModalidad === 'pago' ? 'Pago' : 'Gratuito'}</span>
          <span className="status-badge profile-capacity"><Users size={14} aria-hidden="true" />{perfil.limiteColaboraciones == null ? 'Sin tope de cupos' : `Cupo: ${perfil.limiteColaboraciones}`}</span>
        </div>
        <div className="profile-skills">
          <p className="profile-skill-label">Habilidades requeridas</p>
          <ul className="project-tags">{perfil.habilidadesRequeridas.map(habilidad => <li key={typeof habilidad === 'string' ? habilidad : habilidad.codigoHabilidad}>{tituloHabilidad(habilidad)}</li>)}</ul>
        </div>
        {!!perfil.habilidadesOpcionales.length && <div className="profile-skills">
          <p className="profile-skill-label">Habilidades opcionales</p>
          <ul className="project-tags profile-optional-tags">{perfil.habilidadesOpcionales.map(habilidad => <li key={typeof habilidad === 'string' ? habilidad : habilidad.codigoHabilidad}>{tituloHabilidad(habilidad)}</li>)}</ul>
        </div>}
        <p className="profile-details"><Clock3 size={16} aria-hidden="true" />{perfil.cantidadDeHoras} h · {perfil.horasCompromiso === 'total' ? 'Total' : perfil.horasCompromiso === 'semanal' ? 'Semanal' : 'Mensual'}</p>
        {perfil.cuposDisponibles != null && <p className="profile-details">Cupos disponibles: {perfil.cuposDisponibles}</p>}
        <div className="profile-card-footer">
          <Button variant="secondary" disabled={pendiente || !!editor} onClick={() => abrirEditor({ id: perfil.id, ...datosPerfil(perfil), limiteColaboraciones: perfil.limiteColaboraciones ?? '' })}><Pencil size={16} aria-hidden="true" />Editar perfil</Button>
          <Button variant="danger" disabled={pendiente || !!editor || (projectId && perfiles.length <= 1)} title={projectId && perfiles.length <= 1 ? 'El proyecto debe conservar al menos un perfil.' : undefined} onClick={() => eliminar(perfil)}><Trash2 size={16} aria-hidden="true" />Eliminar</Button>
        </div>
      </article>)}
    </div>
  </section>;
}
