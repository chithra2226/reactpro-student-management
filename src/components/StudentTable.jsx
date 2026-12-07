import {
  Eye,
  Pencil,
  Trash2,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Users,
} from 'lucide-react';
import { formatDate, getInitials } from '../utils/helpers';

/**
 * StudentTable component
 * Displays student records with sorting, status toggling, action buttons,
 * empty states, and pagination controls.
 */
export function StudentTable({
  students,
  sortBy,
  sortOrder,
  onSort,
  onView,
  onEdit,
  onDelete,
  onToggleStatus,
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  hasActiveFilters,
  onResetFilters,
}) {
  const renderSortIcon = (field) => {
    if (sortBy !== field) {
      return <ArrowUpDown size={14} className="sort-icon sort-icon--idle" />;
    }
    return sortOrder === 'asc' ? (
      <ArrowUp size={14} className="sort-icon sort-icon--active" />
    ) : (
      <ArrowDown size={14} className="sort-icon sort-icon--active" />
    );
  };

  // Empty state UI when no records match
  if (!students.length) {
    return (
      <div className="empty-state card">
        <div className="empty-state-icon">
          <Users size={34} />
        </div>
        <h3 className="empty-state-title">
          {hasActiveFilters ? 'No matching students found' : 'No students registered yet'}
        </h3>
        <p className="empty-state-text">
          {hasActiveFilters
            ? 'Try adjusting your search query, department filter, or status filter.'
            : 'Get started by adding your first student record to the system.'}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onResetFilters}
          >
            Clear All Filters
          </button>
        )}
      </div>
    );
  }

  const startIndex = (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="card table-card">
      <div className="table-responsive">
        <table className="student-table">
          <thead>
            <tr>
              <th>
                <button
                  type="button"
                  className="sort-btn"
                  onClick={() => onSort('studentId')}
                >
                  <span>Student ID</span>
                  {renderSortIcon('studentId')}
                </button>
              </th>
              <th>
                <button
                  type="button"
                  className="sort-btn"
                  onClick={() => onSort('fullName')}
                >
                  <span>Student</span>
                  {renderSortIcon('fullName')}
                </button>
              </th>
              <th>
                <button
                  type="button"
                  className="sort-btn"
                  onClick={() => onSort('department')}
                >
                  <span>Department</span>
                  {renderSortIcon('department')}
                </button>
              </th>
              <th>Year</th>
              <th>
                <button
                  type="button"
                  className="sort-btn"
                  onClick={() => onSort('enrollmentDate')}
                >
                  <span>Enrolled</span>
                  {renderSortIcon('enrollmentDate')}
                </button>
              </th>
              <th>
                <button
                  type="button"
                  className="sort-btn"
                  onClick={() => onSort('status')}
                >
                  <span>Status</span>
                  {renderSortIcon('status')}
                </button>
              </th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>
                  <span className="id-badge">{student.studentId}</span>
                </td>

                <td>
                  <div className="student-cell">
                    <div className="student-avatar">
                      {getInitials(student.fullName)}
                    </div>
                    <div className="student-cell-info">
                      <button
                        type="button"
                        className="student-name-link"
                        onClick={() => onView(student.id)}
                      >
                        {student.fullName}
                      </button>
                      <span className="student-email">{student.email}</span>
                    </div>
                  </div>
                </td>

                <td>
                  <span className="dept-text">{student.department}</span>
                </td>

                <td>
                  <span className="year-pill">{student.yearOfStudy}</span>
                </td>

                <td className="date-cell">{formatDate(student.enrollmentDate)}</td>

                <td>
                  <button
                    type="button"
                    className={`status-badge status-badge--${student.status.toLowerCase()}`}
                    onClick={() => onToggleStatus(student)}
                    title="Click to toggle status"
                  >
                    <span className="status-dot" />
                    <span>{student.status}</span>
                  </button>
                </td>

                <td>
                  <div className="action-buttons">
                    <button
                      type="button"
                      className="action-btn action-btn--view"
                      onClick={() => onView(student.id)}
                      title="View details"
                      aria-label={`View ${student.fullName}`}
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      type="button"
                      className="action-btn action-btn--edit"
                      onClick={() => onEdit(student.id)}
                      title="Edit student"
                      aria-label={`Edit ${student.fullName}`}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      className="action-btn action-btn--delete"
                      onClick={() => onDelete(student)}
                      title="Delete student"
                      aria-label={`Delete ${student.fullName}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="table-footer">
        <div className="table-footer-info">
          <span>
            Showing <strong>{startIndex}</strong>–<strong>{endIndex}</strong> of{' '}
            <strong>{totalItems}</strong> students
          </span>

          <label className="page-size-control">
            <span>Rows:</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              aria-label="Rows per page"
            >
              <option value={5}>5</option>
              <option value={6}>6</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </label>
        </div>

        <div className="pagination-controls" aria-label="Pagination">
          <button
            type="button"
            className="page-btn"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                type="button"
                className={`page-btn ${page === currentPage ? 'page-btn--active' : ''}`}
                onClick={() => onPageChange(page)}
              >
                {page}
              </button>
            )
          )}

          <button
            type="button"
            className="page-btn"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudentTable;
