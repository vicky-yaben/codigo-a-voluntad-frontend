import { BriefcaseBusiness, CalendarDays, Check, Clock3, FileText, Search } from 'lucide-react';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import Checkbox from '../../components/ui/Checkbox';
import Button from '../../components/ui/Button';
import { fechaParaInput } from '../../utils/formularioProyecto';
import './FormularioProyecto.css';

export default function FormularioProyecto({ proyecto, onChange, onSubmit, pendiente, bloqueado, etiqueta }) {
  const cambiar = event => onChange({ ...proyecto, [event.target.name]: event.target.type === 'checkbox' ? event.target.checked : event.target.value });
  return <form className="panel form-card project-form" onSubmit={onSubmit}>
    <fieldset className="form-columns" disabled={pendiente || bloqueado}>
      <legend><FileText size={20} aria-hidden="true" /> Datos del proyecto</legend>
      <div className="form-field">
        <label htmlFor="titulo">Título *</label>
        <Input id="titulo" name="titulo" required minLength={3} value={proyecto.titulo} onChange={cambiar} />
      </div>
      <div className="form-field">
        <label htmlFor="descripcion">Descripción</label>
        <Textarea id="descripcion" name="descripcion" value={proyecto.descripcion} onChange={cambiar} />
      </div>
      <div className="form-field">
        <label htmlFor="tipoCompromiso"><Clock3 size={16} aria-hidden="true" /> Tipo de compromiso *</label>
        <Select id="tipoCompromiso" name="tipoCompromiso" value={proyecto.tipoCompromiso} onChange={cambiar}>
          <option value="total">Total</option><option value="semanal">Semanal</option><option value="mensual">Mensual</option>
        </Select>
      </div>
      <div className="form-field">
        <label htmlFor="cantidadHoras">Cantidad de horas *</label>
        <Input id="cantidadHoras" name="cantidadHoras" type="number" min="1" step="any" required value={proyecto.cantidadHoras} onChange={cambiar} />
      </div>
      <div className="form-field">
        <label htmlFor="tipoModalidad"><BriefcaseBusiness size={16} aria-hidden="true" /> Modalidad *</label>
        <Select id="tipoModalidad" name="tipoModalidad" value={proyecto.tipoModalidad} onChange={cambiar}>
          <option value="gratuito">Gratuito</option><option value="pago">Pago</option><option value="contratacion">Contratación</option>
        </Select>
      </div>
      <div className="form-field">
        <label htmlFor="fechaLimiteBusqueda"><CalendarDays size={16} aria-hidden="true" /> Fecha límite de búsqueda (opcional)</label>
        <Input id="fechaLimiteBusqueda" name="fechaLimiteBusqueda" type="datetime-local" min={fechaParaInput(new Date())} value={proyecto.fechaLimiteBusqueda} onChange={cambiar} />
      </div>
      <label className="checkbox-label form-field--full project-search-setting">
        <span className="project-search-checkbox">
          <Checkbox className="ui-checkbox--rounded" name="busquedaAbierta" checked={proyecto.busquedaAbierta} onChange={cambiar} />
          <Check size={14} strokeWidth={3} aria-hidden="true" />
        </span>
        <span><strong><Search size={16} aria-hidden="true" /> Búsqueda abierta</strong><small>Permite recibir postulaciones para los perfiles del proyecto.</small></span>
      </label>
    </fieldset>
    <div className="form-actions form-actions--end"><Button type="submit" disabled={pendiente || bloqueado}>{pendiente ? 'Guardando…' : etiqueta}</Button></div>
  </form>;
}
