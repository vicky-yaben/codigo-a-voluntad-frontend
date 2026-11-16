import { Link, useNavigate } from 'react-router';
import { CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import './crearProyectos.css';

const CrearProyecto = () => {
  const navigate = useNavigate();

  const organization = {
    initials: 'RS',
    unreadNotifications: 3,
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/crear-proyecto/perfiles');
  };

  return (
    <div className="dashboard-layout">
      <div className="app-page crear-proyecto-container">
        <PageToolbar
          initials={organization.initials}
          notificationCount={organization.unreadNotifications}
          notificationsTo="/notificaciones"
          profileLabel="Menú de organización"
        >
          <li><Link to="/mis-proyectos">Mis proyectos</Link></li>
          <li aria-current="page">Crear proyecto</li>
        </PageToolbar>

        <main className="main-content">
          <header className="page-header">
            <h1>Demos forma a una idea</h1>
            <p>Paso 1 de 2 · Información del proyecto</p>
          </header>

          <div className="content-grid two-columns-form">
            {/* Formulario principal */}
            <form
              className="panel form-card"
              aria-labelledby="form-title"
              onSubmit={handleSubmit}
              noValidate
            >
              <h2 id="form-title" className="sr-only">
                Formulario de creación de proyecto
              </h2>

              <fieldset className="form-columns project-form-grid">
                <legend className="sr-only">Datos principales del proyecto</legend>

                {/* Título */}
                <div className="form-field">
                  <label htmlFor="titulo">
                    Título <span className="required" aria-hidden="true">*</span>
                  </label>
                  <Input
                    type="text"
                    id="titulo"
                    name="titulo"
                    defaultValue="Red de alimentos"
                    required
                  />
                </div>

                {/* Descripción */}
                <div className="form-field">
                  <label htmlFor="descripcion">Descripción</label>
                  <Input
                    type="text"
                    id="descripcion"
                    name="descripcion"
                    defaultValue="Una plataforma para coordinar donaciones."
                  />
                </div>

                {/* Tipo de compromiso */}
                <div className="form-field">
                  <label htmlFor="compromiso">
                    Tipo de compromiso <span className="required" aria-hidden="true">*</span>
                  </label>
                  <Select id="compromiso" name="compromiso" defaultValue="semanal" required>
                    <option value="semanal">Semanal</option>
                    <option value="mensual">Mensual</option>
                    <option value="total">Total</option>
                  </Select>
                </div>

                {/* Cantidad de horas */}
                <div className="form-field">
                  <label htmlFor="horas">
                    Cantidad de horas <span className="required" aria-hidden="true">*</span>
                  </label>
                  <Input
                    type="number"
                    id="horas"
                    name="horas"
                    min="0"
                    defaultValue="6"
                    required
                  />
                </div>

                {/* Modalidad */}
                <div className="form-field">
                  <label htmlFor="modalidad">
                    Modalidad <span className="required" aria-hidden="true">*</span>
                  </label>
                  <Select id="modalidad" name="modalidad" defaultValue="gratuito" required>
                    <option value="gratuito">Gratuito</option>
                    <option value="pago">Pago</option>
                    <option value="contratacion">Contratación</option>
                  </Select>
                </div>

                {/* Estado inicial */}
                <div className="form-field">
                  <label htmlFor="estado">Estado inicial</label>
                  <Select id="estado" name="estado" defaultValue="abierto">
                    <option value="abierto">Abierto</option>
                    <option value="cerrado">Cerrado</option>
                  </Select>
                </div>
              </fieldset>

              {/* Acciones */}
              <div className="form-actions form-actions--end">
                <Button type="submit">Continuar a perfiles</Button>
              </div>
            </form>

            {/* Guía rápida (Información lateral) */}
            <aside className="panel info-card" aria-labelledby="info-title">
              <span className="badge" aria-hidden="true">
                GUÍA RÁPIDA
              </span>
              <h2 id="info-title">Tu próximo paso</h2>
              <p>
                El título necesita al menos 3 caracteres. Las horas deben ser 0 o más. En el
                siguiente paso definís las habilidades de cada perfil.
              </p>

              <ul className="info-list">
                <li>
                  <span className="info-list__icon" aria-hidden="true">
                    <CheckCircle2 size={18} strokeWidth={2} />
                  </span>
                  <span>Un título claro ayuda a que más colaboradoras encuentren tu causa.</span>
                </li>
                <li>
                  <span className="info-list__icon" aria-hidden="true">
                    <Sparkles size={18} strokeWidth={2} />
                  </span>
                  <span>Indicá las horas estimadas para alinear expectativas desde el inicio.</span>
                </li>
                <li>
                  <span className="info-list__icon" aria-hidden="true">
                    <ShieldCheck size={18} strokeWidth={2} />
                  </span>
                  <span>Podés editar estos datos en cualquier momento desde Mis proyectos.</span>
                </li>
              </ul>

              <div className="info-footer">
                <p className="legend">Los campos con * son obligatorios.</p>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CrearProyecto;
