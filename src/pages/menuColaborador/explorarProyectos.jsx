import AppSnackbar from '../../components/ui/AppSnackbar';
import { useSession, useDatosCuenta } from '../../context/SessionContext';
import { proyectosService } from '../../services/proyectosService';
import { colectivoService } from '../../services/colectivoService';
import { presentarProyecto } from '../../utils/datosProyectos';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import Checkbox from '../../components/ui/Checkbox';
import SearchBar from '../../components/ui/SearchBar';
import './explorarProyectos.css';

const modalityOptions = ['Todas', 'Gratuito', 'Pago', 'Contratación'];


const ExplorarProyectos = () => {
  const { user, manejarErrorSesion } = useSession();
  const cuenta = useDatosCuenta();
  const [datos, establecerDatos] = useState(null);
  const [error, establecerError] = useState('');
  useEffect(() => {
    const controlador = new AbortController();
    const opciones = { signal: controlador.signal };
    async function cargarProyectos() {
      try {
        const [proyectos, colectivos, compatibles] = await Promise.all([
          proyectosService.obtenerTodos(opciones), colectivoService.obtenerTodos(opciones),
          proyectosService.obtenerRecomendados(user.profileId, opciones)
        ]);
        if (!controlador.signal.aborted) establecerDatos({ proyectos, colectivos, compatibles });
      } catch (error) {
        if (!controlador.signal.aborted) { manejarErrorSesion(error); establecerError(error.message); }
      }
    }
    cargarProyectos();
    return () => controlador.abort();
  }, [user.profileId, manejarErrorSesion]);
  const [isModalityOpen, setIsModalityOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyOpen, setOnlyOpen] = useState(true);
  const [selectedModality, setSelectedModality] = useState('Todas');
  const [onlyCompatible, setOnlyCompatible] = useState(false);

  const proyectos = datos?.proyectos.map(proyecto => presentarProyecto(proyecto,
    datos.colectivos.find(colectivo => colectivo.proyectos.some(propio => propio.idProyecto === proyecto.idProyecto))
  )) ?? [];
  const compatibles = new Set(datos?.compatibles.map(proyecto => proyecto.idProyecto));

  const filteredProjects = proyectos.filter((project) => {
    const matchesSearch =
      !searchQuery.trim() ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.org.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !onlyOpen || project.status === 'Abierto';
    const matchesModality =
      selectedModality === 'Todas' || project.modalidades.includes(selectedModality);
    const matchesCompatible =
      !onlyCompatible || compatibles.has(project.id);

    return (
      matchesSearch && matchesStatus && matchesModality && matchesCompatible
    );
  });

  return (
    <div className="dashboard-layout">
      <div className="app-page explorar-page-container">
        <PageToolbar
          initials={cuenta.iniciales}
          notificationCount={cuenta.sinLeer}
          notificationsTo="/notificaciones"
        >
          <li aria-current="page">Explorar proyectos</li>
        </PageToolbar>

        <main className="main-content">
          <header className="page-header">
            <h1>Encontrá tu próximo proyecto</h1>
            <p>Pequeñas contribuciones. Grandes cambios.</p>
          </header>

          {(error || cuenta.error) && <AppSnackbar severity="error">{error || cuenta.error}</AppSnackbar>}
          {!datos && !error && <p role="status">Cargando proyectos…</p>}
          <section aria-labelledby="search-heading">
            <h2 id="search-heading" className="sr-only">
              Búsqueda y filtros de proyectos
            </h2>

            <form
              className="search-and-filters"
              role="search"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="search-bar-wrapper">
                <SearchBar
                  id="search-projects"
                  label="Buscar proyectos, causas o colectivos"
                  placeholder="Buscar proyectos, causas o colectivos"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="filters-container">
                <div className="active-filters">
                  {/* Filtro Abierto (se puede marcar / desmarcar) */}
                  <Button
                    variant="secondary"
                    type="button"
                    className={`filter-chip ${onlyOpen ? 'is-active' : 'dropdown-chip'}`}
                    aria-pressed={onlyOpen}
                    onClick={() => setOnlyOpen((prev) => !prev)}
                  >
                    Abierto <span aria-hidden="true">{onlyOpen ? '×' : '+'}</span>
                  </Button>

                  {/* Desplegable de Modalidad (Gratuito / Pago / Contratación / Todas) */}
                  <div className="filter-dropdown-wrapper">
                    <Button
                      variant="secondary"
                      type="button"
                      className={`filter-chip ${
                        selectedModality !== 'Todas' ? 'is-active' : 'dropdown-chip'
                      }`}
                      aria-expanded={isModalityOpen}
                      aria-controls="explorar-modality-menu"
                      onClick={() => setIsModalityOpen((prev) => !prev)}
                    >
                      {selectedModality === 'Todas' ? 'Modalidad' : selectedModality}{' '}
                      <span aria-hidden="true">▾</span>
                    </Button>

                    {isModalityOpen && (
                      <ul
                        id="explorar-modality-menu"
                        className="panel filter-dropdown-menu"
                      >
                        {modalityOptions.map((option) => (
                          <li key={option}>
                            <Button
                              variant="ghost"
                              type="button"
                              className={`dropdown-option ${
                                selectedModality === option ? 'is-selected' : ''
                              }`}
                              aria-pressed={selectedModality === option}
                              onClick={() => {
                                setSelectedModality(option);
                                setIsModalityOpen(false);
                              }}
                            >
                              {option}
                            </Button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <label htmlFor="solo-compatibles" className="checkbox-label compatible-checkbox">
                  <Checkbox
                    id="solo-compatibles"
                    name="solo-compatibles"
                    checked={onlyCompatible}
                    onChange={(e) => setOnlyCompatible(e.target.checked)}
                  />
                  <span>Solo proyectos compatibles con mis habilidades</span>
                </label>
              </div>

              <p className="results-count" aria-live="polite">
                {datos ? filteredProjects.length : '—'} proyectos mostrados
              </p>
            </form>
          </section>

          <section className="projects-section" aria-labelledby="results-heading">
            <h2 id="results-heading" className="sr-only">
              Resultados de búsqueda
            </h2>

            {datos && filteredProjects.length === 0 && <p>No hay proyectos que coincidan con tu búsqueda.</p>}
            <div className="projects-grid">
              {filteredProjects.map(({ id, title, org, status, tags, details, href }) => (
                <article className="panel project-card clickable-card" key={id}>
                  <div className="project-card-header">
                    <div className="project-icon" aria-hidden="true"></div>
                    <span
                      className={`status-badge ${
                        status === 'Abierto' ? 'status-open' : 'status-closed'
                      }`}
                    >
                      {status}
                    </span>
                  </div>
                  <div className="project-card-body">
                    <h3 className="project-title">
                      <Link to={href} className="card-main-link">
                        {title}
                      </Link>
                    </h3>
                    <p className="project-org">{org}</p>
                    <ul className="project-tags">
                      {tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="project-card-footer">
                    <p className="project-details">{details}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ExplorarProyectos;
