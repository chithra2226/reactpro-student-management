import { useState, useEffect, useRef } from 'react';
import { Save, RotateCcw, ArrowLeft, BadgeCheck } from 'lucide-react';
import {
  DEPARTMENTS,
  YEARS_OF_STUDY,
  GENDERS,
  STATUSES,
  getTodayDate,
} from '../utils/helpers';
import { validateStudentForm } from '../utils/validation';

/**
 * Reusable StudentForm component
 * Shared by AddStudent and EditStudent pages.
 * Demonstrates controlled inputs, form validation, useRef focus, and reusable props.
 */
export function StudentForm({
  initialData = null,
  generatedStudentId = '',
  existingStudents = [],
  onSubmit,
  onCancel,
  submitting = false,
  isEdit = false,
}) {
  const fullNameRef = useRef(null);

  const buildInitialState = () => ({
    studentId: initialData?.studentId || generatedStudentId || '',
    fullName: initialData?.fullName || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    gender: initialData?.gender || '',
    department: initialData?.department || '',
    yearOfStudy: initialData?.yearOfStudy || '',
    dateOfBirth: initialData?.dateOfBirth || '',
    address: initialData?.address || '',
    enrollmentDate: initialData?.enrollmentDate || getTodayDate(),
    status: initialData?.status || 'Active',
  });

  const [formData, setFormData] = useState(buildInitialState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Keep form synced when initialData or generatedStudentId updates
  useEffect(() => {
    setFormData(buildInitialState());
    setErrors({});
    setTouched({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialData?.id, generatedStudentId]);

  // Focus Full Name input when form mounts
  useEffect(() => {
    fullNameRef.current?.focus();
  }, []);

  const currentId = initialData?.id ?? null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    const updatedData = { ...formData, [name]: value };
    setFormData(updatedData);

    // Re-validate field live once user has interacted with it
    if (touched[name]) {
      const validationErrors = validateStudentForm(
        updatedData,
        existingStudents,
        currentId
      );
      setErrors((prev) => ({
        ...prev,
        [name]: validationErrors[name],
      }));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const validationErrors = validateStudentForm(
      formData,
      existingStudents,
      currentId
    );
    setErrors((prev) => ({
      ...prev,
      [name]: validationErrors[name],
    }));
  };

  const handleReset = () => {
    setFormData(buildInitialState());
    setErrors({});
    setTouched({});
    fullNameRef.current?.focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Mark all fields as touched so every validation message shows
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const validationErrors = validateStudentForm(
      formData,
      existingStudents,
      currentId
    );
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const cleanedPayload = {
      ...initialData,
      studentId: formData.studentId,
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      gender: formData.gender,
      department: formData.department,
      yearOfStudy: formData.yearOfStudy,
      dateOfBirth: formData.dateOfBirth,
      address: formData.address.trim(),
      enrollmentDate: formData.enrollmentDate,
      status: formData.status,
    };

    await onSubmit(cleanedPayload);
  };

  return (
    <form className="student-form card" onSubmit={handleSubmit} noValidate>
      {/* Form Header with Auto-Generated Student ID Badge */}
      <div className="form-header-banner">
        <div>
          <h2 className="form-section-heading">
            {isEdit ? 'Update Student Information' : 'Student Registration Details'}
          </h2>
          <p className="form-section-subtext">
            Fields marked with <span className="required-star">*</span> are required.
          </p>
        </div>

        <div className="student-id-pill" title="Automatically generated Student ID">
          <BadgeCheck size={16} />
          <span>ID: {formData.studentId || 'Auto-generated'}</span>
        </div>
      </div>

      {/* Section 1: Identity & Contact */}
      <div className="form-group-block">
        <h3 className="form-block-title">1. Personal & Contact Information</h3>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="studentId" className="form-label">
              Student ID (Auto-generated)
            </label>
            <input
              id="studentId"
              name="studentId"
              type="text"
              className="form-input form-input--readonly"
              value={formData.studentId}
              readOnly
              aria-readonly="true"
            />
          </div>

          <div className="form-field">
            <label htmlFor="fullName" className="form-label">
              Full Name <span className="required-star">*</span>
            </label>
            <input
              ref={fullNameRef}
              id="fullName"
              name="fullName"
              type="text"
              className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
              placeholder="e.g., Aarav Sharma"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.fullName && (
              <span className="form-error">{errors.fullName}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="email" className="form-label">
              Email Address <span className="required-star">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className={`form-input ${errors.email ? 'form-input--error' : ''}`}
              placeholder="e.g., aarav.sharma@reactpro.edu"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="phone" className="form-label">
              Phone Number <span className="required-star">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
              placeholder="e.g., +91 98765 43210"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.phone && <span className="form-error">{errors.phone}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="gender" className="form-label">
              Gender <span className="required-star">*</span>
            </label>
            <select
              id="gender"
              name="gender"
              className={`form-select ${errors.gender ? 'form-input--error' : ''}`}
              value={formData.gender}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="">Select gender</option>
              {GENDERS.map((gender) => (
                <option key={gender} value={gender}>
                  {gender}
                </option>
              ))}
            </select>
            {errors.gender && <span className="form-error">{errors.gender}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="dateOfBirth" className="form-label">
              Date of Birth <span className="required-star">*</span>
            </label>
            <input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              className={`form-input ${errors.dateOfBirth ? 'form-input--error' : ''}`}
              value={formData.dateOfBirth}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.dateOfBirth && (
              <span className="form-error">{errors.dateOfBirth}</span>
            )}
          </div>
        </div>
      </div>

      {/* Section 2: Academic Information */}
      <div className="form-group-block">
        <h3 className="form-block-title">2. Academic & Enrollment Details</h3>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="department" className="form-label">
              Department <span className="required-star">*</span>
            </label>
            <select
              id="department"
              name="department"
              className={`form-select ${errors.department ? 'form-input--error' : ''}`}
              value={formData.department}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && (
              <span className="form-error">{errors.department}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="yearOfStudy" className="form-label">
              Year of Study <span className="required-star">*</span>
            </label>
            <select
              id="yearOfStudy"
              name="yearOfStudy"
              className={`form-select ${errors.yearOfStudy ? 'form-input--error' : ''}`}
              value={formData.yearOfStudy}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="">Select year</option>
              {YEARS_OF_STUDY.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            {errors.yearOfStudy && (
              <span className="form-error">{errors.yearOfStudy}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="enrollmentDate" className="form-label">
              Enrollment Date <span className="required-star">*</span>
            </label>
            <input
              id="enrollmentDate"
              name="enrollmentDate"
              type="date"
              className={`form-input ${errors.enrollmentDate ? 'form-input--error' : ''}`}
              value={formData.enrollmentDate}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.enrollmentDate && (
              <span className="form-error">{errors.enrollmentDate}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="status" className="form-label">
              Enrollment Status <span className="required-star">*</span>
            </label>
            <select
              id="status"
              name="status"
              className={`form-select ${errors.status ? 'form-input--error' : ''}`}
              value={formData.status}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            {errors.status && <span className="form-error">{errors.status}</span>}
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="address" className="form-label">
              Residential Address <span className="required-star">*</span>
            </label>
            <textarea
              id="address"
              name="address"
              rows={3}
              className={`form-textarea ${errors.address ? 'form-input--error' : ''}`}
              placeholder="House/Flat No, Street, City, State, Postal Code"
              value={formData.address}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.address && (
              <span className="form-error">{errors.address}</span>
            )}
          </div>
        </div>
      </div>

      {/* Form Footer Actions */}
      <div className="form-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={submitting}
        >
          <ArrowLeft size={16} />
          <span>Cancel</span>
        </button>

        <div className="form-actions-right">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleReset}
            disabled={submitting}
          >
            <RotateCcw size={16} />
            <span>Reset</span>
          </button>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            <Save size={16} />
            <span>
              {submitting
                ? isEdit
                  ? 'Saving Changes...'
                  : 'Registering...'
                : isEdit
                ? 'Save Changes'
                : 'Register Student'}
            </span>
          </button>
        </div>
      </div>
    </form>
  );
}

export default StudentForm;
