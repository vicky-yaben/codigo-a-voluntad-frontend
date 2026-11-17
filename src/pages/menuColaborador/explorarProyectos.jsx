import { useState } from 'react';
import { Link } from 'react-router';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import Checkbox from '../../components/ui/Checkbox';
import SearchBar from '../../components/ui/SearchBar';
import './explorarProyectos.css';

const initialProjects = [
  {
    id: 'red-alimentos',
    title: 'Red de alimentos',
    org: 'Red Solidaria · Buenos Aires',
    description:
      'Una plataforma para coordinar donaciones de alimentos entre comedores comunitarios, comercios locales y voluntariado logístico en tiempo real.',
    status: 'Abierto',
    modality: 'Gratuito',
    tags: ['React', 'Node.js'],
    details: '6 h / semana · Gratuito',
    href: '/proyectos/red-alimentos',
  },
  {
    id: 'mapa-cuidados',
    title: 'Mapa de cuidados',
    org: 'Asamblea del Sur · Buenos Aires',
    description:
      'Mapa colaborativo y accesible que georreferencia espacios comunitarios de cuidado infantil, apoyo escolar y acompañamiento a personas mayores.',
    status: 'Abierto',
    modality: 'Gratuito',
    tags: ['React', 'Accesibilidad'],
    details: '6 h / semana · Gratuito',
    href: '/proyectos/mapa-cuidados',
  },
  {
    id: 'biblioteca-abierta',
    title: 'Biblioteca abierta',
    org: 'Fundación Leer · Buenos Aires',
    description:
      'Catálogo digital abierto para gestionar préstamos de libros, talleres de lectura y material pedagógico en bibliotecas populares.',
    status: 'Abierto',
    modality: 'Pago',
    tags: ['Node.js', 'Diseño UX'],
    details: '8 h / semana · Pago',
    href: '/proyectos/biblioteca-abierta',
  },
  {
    id: 'red-oficios',
    title: 'Red de oficios',
    org: 'ONG Puentes · Buenos Aires',
    description:
      'Directorio comunitario para conectar personas graduadas de talleres de oficios con vecinas y vecinos que buscan servicios en su barrio.',
    status: 'Cerrado',
    modality: 'Gratuito',
    tags: ['React', 'Node.js'],
    details: '6 h / semana · Gratuito',
    href: '/proyectos/red-oficios',
  },
];

const modalityOptions = ['Todas', 'Gratuito', 'Pago', 'Contratación'];
const userSkills = ['React', 'Accesibilidad'];

const ExplorarProyectos = () => {
  const [isModalityOpen, setIsModalityOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyOpen, setOnlyOpen] = useState(true);
  const [selectedModality, setSelectedModality] = useState('Gratuito');
  const [onlyCompatible, setOnlyCompatible] = useState(false);

  const user = {
    initials: 'AM',
    unreadNotifications: 3,
  };

  const filteredProjects = initialProjects.filter((project) => {
    const matchesSearch =
      !searchQuery.trim() ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.org.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !onlyOpen || project.status === 'Abierto';
    const matchesModality =
      selectedModality === 'Todas' || project.modality === selectedModality;
    const matchesCompatible =
      !onlyCompatible || project.tags.some((tag) => userSkills.includes(tag));

    return (
      matchesSearch && matchesStatus && matchesModality && matchesCompatible
    );
  });

  return (
    <div className="dashboard-layout">
      <div className="app-page explorar-page-container">
        <PageToolbar
          initials={user.initials}
          notificationCount={user.unreadNotifications}
          notificationsTo="/notificaciones"
        >
          <li aria-current="page">Explorar proyectos</li>
        </PageToolbar>

        <main className="main-content">
          <header className="page-header">
            <h1>Encontrá tu próximo proyecto</h1>
            <p>Pequeñas contribuciones. Grandes cambios.</p>
          </header>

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
                {filteredProjects.length} proyectos mostrados · Más recientes
              </p>
            </form>
          </section>

          <section className="projects-section" aria-labelledby="results-heading">
            <h2 id="results-heading" className="sr-only">
              Resultados de búsqueda
            </h2>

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
