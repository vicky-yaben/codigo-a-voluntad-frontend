import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import Checkbox from '../../components/ui/Checkbox';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { Link, useNavigate } from 'react-router';
import './filtrarProyectos.css';

const FiltrosBusqueda = () => {
  const navigate = useNavigate();

  const user = {
    initials: 'AM',
    unreadNotifications: 3,
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/proyectos');
  };

  return (
    <div className="dashboard-layout">
      <div className="app-page filtrar-page-container">

        <PageToolbar
          initials={user.initials}
          notificationCount={user.unreadNotifications}
          notificationsTo="/notificaciones"
        >
          <li><Link to="/inicio-colaborador">Inicio</Link></li>
          <li><Link to="/proyectos">Explorar proyectos</Link></li>
          <li aria-current="page">Filtros</li>
        </PageToolbar>

        <main className="main-content">
          <header className="page-header">
            <h1>Afiná tu búsqueda</h1>
            <p>Elegí qué oportunidades querés ver.</p>
          </header>

          <section className="filters-section" aria-labelledby="filters-heading">
            <h2 id="filters-heading" className="sr-only">
              Formulario de filtros de proyectos
            </h2>

            <div className="panel filters-card">
              <form onSubmit={handleSubmit}>
                <div className="filters-form-grid">
                  <div className="form-field">
                    <label htmlFor="habilidades">Habilidades</label>
                    <Input
                      type="text"
                      id="habilidades"
                      name="habilidades"
                      defaultValue="React · Node.js"
                      placeholder="Ej. React, Node.js, Diseño UX"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="estado">Estado</label>
                    <Select id="estado" name="estado" defaultValue="todos">
                      <option value="todos">Abierto / Finalizado</option>
                      <option value="abierto">Abierto</option>
                      <option value="finalizado">Finalizado</option>
                    </Select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="modalidad">Modalidad</label>
                    <Select id="modalidad" name="modalidad" defaultValue="todas">
                      <option value="todas">Gratuito / Pago / Contratación</option>
                      <option value="gratuito">Gratuito</option>
                      <option value="pago">Pago</option>
                      <option value="contratacion">Contratación</option>
                    </Select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="compromiso">Compromiso</label>
                    <Select id="compromiso" name="compromiso" defaultValue="todos">
                      <option value="todos">Total / Semanal / Mensual</option>
                      <option value="total">Total</option>
                      <option value="semanal">Semanal</option>
                      <option value="mensual">Mensual</option>
                    </Select>
                  </div>
                </div>

                <div className="form-field checkbox-group">
                  <label htmlFor="solo-compatibles" className="checkbox-label">
                    <Checkbox
                      id="solo-compatibles"
                      name="solo-compatibles"
                    />
                    <span>Solo proyectos compatibles con mis habilidades</span>
                  </label>
                </div>

                <div className="form-actions form-actions--stack">
                  <Button type="submit" className="full-width">
                    Aplicar filtros · 12 resultados
                  </Button>
                  <Button variant="secondary" type="reset" className="full-width">
                    Limpiar todos los filtros
                  </Button>
                </div>
              </form>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default FiltrosBusqueda;
