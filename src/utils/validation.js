/**
 * Form validation utilities for Student Registration & Editing.
 * Demonstrates reusable validation logic separated from UI components.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{10,18}$/;

/**
 * Validates all student form fields and returns an errors object.
 * Also checks against existingStudents to prevent duplicate email addresses.
 *
 * @param {Object} formData - Current controlled form values
 * @param {Array} existingStudents - All students currently in the system
 * @param {string|number|null} currentId - Current student's ID when editing (excluded from duplicate check)
 * @returns {Object} Field-level error messages
 */
export function validateStudentForm(formData, existingStudents = [], currentId = null) {
  const errors = {};

  // Full Name validation
  const fullName = (formData.fullName || '').trim();
  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 3) {
    errors.fullName = 'Full name must be at least 3 characters.';
  } else if (fullName.length > 80) {
    errors.fullName = 'Full name cannot exceed 80 characters.';
  }

  // Email validation + duplicate check
  const email = (formData.email || '').trim().toLowerCase();
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  } else {
    const duplicate = existingStudents.find(
      (student) =>
        student.email.toLowerCase() === email &&
        String(student.id) !== String(currentId)
    );
    if (duplicate) {
      errors.email = `A student with email "${formData.email.trim()}" already exists.`;
    }
  }

  // Phone validation
  const phone = (formData.phone || '').trim();
  const digitsOnly = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (!PHONE_REGEX.test(phone) || digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid phone number (10-15 digits).';
  }

  // Gender validation
  if (!formData.gender) {
    errors.gender = 'Please select a gender.';
  }

  // Department validation
  if (!formData.department) {
    errors.department = 'Please select a department.';
  }

  // Year of Study validation
  if (!formData.yearOfStudy) {
    errors.yearOfStudy = 'Please select a year of study.';
  }

  // Date of Birth validation (student must be at least 15 years old and not in the future)
  if (!formData.dateOfBirth) {
    errors.dateOfBirth = 'Date of birth is required.';
  } else {
    const dob = new Date(formData.dateOfBirth);
    const today = new Date();
    if (Number.isNaN(dob.getTime())) {
      errors.dateOfBirth = 'Please enter a valid date of birth.';
    } else if (dob >= today) {
      errors.dateOfBirth = 'Date of birth cannot be in the future.';
    } else {
      let age = today.getFullYear() - dob.getFullYear();
      const monthDiff = today.getMonth() - dob.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age -= 1;
      }
      if (age < 15) {
        errors.dateOfBirth = 'Student must be at least 15 years old.';
      } else if (age > 100) {
        errors.dateOfBirth = 'Please enter a valid date of birth.';
      }
    }
  }

  // Address validation
  const address = (formData.address || '').trim();
  if (!address) {
    errors.address = 'Address is required.';
  } else if (address.length < 10) {
    errors.address = 'Please enter a complete address (at least 10 characters).';
  }

  // Enrollment Date validation
  if (!formData.enrollmentDate) {
    errors.enrollmentDate = 'Enrollment date is required.';
  } else if (formData.dateOfBirth) {
    const enroll = new Date(formData.enrollmentDate);
    const dob = new Date(formData.dateOfBirth);
    if (enroll <= dob) {
      errors.enrollmentDate = 'Enrollment date must be after date of birth.';
    }
  }

  // Status validation
  if (!formData.status) {
    errors.status = 'Please select a status.';
  }

  return errors;
}
