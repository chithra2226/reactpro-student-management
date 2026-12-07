import { useContext } from 'react';
import { StudentContext } from '../context/StudentContext';

/**
 * Custom Hook: useStudents
 * Provides clean, type-safe-like access to StudentContext across any component,
 * ensuring the component is properly wrapped inside <StudentProvider>.
 */
export function useStudents() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error('useStudents must be used within a StudentProvider');
  }

  return context;
}

export default useStudents;
