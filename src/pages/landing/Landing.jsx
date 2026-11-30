import Button from '../../components/ui/Button';
import './Landing.css';
import heroLogoImage from '/logo-hero.png';
import { ArrowRight, Globe, UserRoundCheck, UsersRound, Sprout } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      number: '01',
      title: 'Aportá tu talento',
      description: 'Elegí una causa social que te movilice y sumá tus habilidades en desarrollo, diseño o gestión para transformar realidades.',
      icon: UserRoundCheck,
    },
    {
      number: '02',
      title: 'Impulsá tu colectivo',
      description: 'Publicá tus iniciativas y armá el equipo multidisciplinario que tu organización necesita para escalar su impacto.',
      icon: UsersRound,
    },
    {
      number: '03',
      title: 'Crecé en comunidad',
      description: 'Aprendé trabajando en proyectos reales junto a mentores y pares mientras construís un portfolio con propósito.',
      icon: Sprout,
    },
    {
      number: '04',
      title: 'Generá impacto real',
      description: 'Cada línea de código y cada diseño se convierten en herramientas abiertas que mejoran la vida de las personas.',
      icon: Globe,
    },
  ];

  return (
    <div className="landing-wrapper">

      <main>

        <section id="inicio" className="hero-section" aria-labelledby="hero-title">
          <span className="hero-circle-extra" aria-hidden="true" />
          <h1 id="hero-title">Código que une, Impacto que crece.</h1>
          <p>Unimos colaboradoras y colectivos para construir herramientas que mejoran la vida de las personas.</p>
          <Button
            variant="secondary"
            className="cta-button"
            to="/elegir-rol"
          >
            Comenzar ahora
            <ArrowRight size={20} strokeWidth={2} />
          </Button>
          <img src={heroLogoImage} alt="Ilustración de colaboración y tecnología" className="hero-image" />
        </section>

        <section id="caracteristicas" className="features-section" aria-labelledby="features-title">
          <div className="features-heading">
            <span className="features-eyebrow">Impacto colectivo</span>
            <h2 id="features-title">¿Por qué elegir nuestra plataforma?</h2>
          </div>
          <div className="features-grid">
            {features.map(({ number, title, description, icon: Icon }) => (
              <article className="panel feature-card" key={number}>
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
              </article>
            ))}
          </div>
        </section>

      </main>

      <footer id="sobre-la-plataforma">
        <p>&copy; 2026 Codigo a Voluntad. Todos los derechos reservados.</p>
      </footer>

    </div>
  );
};

export default LandingPage;
