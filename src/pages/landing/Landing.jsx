import './Landing.css';
import heroLogoImage from '/logo-hero.png';
import { ArrowRight, Globe, UserRoundCheck, UsersRound, Sprout } from 'lucide-react';
import { useNavigate } from 'react-router';

const LandingPage = () => {
  const navigate = useNavigate();
  const features = [
    {
      number: '01',
      title: 'Aportá tu talento',
      description: 'Elegí una causa social que te movilice y sumá tus habilidades en desarrollo, diseño o gestión para transformar realidades.',
      icon: UserRoundCheck,
      label: 'Explorar causas',
      href: '',
    },
    {
      number: '02',
      title: 'Impulsá tu colectivo',
      description: 'Publicá tus iniciativas y armá el equipo multidisciplinario que tu organización necesita para escalar su impacto.',
      icon: UsersRound,
      label: 'Crear proyecto',
      href: '',
    },
    {
      number: '03',
      title: 'Crecé en comunidad',
      description: 'Aprendé trabajando en proyectos reales junto a mentores y pares mientras construís un portfolio con propósito.',
      icon: Sprout,
      label: 'Conocer la red',
      href: '',
    },
    {
      number: '04',
      title: 'Generá impacto real',
      description: 'Cada línea de código y cada diseño se convierten en herramientas abiertas que mejoran la vida de las personas.',
      icon: Globe,
      label: 'Ver resultados',
      href: '',
    },
  ];

  return (
    <div className="landing-wrapper">

      {/* 2. CONTENIDO PRINCIPAL: Todo lo vital va dentro de <main> */}
      <main>

        {/* Sección Hero: El primer impacto visual y el H1 */}
        <section id="inicio" className="hero-section" aria-labelledby="hero-title">
          <span className="hero-circle-extra" aria-hidden="true" />
          <h1 id="hero-title">Código que une, Impacto que crece.</h1>
          <p>Unimos colaboradoras y colectivos para construir herramientas que mejoran la vida de las personas.</p>
          <button
            type="button"
            className="cta-button"
            onClick={() => navigate('/elegir-rol')}
          >
            Comenzar ahora
            <ArrowRight size={20} strokeWidth={2} />
          </button>
          <img src={heroLogoImage} alt="Ilustración de colaboración y tecnología" className="hero-image" />
        </section>

        {/* Sección de Características: Separada lógicamente */}
        <section id="caracteristicas" className="features-section" aria-labelledby="features-title">
          <div className="features-heading">
            <span className="features-eyebrow">Impacto colectivo</span>
            <h2 id="features-title">¿Por qué elegir nuestra plataforma?</h2>
          </div>
          <div className="features-grid">
            {features.map(({ number, title, description, icon: Icon, label, href }) => (
              <article className="feature-card" key={number}>
                <div className="feature-card__heading">
                  <span className="feature-card__icon" aria-hidden="true">
                    <Icon size={28} strokeWidth={1.75} />
                  </span>
                  <h3>{title}</h3>
                  <span className="feature-card__number" aria-hidden="true">
                    {number}
                  </span>
                </div>
                <p>{description}</p>
                <a className="feature-card__link" href={href}>
                  {label}
                  <ArrowRight size={20} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

      </main>

      {/* 3. PIE DE PÁGINA: Enlaces secundarios y legales */}
      <footer id="sobre-la-plataforma">
        <p>&copy; 2026 Codigo a Voluntad. Todos los derechos reservados.</p>
      </footer>

    </div>
  );
};

export default LandingPage;

