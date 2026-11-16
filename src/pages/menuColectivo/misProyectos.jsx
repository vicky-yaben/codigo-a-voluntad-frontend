import { useState } from 'react';
import { Award, MoreVertical, Plus } from 'lucide-react';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import SearchBar from '../../components/ui/SearchBar';
import './misProyectos.css';

const initialProjects = [
  {
    id: 'red-alimentos',
    title: 'Red de alimentos',
    org: 'Red Solidaria · Buenos Aires',
    status: 'Abierto',
    modality: 'Gratuito',
    tags: ['React', 'Node.js'],
    details: '6 h / semana · Gratuito',
    completion: 75,
    href: '/proyectos/red-alimentos',
    achievementsHref: '/proyectos/red-alimentos/logros',
  },
  {
    id: 'mapa-cuidados',
    title: 'Mapa de cuidados',
    org: 'Asamblea del Sur · Buenos Aires',
    status: 'Abierto',
    modality: 'Gratuito',
    tags: ['React', 'Accesibilidad'],
    details: '6 h / semana · Gratuito',
    completion: 60,
    href: '/proyectos/mapa-cuidados',
    achievementsHref: '/proyectos/mapa-cuidados/logros',
  },
  {
    id: 'biblioteca-abierta',
    title: 'Biblioteca abierta',
    org: 'Fundación Leer · Buenos Aires',
    status: 'Abierto',
    modality: 'Pago',
    tags: ['Node.js', 'Diseño UX'],
    details: '8 h / semana · Pago',
    completion: 90,
    href: '/proyectos/biblioteca-abierta',
    achievementsHref: '/proyectos/biblioteca-abierta/logros',
  },
  {
    id: 'red-oficios',
    title: 'Red de oficios',
    org: 'ONG Puentes · Buenos Aires',
    status: 'Cerrado',
    modality: 'Gratuito',
    tags: ['React', 'Node.js'],
    details: '6 h / semana · Gratuito',
    completion: 100,
    href: '/proyectos/red-oficios',
    achievementsHref: '/proyectos/red-oficios/logros',
  },
];

const modalityOptions = ['Todas', 'Gratuito', 'Pago', 'Contratación'];
const skillOptions = ['Todas', 'React', 'Node.js', 'Accesibilidad', 'Diseño UX'];

