import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import useStudents from '../hooks/useStudents';
import studentService from '../services/studentService';
import StudentForm from '../components/StudentForm';
import Loader from '../components/Loader';

/**
 * EditStudent Page (Update Operation)
 * Fetches the existing student by ID via GET /students/:id so direct page
 * refreshes work reliably, pre-fills StudentForm, and submits PUT /students/:id.
 */
export function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students, updateStudent, submitting } = useStudents();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
          setError(err.message || 'Unable to load student record.');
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

  const handleUpdate = async (formData) => {
    try {
      await updateStudent(id, formData);
      navigate(`/students/${id}`);
    } catch {
      // Error toast already handled in StudentContext
    }
  };

  if (loading) {
    return <Loader message="Loading student profile for editing..." />;
  }

  if (error || !student) {
    return (
      <div className="page-container">
        <div className="card error-state">
          <AlertCircle size={36} className="error-state-icon" />
          <h2>Student Not Found</h2>
          <p>{error || 'The requested student record does not exist.'}</p>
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
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Student</h1>
          <p className="page-subtitle">
            Updating profile for <strong>{student.fullName}</strong> ({student.studentId})
          </p>
        </div>
      </div>

      <StudentForm
        initialData={student}
        existingStudents={students}
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/students/${id}`)}
        submitting={submitting}
        isEdit={true}
      />
    </div>
  );
}

export default EditStudent;
