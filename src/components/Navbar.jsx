import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Menu, Bell, UserPlus } from 'lucide-react';
import SearchBar from './SearchBar';
import useStudents from '../hooks/useStudents';
import logo from '../assets/logo.svg';

/**
 * Navbar component (Top Navigation Bar)
 * Contains the application logo, global student search, quick add CTA, and profile section.
 */
export function Navbar({ onToggleSidebar }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { globalSearch, setGlobalSearch, stats } = useStudents();

  const handleGlobalSearchChange = (value) => {
    setGlobalSearch(value);
    // Automatically navigate to the Students directory if typing from another page
    if (value.trim() && location.pathname !== '/students') {
      navigate('/students');
    }
  };

  const handleGlobalSearchSubmit = () => {
    if (location.pathname !== '/students') {
      navigate('/students');
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation menu"
        >
          <Menu size={22} />
        </button>

        <Link to="/" className="topbar-brand">
          <img src={logo} alt="ReactPro Logo" className="brand-logo" />
          <div className="brand-text">
            <span className="brand-name">ReactPro</span>
            <span className="brand-tag">Student MS</span>
          </div>
        </Link>
      </div>

      <div className="topbar-center">
        <SearchBar
          value={globalSearch}
          onChange={handleGlobalSearchChange}
          onSubmit={handleGlobalSearchSubmit}
          placeholder="Quick search students by name, email, or ID..."
          className="topbar-search"
        />
      </div>

      <div className="topbar-right">
        <Link to="/students/add" className="btn btn-primary btn-sm topbar-add-btn">
          <UserPlus size={16} />
          <span>Add Student</span>
        </Link>

        <button
          type="button"
          className="icon-btn topbar-notif-btn"
          title={`${stats.recentlyAddedCount} recently enrolled student(s)`}
          onClick={() => navigate('/students')}
          aria-label="Recent student activity"
        >
          <Bell size={18} />
          {stats.recentlyAddedCount > 0 && (
            <span className="notif-dot" aria-hidden="true" />
          )}
        </button>

        <div className="profile-chip" title="Academic Administrator">
          <div className="profile-avatar">AD</div>
          <div className="profile-info">
            <span className="profile-name">Admin Portal</span>
            <span className="profile-role">Academic Coordinator</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
