export default function Textarea({ className = '', ...props }) {
  return <textarea className={`ui-control ui-textarea ${className}`.trim()} {...props} />;
}
