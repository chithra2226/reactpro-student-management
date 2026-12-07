import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Info,
  X,
  GraduationCap,
} from 'lucide-react';
import useStudents from '../hooks/useStudents';

/**
 * Sidebar component
 * Responsive navigation drawer using React Router's NavLink for active route styling.
 */
export function Sidebar({ isOpen, onClose }) {
  const { stats } = useStudents();

  const navItems = [
    {
      to: '/',
      label: 'Dashboard',
      icon: LayoutDashboard,
      end: true,
    },
    {
      to: '/students',
      label: 'Students',
      icon: Users,
      badge: stats.totalStudents,
    },
    {
      to: '/students/add',
      label: 'Add Student',
      icon: UserPlus,
    },
    {
      to: '/about',
      label: 'About Project',
      icon: Info,
    },
  ];

  return (
    <>
      {/* Mobile backdrop overlay */}
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}
        aria-label="Main navigation"
      >
        <div className="sidebar-mobile-header">
          <span className="sidebar-mobile-title">Navigation</span>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-section-label">Main Menu</p>
          <nav className="sidebar-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`
                  }
                >
                  <span className="sidebar-link-content">
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className="sidebar-badge">{item.badge}</span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-summary-card">
            <div className="sidebar-summary-icon">
              <GraduationCap size={20} />
            </div>
            <div>
              <p className="sidebar-summary-title">Active Rate</p>
              <p className="sidebar-summary-value">
                {stats.activeRate}% ({stats.activeStudents}/{stats.totalStudents})
              </p>
            </div>
          </div>
          <p className="sidebar-version">ReactPro v1.0 • Internship CRUD</p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
