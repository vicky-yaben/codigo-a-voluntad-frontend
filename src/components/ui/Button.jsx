import { Link } from 'react-router';

export default function Button({ to, type = 'button', variant = 'primary', className = '', ...props }) {
  const classes = `ui-button ui-button--${variant} ${className}`.trim();

  return to !== undefined
    ? <Link to={to} className={classes} {...props} />
    : <button type={type} className={classes} {...props} />;
}
