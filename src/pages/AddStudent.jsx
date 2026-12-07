import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import useStudents from '../hooks/useStudents';
import StudentForm from '../components/StudentForm';
import { generateStudentId } from '../utils/helpers';

/**
 * AddStudent Page (Create Operation)
 * Auto-generates a unique Student ID and renders the reusable StudentForm.
 */
export function AddStudent() {
  const navigate = useNavigate();
  const { students, addStudent, submitting } = useStudents();

  const nextStudentId = useMemo(() => generateStudentId(students), [students]);

  const handleCreateStudent = async (formData) => {
    try {
      await addStudent(formData);
      navigate('/students');
    } catch {
      // Error toast already handled in StudentContext
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Register New Student</h1>
          <p className="page-subtitle">
            Complete the enrollment form below to create a new student record.
          </p>
        </div>
      </div>

      <StudentForm
        generatedStudentId={nextStudentId}
        existingStudents={students}
        onSubmit={handleCreateStudent}
        onCancel={() => navigate('/students')}
        submitting={submitting}
        isEdit={false}
      />
    </div>
  );
}

export default AddStudent;
