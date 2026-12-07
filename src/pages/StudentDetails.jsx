import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Mail,
  Phone,
  MapPin,
  Calendar,
  BookOpen,
  User,
  Award,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import useStudents from '../hooks/useStudents';
import studentService from '../services/studentService';
import Loader from '../components/Loader';
import ConfirmDialog from '../components/ConfirmDialog';
import { formatDate, getInitials } from '../utils/helpers';

/**
 * StudentDetails Page (Single Record Read View)
 * Fetches complete student details via GET /students/:id and allows
 * quick status toggle, edit navigation, or confirmed deletion.
 */
export function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { deleteStudent, toggleStudentStatus, submitting } = useStudents();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadStudent() {
      setLoading(true);
      setError(null);
      try {
        const data = await studentService.getStudentById(id);
        if (active) {
          setStudent(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Failed to load student details.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadStudent();
    return () => {
      active = false;
    };
  }, [id]);

  const handleToggleStatus = async () => {
    if (!student) return;
    try {
      const updated = await toggleStudentStatus(student);
      setStudent(updated);
    } catch {
      // Error toast handled in StudentContext
    }
  };

  const handleDelete = async () => {
    if (!student) return;
    try {
      await deleteStudent(student);
      setConfirmOpen(false);
      navigate('/students');
    } catch {
      // Error toast handled in StudentContext
    }
  };

  if (loading) {
    return <Loader message="Fetching student details..." />;
  }

  if (error || !student) {
    return (
      <div className="page-container">
        <div className="card error-state">
          <AlertCircle size={36} className="error-state-icon" />
          <h2>Unable to Load Student</h2>
          <p>{error || 'Student record could not be found.'}</p>
          <Link to="/students" className="btn btn-primary">
            <ArrowLeft size={16} />
            <span>Back to Students</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Top Action Bar */}
      <div className="page-header">
        <Link to="/students" className="btn btn-secondary">
          <ArrowLeft size={16} />
          <span>Back to Directory</span>
        </Link>

        <div className="page-header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleToggleStatus}
          >
            <RefreshCw size={16} />
            <span>
              Mark as {student.status === 'Active' ? 'Inactive' : 'Active'}
            </span>
          </button>
          <Link to={`/students/${student.id}/edit`} className="btn btn-primary">
            <Pencil size={16} />
            <span>Edit Student</span>
          </Link>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => setConfirmOpen(true)}
          >
            <Trash2 size={16} />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* Profile Hero Card */}
      <div className="card details-hero">
        <div className="details-hero-main">
          <div className="details-avatar">{getInitials(student.fullName)}</div>
          <div>
            <div className="details-badges">
              <span className="id-badge">{student.studentId}</span>
              <span
                className={`status-badge status-badge--static status-badge--${student.status.toLowerCase()}`}
              >
                <span className="status-dot" />
                <span>{student.status}</span>
              </span>
            </div>
            <h1 className="details-name">{student.fullName}</h1>
            <p className="details-program">
              {student.department} • {student.yearOfStudy}
            </p>
          </div>
        </div>
      </div>

      {/* Profile Info Grid */}
      <div className="details-grid">
        <section className="card details-card">
          <h2 className="details-card-title">Contact & Personal Details</h2>
          <div className="details-list">
            <div className="details-item">
              <span className="details-item-icon">
                <Mail size={17} />
              </span>
              <div>
                <p className="details-item-label">Email Address</p>
                <p className="details-item-value">{student.email}</p>
              </div>
            </div>

            <div className="details-item">
              <span className="details-item-icon">
                <Phone size={17} />
              </span>
              <div>
                <p className="details-item-label">Phone Number</p>
                <p className="details-item-value">{student.phone}</p>
              </div>
            </div>

            <div className="details-item">
              <span className="details-item-icon">
                <User size={17} />
              </span>
              <div>
                <p className="details-item-label">Gender</p>
                <p className="details-item-value">{student.gender}</p>
              </div>
            </div>

            <div className="details-item">
              <span className="details-item-icon">
                <Calendar size={17} />
              </span>
              <div>
                <p className="details-item-label">Date of Birth</p>
                <p className="details-item-value">
                  {formatDate(student.dateOfBirth)}
                </p>
              </div>
            </div>

            <div className="details-item">
              <span className="details-item-icon">
                <MapPin size={17} />
              </span>
              <div>
                <p className="details-item-label">Residential Address</p>
                <p className="details-item-value">{student.address}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="card details-card">
          <h2 className="details-card-title">Academic Enrollment Record</h2>
          <div className="details-list">
            <div className="details-item">
              <span className="details-item-icon">
                <Award size={17} />
              </span>
              <div>
                <p className="details-item-label">Student ID</p>
                <p className="details-item-value">{student.studentId}</p>
              </div>
            </div>

            <div className="details-item">
              <span className="details-item-icon">
                <BookOpen size={17} />
              </span>
              <div>
                <p className="details-item-label">Department</p>
                <p className="details-item-value">{student.department}</p>
              </div>
            </div>

            <div className="details-item">
              <span className="details-item-icon">
                <User size={17} />
              </span>
              <div>
                <p className="details-item-label">Year of Study</p>
                <p className="details-item-value">{student.yearOfStudy}</p>
              </div>
            </div>

            <div className="details-item">
              <span className="details-item-icon">
                <Calendar size={17} />
              </span>
              <div>
                <p className="details-item-label">Enrollment Date</p>
                <p className="details-item-value">
                  {formatDate(student.enrollmentDate)}
                </p>
              </div>
            </div>

            <div className="details-item">
              <span className="details-item-icon">
                <Calendar size={17} />
              </span>
              <div>
                <p className="details-item-label">Record Created</p>
                <p className="details-item-value">
                  {formatDate(student.createdAt || student.enrollmentDate)}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Student Record"
        message={`Are you sure you want to delete ${student.fullName} (${student.studentId})? This will permanently remove the record from the backend.`}
        confirmText="Delete Student"
        loading={submitting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}

export default StudentDetails;
