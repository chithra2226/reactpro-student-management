import {
  createContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import studentService from '../services/studentService';
import {
  getFromLocalStorage,
  saveToLocalStorage,
  isRecentlyAdded,
} from '../utils/helpers';

/**
 * StudentContext
 * Centralizes student state, REST API CRUD actions, computed dashboard statistics,
 * toast notifications, and persisted UI preferences across the application.
 */
export const StudentContext = createContext(null);

const PREFS_STORAGE_KEY = 'reactpro_table_preferences';

const DEFAULT_PREFS = {
  pageSize: 6,
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

export function StudentProvider({ children }) {
  // Core server-backed state
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Global search string shared between Top Navbar and Students directory
  const [globalSearch, setGlobalSearch] = useState('');

  // Toast notification queue
  const [toasts, setToasts] = useState([]);

  // User table preferences persisted in LocalStorage
  const [preferences, setPreferences] = useState(() =>
    getFromLocalStorage(PREFS_STORAGE_KEY, DEFAULT_PREFS)
  );

  // Sync preferences to LocalStorage whenever they change
  useEffect(() => {
    saveToLocalStorage(PREFS_STORAGE_KEY, preferences);
  }, [preferences]);

  const updatePreferences = useCallback((updates) => {
    setPreferences((prev) => ({ ...prev, ...updates }));
  }, []);

  // Dismiss a toast notification by id
  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  // Display a toast notification and auto-remove it after 4 seconds
  const showToast = useCallback(
    (message, type = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        dismissToast(id);
      }, 4000);
    },
    [dismissToast]
  );

  // READ: Fetch all students from JSON Server
  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await studentService.getAllStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Unable to load students.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Load initial student data on mount
  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // CREATE: Add a new student via POST /students
  const addStudent = useCallback(
    async (studentData) => {
      setSubmitting(true);
      try {
        const created = await studentService.createStudent(studentData);
        setStudents((prev) => [created, ...prev]);
        showToast(`${created.fullName} has been registered successfully!`, 'success');
        return created;
      } catch (err) {
        showToast(err.message || 'Failed to add student.', 'error');
        throw err;
      } finally {
        setSubmitting(false);
      }
    },
    [showToast]
  );

  // UPDATE: Update an existing student via PUT /students/:id
  const updateStudent = useCallback(
    async (id, studentData) => {
      setSubmitting(true);
      try {
        const updated = await studentService.updateStudent(id, studentData);
        setStudents((prev) =>
          prev.map((student) =>
            String(student.id) === String(id) ? updated : student
          )
        );
        showToast(`${updated.fullName}'s profile has been updated!`, 'success');
        return updated;
      } catch (err) {
        showToast(err.message || 'Failed to update student.', 'error');
        throw err;
      } finally {
        setSubmitting(false);
      }
    },
    [showToast]
  );

  // PATCH: Toggle Active/Inactive status directly via PATCH /students/:id
  const toggleStudentStatus = useCallback(
    async (student) => {
      const nextStatus = student.status === 'Active' ? 'Inactive' : 'Active';
      try {
        const updated = await studentService.patchStudent(student.id, {
          status: nextStatus,
        });
        setStudents((prev) =>
          prev.map((item) =>
            String(item.id) === String(student.id) ? updated : item
          )
        );
        showToast(
          `${student.fullName} marked as ${nextStatus}.`,
          nextStatus === 'Active' ? 'success' : 'info'
        );
        return updated;
      } catch (err) {
        showToast(err.message || 'Failed to update status.', 'error');
        throw err;
      }
    },
    [showToast]
  );

  // DELETE: Remove a student via DELETE /students/:id
  const deleteStudent = useCallback(
    async (student) => {
      setSubmitting(true);
      try {
        await studentService.deleteStudent(student.id);
        setStudents((prev) =>
          prev.filter((item) => String(item.id) !== String(student.id))
        );
        showToast(`${student.fullName} has been removed.`, 'success');
        return true;
      } catch (err) {
        showToast(err.message || 'Failed to delete student.', 'error');
        throw err;
      } finally {
        setSubmitting(false);
      }
    },
    [showToast]
  );

  // Derived Dashboard Statistics computed efficiently with useMemo
  const stats = useMemo(() => {
    const totalStudents = students.length;
    const activeStudents = students.filter((s) => s.status === 'Active').length;
    const inactiveStudents = totalStudents - activeStudents;
    const recentlyAddedList = students.filter((s) => isRecentlyAdded(s, 45));

    // Department distribution for dashboard analytics
    const departmentCounts = students.reduce((acc, student) => {
      const dept = student.department || 'Other';
      acc[dept] = (acc[dept] || 0) + 1;
      return acc;
    }, {});

    const departmentBreakdown = Object.entries(departmentCounts)
      .map(([name, count]) => ({
        name,
        count,
        percentage: totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);

    // Recent student records sorted newest first
    const recentStudents = [...students]
      .sort((a, b) => {
        const dateA = new Date(a.createdAt || a.enrollmentDate || 0).getTime();
        const dateB = new Date(b.createdAt || b.enrollmentDate || 0).getTime();
        return dateB - dateA;
      })
      .slice(0, 5);

    return {
      totalStudents,
      activeStudents,
      inactiveStudents,
      recentlyAddedCount: recentlyAddedList.length,
      departmentBreakdown,
      recentStudents,
      activeRate:
        totalStudents > 0 ? Math.round((activeStudents / totalStudents) * 100) : 0,
    };
  }, [students]);

  const contextValue = useMemo(
    () => ({
      students,
      loading,
      submitting,
      error,
      stats,
      toasts,
      globalSearch,
      preferences,
      setGlobalSearch,
      updatePreferences,
      fetchStudents,
      addStudent,
      updateStudent,
      toggleStudentStatus,
      deleteStudent,
      showToast,
      dismissToast,
    }),
    [
      students,
      loading,
      submitting,
      error,
      stats,
      toasts,
      globalSearch,
      preferences,
      updatePreferences,
      fetchStudents,
      addStudent,
      updateStudent,
      toggleStudentStatus,
      deleteStudent,
      showToast,
      dismissToast,
    ]
  );

  return (
    <StudentContext.Provider value={contextValue}>
      {children}
    </StudentContext.Provider>
  );
}
