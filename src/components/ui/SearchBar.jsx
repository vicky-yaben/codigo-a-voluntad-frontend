import { useId } from 'react';
import { Search } from 'lucide-react';
import Input from './Input';

export default function SearchBar({ id, label, className = '', ...props }) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className={`ui-search ${className}`.trim()}>
      <label htmlFor={inputId} className="sr-only">{label}</label>
      <Search size={18} aria-hidden="true" />
      <Input {...props} id={inputId} type="search" />
    </div>
  );
}
