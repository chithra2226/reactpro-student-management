/**
 * Helper constants and utility functions used across ReactPro.
 */

export const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Data Science',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Civil Engineering',
  'Business Administration',
];

export const YEARS_OF_STUDY = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
];

export const GENDERS = ['Male', 'Female', 'Other'];

export const STATUSES = ['Active', 'Inactive'];

/**
 * Generates a unique, human-readable Student ID based on existing students.
 * Format: STU-YYYY-NNN (e.g., STU-2026-013)
 */
export function generateStudentId(students = []) {
  const year = new Date().getFullYear();
  const prefix = `STU-${year}-`;

  let maxNum = 0;
  students.forEach((student) => {
    if (student.studentId && student.studentId.startsWith('STU-')) {
      const parts = student.studentId.split('-');
      const num = parseInt(parts[parts.length - 1], 10);
      if (!Number.isNaN(num) && num > maxNum) {
        maxNum = num;
      }
    }
  });

  const nextNum = String(maxNum + 1).padStart(3, '0');
  return `${prefix}${nextNum}`;
}

/**
 * Formats an ISO or YYYY-MM-DD date string into a readable format (e.g., Dec 01, 2026).
 */
export function formatDate(dateString) {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });
}

/**
 * Returns today's date in YYYY-MM-DD format for default input values.
 */
export function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Extracts up to 2 initials from a student's full name for avatar badges.
 */
export function getInitials(fullName = '') {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Safely reads a JSON value from LocalStorage with a fallback default.
 */
export function getFromLocalStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Safely writes a JSON value to LocalStorage.
 */
export function saveToLocalStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

/**
 * Checks whether a student was enrolled within the last 30 days (or current month/recent).
 */
export function isRecentlyAdded(student, days = 45) {
  const refDate = student.enrollmentDate || student.createdAt;
  if (!refDate) return false;
  const parsed = new Date(refDate);
  if (Number.isNaN(parsed.getTime())) return false;
  const now = new Date();
  const diffMs = now.getTime() - parsed.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return diffDays >= -1 && diffDays <= days;
}
