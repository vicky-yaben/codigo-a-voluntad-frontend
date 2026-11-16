import { useState } from 'react';
import { Link } from 'react-router';
import { Award, Plus } from 'lucide-react';
import PageToolbar from '../../components/navigation/PageToolbar';
import Button from '../../components/ui/Button';
import Checkbox from '../../components/ui/Checkbox';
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
const skillOptions = ['React', 'Node.js', 'Accesibilidad', 'Diseño UX'];

const MisProyectos = () => {
  const [openDropdown, setOpenDropdown] = useState(null); // 'modality' | 'skill' | null
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyOpen, setOnlyOpen] = useState(true);
  const [selectedModality, setSelectedModality] = useState('Gratuito');
  const [selectedSkills, setSelectedSkills] = useState([]);

  const organization = {
    initials: 'RS',
    unreadNotifications: 3,
  };

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  const toggleSkill = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((item) => item !== skill) : [...prev, skill]
    );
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
      selectedSkills.length === 0 ||
      selectedSkills.some((skill) => project.tags.includes(skill));

    return matchesSearch && matchesStatus && matchesModality && matchesSkill;
  });

  const skillsButtonLabel =
    selectedSkills.length === 0
      ? 'Habilidades'
      : selectedSkills.length === 1
        ? selectedSkills[0]
        : `Habilidades (${selectedSkills.length})`;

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
          <section aria-labelledby="search-heading">
            <h2 id="search-heading" className="sr-only">
              Búsqueda y gestión de proyectos
            </h2>

            <form
              className="search-and-filters"
              role="search"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="search-bar-wrapper">
                <SearchBar
                  id="search-my-projects"
                  label="Buscar proyectos, causas o colectivos"
                  placeholder="Buscar proyectos, causas o colectivos"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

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

                  {/* Desplegable de Habilidades con Checkboxes */}
                  <div className="filter-dropdown-wrapper">
                    <Button
                      variant="secondary"
                      type="button"
                      className={`filter-chip ${
                        selectedSkills.length > 0 ? 'is-active' : 'dropdown-chip'
                      }`}
                      aria-expanded={openDropdown === 'skill'}
                      onClick={() => toggleDropdown('skill')}
                    >
                      {skillsButtonLabel} <span aria-hidden="true">▾</span>
                    </Button>

                    {openDropdown === 'skill' && (
                      <fieldset className="panel filter-dropdown-menu skills-checkbox-menu">
                        <legend className="sr-only">Filtrar por habilidades</legend>
                        {skillOptions.map((skill) => (
                          <label
                            key={skill}
                            className="checkbox-label dropdown-checkbox-option"
                          >
                            <Checkbox
                              name="habilidad"
                              value={skill}
                              checked={selectedSkills.includes(skill)}
                              onChange={() => toggleSkill(skill)}
                            />
                            <span>{skill}</span>
                          </label>
                        ))}
                      </fieldset>
                    )}
                  </div>
                </div>

                <Button to="/crear-proyecto" className="btn-create">
                  <Plus size={18} aria-hidden="true" />
                  Crear proyecto
                </Button>
              </div>

              <p className="results-count" aria-live="polite">
                {filteredProjects.length} proyectos · Más recientes
              </p>
            </form>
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
                }) => (
                  <article className="panel project-card clickable-card" key={id}>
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
                      </div>
                    </header>

                    <div className="project-card-body">
                      <h3 className="project-title">
                        <Link to={href} className="card-main-link">
                          {title}
                        </Link>
                      </h3>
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
                        variant="secondary"
                        to={achievementsHref}
                        className="btn-card-achievements"
                        aria-label={`Ver logros de ${title}`}
                      >
                        <Award size={16} aria-hidden="true" />
                        Logros
                      </Button>
                    </div>
                  </article>
                )
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default MisProyectos;
