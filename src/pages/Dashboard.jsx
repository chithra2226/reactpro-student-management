import { Link, useNavigate } from 'react-router-dom';
import {
  Users,
  UserCheck,
  UserX,
  UserPlus,
  Clock,
  ArrowRight,
  RefreshCw,
  AlertCircle,
  Eye,
} from 'lucide-react';
import useStudents from '../hooks/useStudents';
import StatCard from '../components/StatCard';
import Loader from '../components/Loader';
import { formatDate, getInitials } from '../utils/helpers';

/**
 * Dashboard Page
 * Displays real-time student statistics, department distribution,
 * and recently added student records.
 */
export function Dashboard() {
  const navigate = useNavigate();
  const { stats, loading, error, fetchStudents } = useStudents();

  if (loading) {
    return <Loader message="Loading dashboard statistics..." />;
  }

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">
            Real-time snapshot of student enrollments, status metrics, and recent records.
          </p>
        </div>

        <div className="page-header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={fetchStudents}
            title="Refresh statistics"
          >
            <RefreshCw size={16} />
            <span>Refresh</span>
          </button>
          <Link to="/students/add" className="btn btn-primary">
            <UserPlus size={16} />
            <span>Register Student</span>
          </Link>
        </div>
      </div>

      {/* API Error Alert */}
      {error && (
        <div className="alert-banner alert-banner--error" role="alert">
          <div className="alert-banner-content">
            <AlertCircle size={20} />
            <div>
              <strong>Connection Error:</strong> {error}
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={fetchStudents}
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistic Cards Grid */}
      <section className="stats-grid" aria-label="Student statistics">
        <StatCard
          title="Total Students"
          value={stats.totalStudents}
          icon={Users}
          variant="indigo"
          trend="All Records"
          subtitle="Registered in database"
        />
        <StatCard
          title="Active Students"
          value={stats.activeStudents}
          icon={UserCheck}
          variant="emerald"
          trend={`${stats.activeRate}%`}
          subtitle="Currently enrolled"
        />
        <StatCard
          title="Inactive Students"
          value={stats.inactiveStudents}
          icon={UserX}
          variant="amber"
          trend={
            stats.totalStudents > 0
              ? `${100 - stats.activeRate}%`
              : '0%'
          }
          subtitle="Paused or graduated"
        />
        <StatCard
          title="Recently Added"
          value={stats.recentlyAddedCount}
          icon={Clock}
          variant="blue"
          trend="Last 45 days"
          subtitle="New enrollments"
        />
      </section>

      {/* Main Dashboard Content Grid */}
      <div className="dashboard-grid">
        {/* Recent Students Table Card */}
        <section className="card dashboard-card dashboard-card--wide">
          <div className="card-header">
            <div>
              <h2 className="card-title">Recent Student Records</h2>
              <p className="card-subtitle">
                Latest student registrations synced with REST API
              </p>
            </div>
            <Link to="/students" className="link-btn">
              <span>View all</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {stats.recentStudents.length === 0 ? (
            <div className="empty-mini">
              <p>No student records found. Add a student to get started.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="student-table student-table--compact">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Department</th>
                    <th>Enrolled</th>
                    <th>Status</th>
                    <th className="text-right">View</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentStudents.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <div className="student-cell">
                          <div className="student-avatar student-avatar--sm">
                            {getInitials(student.fullName)}
                          </div>
                          <div className="student-cell-info">
                            <span className="student-name-text">
                              {student.fullName}
                            </span>
                            <span className="student-email">{student.studentId}</span>
                          </div>
                        </div>
                      </td>
                      <td className="dept-text">{student.department}</td>
                      <td className="date-cell">
                        {formatDate(student.enrollmentDate)}
                      </td>
                      <td>
                        <span
                          className={`status-badge status-badge--static status-badge--${student.status.toLowerCase()}`}
                        >
                          <span className="status-dot" />
                          <span>{student.status}</span>
                        </span>
                      </td>
                      <td className="text-right">
                        <button
                          type="button"
                          className="action-btn action-btn--view"
                          onClick={() => navigate(`/students/${student.id}`)}
                          title="View student profile"
                          aria-label={`View ${student.fullName}`}
                        >
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Department Distribution Analytics Card */}
        <section className="card dashboard-card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Department Breakdown</h2>
              <p className="card-subtitle">Enrollment share by academic branch</p>
            </div>
          </div>

          {stats.departmentBreakdown.length === 0 ? (
            <div className="empty-mini">
              <p>Department metrics will appear once students are added.</p>
            </div>
          ) : (
            <div className="dept-bars">
              {stats.departmentBreakdown.map((dept) => (
                <div key={dept.name} className="dept-bar-item">
                  <div className="dept-bar-meta">
                    <span className="dept-bar-name">{dept.name}</span>
                    <span className="dept-bar-count">
                      {dept.count} ({dept.percentage}%)
                    </span>
                  </div>
                  <div className="dept-bar-track">
                    <div
                      className="dept-bar-fill"
                      style={{ width: `${dept.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
