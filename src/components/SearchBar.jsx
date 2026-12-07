import { useRef } from 'react';
import { Search, X } from 'lucide-react';

/**
 * Reusable SearchBar component
 * Controlled input that uses useRef to restore focus when cleared.
 */
export function SearchBar({
  value,
  onChange,
  placeholder = 'Search by name, email, or student ID...',
  onSubmit,
  className = '',
}) {
  const inputRef = useRef(null);

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(value);
    }
  };

  return (
    <form className={`search-bar ${className}`} onSubmit={handleSubmit} role="search">
      <Search size={17} className="search-bar-icon" aria-hidden="true" />
      <input
        ref={inputRef}
        type="text"
        className="search-bar-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {value && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={handleClear}
          aria-label="Clear search"
        >
          <X size={15} />
        </button>
      )}
    </form>
  );
}

export default SearchBar;