const MisProyectos = () => {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(null); // 'modality' | 'skill' | null
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyOpen, setOnlyOpen] = useState(true);
  const [selectedModality, setSelectedModality] = useState('Gratuito');
  const [selectedSkill, setSelectedSkill] = useState('Todas');

  const organization = {
    initials: 'RS',
    unreadNotifications: 3,
  };

  const toggleMenu = (id) => {
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  const filteredProjects = initialProjects.filter((project) => {
    const matchesSearch =
      !searchQuery.trim() ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.org.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !onlyOpen || project.status === 'Abierto';
    const matchesModality =
      selectedModality === 'Todas' || project.modality === selectedModality;
    const matchesSkill =
      selectedSkill === 'Todas' || project.tags.includes(selectedSkill);

    return matchesSearch && matchesStatus && matchesModality && matchesSkill;
  });

  return (
    <div className="dashboard-layout">
      <div className="app-page mis-proyectos-container">
        <PageToolbar
          initials={organization.initials}
          notificationCount={organization.unreadNotifications}
          notificationsTo="/notificaciones"
          profileLabel="Menú de organización"
        >
          <li aria-current="page">Mis proyectos</li>
        </PageToolbar>

        <main className="main-content">
          <header className="page-header">
            <h1>Tus proyectos</h1>
            <p>Creá, acompañá y celebrá cada avance.</p>
          </header>

          {/* Búsqueda y Filtros */}
          <section className="search-and-filters" aria-labelledby="search-heading">
            <h2 id="search-heading" className="sr-only">
              Búsqueda y gestión de proyectos
            </h2>

            <form
              className="search-bar-wrapper"
              role="search"
              onSubmit={(e) => e.preventDefault()}
            >
              <SearchBar
                id="search-my-projects"
                label="Buscar proyectos, causas o colectivos"
                placeholder="Buscar proyectos, causas o colectivos"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>

            <div className="filters-container filters-with-action">
              <div className="active-filters">
                {/* Filtro Abierto (se puede marcar / desmarcar) */}
                <Button
                  variant="secondary"
                  type="button"
                  className={`filter-chip ${onlyOpen ? 'is-active' : 'dropdown-chip'}`}
                  aria-pressed={onlyOpen}
                  aria-label={onlyOpen ? 'Quitar filtro: Abierto' : 'Activar filtro: Abierto'}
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
                    aria-haspopup="listbox"
                    aria-expanded={openDropdown === 'modality'}
                    onClick={() => toggleDropdown('modality')}
                  >
                    {selectedModality === 'Todas' ? 'Modalidad' : selectedModality}{' '}
                    <span aria-hidden="true">▾</span>
                  </Button>

                  {openDropdown === 'modality' && (
                    <ul
                      className="panel filter-dropdown-menu"
                      role="listbox"
                      aria-label="Filtrar por modalidad"
                    >
                      {modalityOptions.map((option) => (
                        <li key={option} role="option" aria-selected={selectedModality === option}>
                          <Button
                            variant="ghost"
                            type="button"
                            className={`dropdown-option ${
                              selectedModality === option ? 'is-selected' : ''
                            }`}
                            onClick={() => {
                              setSelectedModality(option);
                              setOpenDropdown(null);
                            }}
                          >
                            {option}
                          </Button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Desplegable de Habilidades */}
                <div className="filter-dropdown-wrapper">
                  <Button
                    variant="secondary"
                    type="button"
                    className={`filter-chip ${
                      selectedSkill !== 'Todas' ? 'is-active' : 'dropdown-chip'
                    }`}
                    aria-haspopup="listbox"
                    aria-expanded={openDropdown === 'skill'}
                    onClick={() => toggleDropdown('skill')}
                  >
                    {selectedSkill === 'Todas' ? 'Habilidades' : selectedSkill}{' '}
                    <span aria-hidden="true">▾</span>
                  </Button>

                  {openDropdown === 'skill' && (
                    <ul
                      className="panel filter-dropdown-menu"
                      role="listbox"
                      aria-label="Filtrar por habilidad"
                    >
                      {skillOptions.map((option) => (
                        <li key={option} role="option" aria-selected={selectedSkill === option}>
                          <Button
                            variant="ghost"
                            type="button"
                            className={`dropdown-option ${
                              selectedSkill === option ? 'is-selected' : ''
                            }`}
                            onClick={() => {
                              setSelectedSkill(option);
                              setOpenDropdown(null);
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

              <div className="toolbar-actions-end">
                <Button variant="secondary" to="/logros" className="btn-achievements">
                  <Award size={17} aria-hidden="true" />
                  Ver logros
                </Button>
                <Button to="/crear-proyecto" className="btn-create">
                  <Plus size={18} aria-hidden="true" />
                  Crear proyecto
                </Button>
              </div>
            </div>

            <p className="results-count" aria-live="polite">
              {filteredProjects.length} proyectos · Más recientes
            </p>
          </section>

          {/* Listado de proyectos */}
          <section className="projects-section" aria-labelledby="my-projects-heading">
            <h2 id="my-projects-heading" className="sr-only">
              Tus proyectos activos
            </h2>

            <div className="projects-grid">
              {filteredProjects.map(
                ({
                  id,
                  title,
                  org,
                  status,
                  tags,
                  details,
                  completion,
                  href,
                  achievementsHref,
                }) => {
                  const isMenuOpen = openMenuId === id;

                  return (
                    <div className="project-card-wrapper" key={id}>
                      <article className="panel project-card">
                        <header className="project-card-header">
                          <div className="project-icon" aria-hidden="true"></div>
                          <div className="project-card-header-end">
                            <span
                              className="completion-badge"
                              aria-label={`Completitud del proyecto: ${completion}%`}
                            >
                              {completion}% completado
                            </span>
                            <span
                              className={`status-badge ${
                                status === 'Abierto' ? 'status-open' : 'status-closed'
                              }`}
                            >
                              {status}
                            </span>
                            <Button
                              variant="icon"
                              type="button"
                              className="btn-card-menu"
                              aria-label={`Opciones para ${title}`}
                              aria-expanded={isMenuOpen}
                              onClick={() => toggleMenu(id)}
                            >
                              <MoreVertical size={18} aria-hidden="true" />
                            </Button>
                          </div>
                        </header>

                        <div className="project-card-body">
                          <h3 className="project-title">{title}</h3>
                          <p className="project-org">{org}</p>
                          <ul className="project-tags" aria-label="Tecnologías requeridas">
                            {tags.map((tag) => (
                              <li key={tag}>{tag}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="project-card-footer">
                          <div className="project-footer-meta">
                            <p className="project-details">{details}</p>
                            <Button
                              variant="ghost"
                              to={achievementsHref}
                              className="link-achievements"
                            >
                              <Award size={15} aria-hidden="true" />
                              Logros ↗
                            </Button>
                          </div>
                          <Button
                            variant="icon"
                            to={href}
                            className="btn-arrow"
                            aria-label={`Ver detalles de ${title}`}
                          >
                            →
                          </Button>
                        </div>
                      </article>

                      {isMenuOpen && (
                        <nav
                          className="panel project-quick-actions"
                          aria-label={`Acciones para ${title}`}
                        >
                          <ul>
                            <li>
                              <Button variant="ghost" to={href} className="quick-action-item">
                                Ver detalle
                              </Button>
                            </li>
                            <li>
                              <Button
                                variant="ghost"
                                to={achievementsHref}
                                className="quick-action-item"
                              >
                                Ver logros
                              </Button>
                            </li>
                            <li>
                              <Button
                                variant="ghost"
                                type="button"
                                className="quick-action-item"
                              >
                                Editar
                              </Button>
                            </li>
                            <li>
                              <Button
                                variant="ghost"
                                type="button"
                                className="quick-action-item"
                              >
                                Finalizar
                              </Button>
                            </li>
                            <li>
                              <Button
                                variant="ghost"
                                type="button"
                                className="quick-action-item text-danger"
                              >
                                Eliminar
                              </Button>
                            </li>
                          </ul>
                        </nav>
                      )}
                    </div>
                  );
                }
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default MisProyectos;
