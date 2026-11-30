import { useId } from 'react';
import Button from '../ui/Button';

export default function InputEditarCredenciales() {
    const ayudaId = useId();

    return (
        <div className="form-field form-field--full">
            <Button variant="secondary" disabled aria-describedby={ayudaId}>
                Cambiar usuario o contraseña
            </Button>
            <p id={ayudaId}>Esta opción todavía no está disponible.</p>
        </div>
    );
}
