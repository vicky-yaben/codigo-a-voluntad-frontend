import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import SearchBar from '../../components/ui/SearchBar';
import './explorarProyectos.css';

const initialProjects = [
  {
    id: 'red-alimentos',
    title: 'Red de alimentos',
    org: 'Red Solidaria · Buenos Aires',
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
    status: 'Cerrado',
    modality: 'Gratuito',
    tags: ['React', 'Node.js'],
    details: '6 h / semana · Gratuito',
    href: '/proyectos/red-oficios',
  },
];

const modalityOptions = ['Todas', 'Gratuito', 'Pago', 'Contratación'];
const skillOptions = ['Todas', 'React', 'Node.js', 'Accesibilidad', 'Diseño UX'];

const ExplorarProyectos = () => {
  const [openDropdown, setOpenDropdown] = useState(null); // 'modality' | 'skill' | null
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyOpen, setOnlyOpen] = useState(true);
  const [selectedModality, setSelectedModality] = useState('Gratuito');
  const [selectedSkill, setSelectedSkill] = useState('Todas');

  const user = {
    initials: 'AM',
    unreadNotifications: 3,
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

          <section className="search-and-filters" aria-labelledby="search-heading">
            <h2 id="search-heading" className="sr-only">
              Búsqueda y filtros de proyectos
            </h2>

            <form
              className="search-bar-wrapper"
              role="search"
              onSubmit={(e) => e.preventDefault()}
            >
              <SearchBar
                id="search-projects"
                label="Buscar proyectos, causas o colectivos"
                placeholder="Buscar proyectos, causas o colectivos"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>

            <div className="filters-container">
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

              <Button variant="secondary" to="/filtrar-proyectos" className="btn-all-filters">
                <SlidersHorizontal size={16} aria-hidden="true" />
                Todos los filtros
              </Button>
            </div>

            <p className="results-count" aria-live="polite">
              {filteredProjects.length} proyectos mostrados · Más recientes
            </p>
          </section>

          <section className="projects-section" aria-labelledby="results-heading">
            <h2 id="results-heading" className="sr-only">
              Resultados de búsqueda
            </h2>

            <div className="projects-grid">
              {filteredProjects.map(({ id, title, org, status, tags, details, href }) => (
                <article className="panel project-card" key={id}>
                  <header className="project-card-header">
                    <div className="project-icon" aria-hidden="true"></div>
                    <span
                      className={`status-badge ${
                        status === 'Abierto' ? 'status-open' : 'status-closed'
                      }`}
                    >
                      {status}
                    </span>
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
                    <p className="project-details">{details}</p>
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
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ExplorarProyectos;
