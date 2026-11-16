export default function Select({ className = '', ...props }) {
  return <select className={`ui-control ${className}`.trim()} {...props} />;
}
