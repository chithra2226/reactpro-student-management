import { useState, useMemo, useCallback, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, FilterX, AlertCircle } from 'lucide-react';
import useStudents from '../hooks/useStudents';
import SearchBar from '../components/SearchBar';
import StudentTable from '../components/StudentTable';
import ConfirmDialog from '../components/ConfirmDialog';
import Loader from '../components/Loader';
import { DEPARTMENTS, STATUSES } from '../utils/helpers';

/**
 * Students Directory Page
 * Demonstrates search, multi-filter (department + status), sorting,
 * pagination, and safe delete confirmation.
 */
export function Students() {
  const navigate = useNavigate();
  const {
    students,
    loading,
    submitting,
    error,
    globalSearch,
    setGlobalSearch,
    preferences,
    updatePreferences,
    fetchStudents,
    deleteStudent,
    toggleStudentStatus,
  } = useStudents();

  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [studentToDelete, setStudentToDelete] = useState(null);

  const { sortBy, sortOrder, pageSize } = preferences;

  // Combine search + department filter + status filter + sorting using useMemo
  const filteredAndSortedStudents = useMemo(() => {
    const query = globalSearch.trim().toLowerCase();

    const filtered = students.filter((student) => {
      const matchesSearch =
        !query ||
        student.fullName.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        (student.studentId && student.studentId.toLowerCase().includes(query));

      const matchesDepartment =
        departmentFilter === 'All' || student.department === departmentFilter;

      const matchesStatus =
        statusFilter === 'All' || student.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });

    return [...filtered].sort((a, b) => {
      let valA = a[sortBy] ?? '';
      let valB = b[sortBy] ?? '';

      if (sortBy === 'enrollmentDate' || sortBy === 'createdAt') {
        valA = new Date(valA || 0).getTime();
        valB = new Date(valB || 0).getTime();
      } else {
        valA = String(valA).toLowerCase();
        valB = String(valB).toLowerCase();
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [students, globalSearch, departmentFilter, statusFilter, sortBy, sortOrder]);

  // Pagination calculations
  const totalItems = filteredAndSortedStudents.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  // Clamp currentPage whenever filter results shrink
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAndSortedStudents.slice(start, start + pageSize);
  }, [filteredAndSortedStudents, currentPage, pageSize]);

  const hasActiveFilters =
    Boolean(globalSearch.trim()) ||
    departmentFilter !== 'All' ||
    statusFilter !== 'All';

  const handleSort = useCallback(
    (field) => {
      if (sortBy === field) {
        updatePreferences({ sortOrder: sortOrder === 'asc' ? 'desc' : 'asc' });
      } else {
        updatePreferences({ sortBy: field, sortOrder: 'asc' });
      }
      setCurrentPage(1);
    },
    [sortBy, sortOrder, updatePreferences]
  );

  const handleResetFilters = useCallback(() => {
    setGlobalSearch('');
    setDepartmentFilter('All');
    setStatusFilter('All');
    setCurrentPage(1);
  }, [setGlobalSearch]);

  const handlePageSizeChange = useCallback(
    (newSize) => {
      updatePreferences({ pageSize: newSize });
      setCurrentPage(1);
    },
    [updatePreferences]
  );

  const handleView = useCallback(
    (id) => navigate(`/students/${id}`),
    [navigate]
  );

  const handleEdit = useCallback(
    (id) => navigate(`/students/${id}/edit`),
    [navigate]
  );

  const handleConfirmDelete = async () => {
    if (!studentToDelete) return;
    try {
      await deleteStudent(studentToDelete);
      setStudentToDelete(null);
    } catch {
      // Error toast is handled inside StudentContext
    }
  };

  if (loading) {
    return <Loader message="Loading student directory..." />;
  }

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Students Directory</h1>
          <p className="page-subtitle">
            Manage all student records ({totalItems} matching
            {totalItems !== students.length ? ` of ${students.length} total` : ''})
          </p>
        </div>

        <Link to="/students/add" className="btn btn-primary">
          <UserPlus size={16} />
          <span>Add New Student</span>
        </Link>
      </div>

      {/* API Error Banner */}
      {error && (
        <div className="alert-banner alert-banner--error" role="alert">
          <div className="alert-banner-content">
            <AlertCircle size={20} />
            <span>{error}</span>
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

      {/* Search & Filters Toolbar */}
      <div className="card filters-card">
        <div className="filters-grid">
          <SearchBar
            value={globalSearch}
            onChange={(value) => {
              setGlobalSearch(value);
              setCurrentPage(1);
            }}
            placeholder="Search by student name, email, or ID..."
          />

          <div className="filter-controls">
            <select
              className="form-select filter-select"
              value={departmentFilter}
              onChange={(e) => {
                setDepartmentFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by department"
            >
              <option value="All">All Departments</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>

            <select
              className="form-select filter-select"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by status"
            >
              <option value="All">All Statuses</option>
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleResetFilters}
                title="Clear all active filters"
              >
                <FilterX size={16} />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Student Records Table */}
      <StudentTable
        students={paginatedStudents}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSort={handleSort}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={setStudentToDelete}
        onToggleStatus={toggleStudentStatus}
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={handlePageSizeChange}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={Boolean(studentToDelete)}
        title="Delete Student Record"
        message={
          studentToDelete
            ? `Are you sure you want to permanently remove ${studentToDelete.fullName} (${studentToDelete.studentId})? This action cannot be undone.`
            : ''
        }
        confirmText="Yes, Delete"
        loading={submitting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setStudentToDelete(null)}
      />
    </div>
  );
}

export default Students;
