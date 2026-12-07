import axios from 'axios';

/**
 * Student API Service Layer
 * Keeps all HTTP/REST communication isolated from UI components.
 * Communicates with JSON Server running at VITE_API_URL or http://localhost:5000.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Normalize API errors into user-friendly messages
function handleApiError(error, defaultMessage) {
  if (error.response) {
    // Server responded with a status code outside 2xx
    const status = error.response.status;
    if (status === 404) {
      return new Error('Requested student record was not found.');
    }
    return new Error(
      error.response.data?.message || `${defaultMessage} (Server returned ${status})`
    );
  }
  if (error.request) {
    // Request was made but no response received (e.g., JSON Server not running)
    return new Error(
      'Unable to reach the backend server. Please verify JSON Server is running on port 5000.'
    );
  }
  return new Error(error.message || defaultMessage);
}

export const studentService = {
  /**
   * GET /students - Fetch all students
   */
  async getAllStudents() {
    try {
      const response = await apiClient.get('/students');
      return response.data;
    } catch (error) {
      throw handleApiError(error, 'Failed to fetch students');
    }
  },

  /**
   * GET /students/:id - Fetch a single student by ID
   */
  async getStudentById(id) {
    try {
      const response = await apiClient.get(`/students/${id}`);
      return response.data;
    } catch (error) {
      throw handleApiError(error, 'Failed to fetch student details');
    }
  },

  /**
   * POST /students - Create a new student record
   */
  async createStudent(studentData) {
    try {
      const payload = {
        ...studentData,
        createdAt: studentData.createdAt || new Date().toISOString(),
      };
      const response = await apiClient.post('/students', payload);
      return response.data;
    } catch (error) {
      throw handleApiError(error, 'Failed to create student');
    }
  },

  /**
   * PUT /students/:id - Replace/update an entire student record
   */
  async updateStudent(id, studentData) {
    try {
      const response = await apiClient.put(`/students/${id}`, studentData);
      return response.data;
    } catch (error) {
      throw handleApiError(error, 'Failed to update student');
    }
  },

  /**
   * PATCH /students/:id - Partially update a student record (e.g., quick status toggle)
   */
  async patchStudent(id, partialData) {
    try {
      const response = await apiClient.patch(`/students/${id}`, partialData);
      return response.data;
    } catch (error) {
      throw handleApiError(error, 'Failed to update student status');
    }
  },

  /**
   * DELETE /students/:id - Delete a student record
   */
  async deleteStudent(id) {
    try {
      await apiClient.delete(`/students/${id}`);
      return true;
    } catch (error) {
      throw handleApiError(error, 'Failed to delete student');
    }
  },
};

export default studentService;
