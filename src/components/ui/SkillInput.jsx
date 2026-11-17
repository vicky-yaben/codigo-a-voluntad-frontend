import { useId, useState } from 'react';
import Input from './Input';
import Button from './Button';

export default function SkillInput({ label, icon, habilidades, value, excluidas = [], onChange }) {
  const id = useId();
  const [busqueda, setBusqueda] = useState('');
  const [mostrarTodas, setMostrarTodas] = useState(false);
  const opciones = habilidades.filter(habilidad => !value.includes(habilidad.codigoHabilidad)
    && !excluidas.includes(habilidad.codigoHabilidad)
    && habilidad.titulo.toLowerCase().includes(busqueda.toLowerCase()));
  const opcionesVisibles = mostrarTodas ? opciones : opciones.slice(0, 4);
  return <div className="form-field">
    <label htmlFor={id}>{icon}{label}</label>
    <div className="ui-skill-input">
      {value.map(codigo => <span className="ui-skill-badge" key={codigo}>
        {habilidades.find(habilidad => habilidad.codigoHabilidad === codigo)?.titulo ?? codigo}
        <Button variant="ghost" aria-label={`Quitar ${habilidades.find(habilidad => habilidad.codigoHabilidad === codigo)?.titulo ?? codigo}`} onClick={() => onChange(value.filter(item => item !== codigo))}>×</Button>
      </span>)}
      <Input id={id} value={busqueda} onChange={event => { setBusqueda(event.target.value); setMostrarTodas(false); }} placeholder="Buscar habilidad" aria-describedby={`${id}-ayuda`} />
    </div>
    <small id={`${id}-ayuda`}>Elegí una opción para agregarla.</small>
    <ul id={`${id}-opciones`} className="ui-skill-options" aria-label={`Opciones de ${label.toLowerCase()}`}>
      {opcionesVisibles.map(habilidad => <li key={habilidad.codigoHabilidad}>
        <Button variant="ghost" onClick={() => { onChange([...value, habilidad.codigoHabilidad]); setBusqueda(''); }}>{habilidad.titulo}</Button>
      </li>)}
      {opciones.length > 4 && <li>
        <Button variant="ghost" className="ui-skill-more" aria-expanded={mostrarTodas} aria-controls={`${id}-opciones`} onClick={() => setMostrarTodas(!mostrarTodas)}>
          {mostrarTodas ? 'Ver menos' : `Ver más (+${opciones.length - 4})`}
        </Button>
      </li>}
    </ul>
  </div>;
}
