import { Loader2 } from 'lucide-react';

/**
 * Reusable Loader component
 * Renders either a centered full-area spinner or a compact inline spinner.
 */
export function Loader({ message = 'Loading data...', inline = false }) {
  if (inline) {
    return (
      <span className="inline-loader" role="status" aria-live="polite">
        <Loader2 size={16} className="spin" />
        <span>{message}</span>
      </span>
    );
  }

  return (
    <div className="loader-container" role="status" aria-live="polite">
      <div className="loader-ring">
        <Loader2 size={34} className="spin" />
      </div>
      <p className="loader-text">{message}</p>
    </div>
  );
}

export default Loader;
