import Button from '../components/ui/Button';
import './NotFoundPage.css'

export default function NotFoundPage() {
  return (
    <main className="not-found" aria-labelledby="not-found-title">
      <p className="not-found__code">404</p>
      <h1 id="not-found-title">No encontramos esta página</h1>
      <p>La dirección no existe o esta sección todavía no está disponible.</p>
      <Button to="/">Volver al inicio</Button>
    </main>
  )
}
