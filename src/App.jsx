import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { StudentProvider } from './context/StudentContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ToastContainer from './components/Toast';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import AddStudent from './pages/AddStudent';
import EditStudent from './pages/EditStudent';
import StudentDetails from './pages/StudentDetails';
import About from './pages/About';

/**
 * NotFound fallback view for unknown routes.
 */
function NotFound() {
  return (
    <div className="page-container">
      <div className="card error-state">
        <h2>404 — Page Not Found</h2>
        <p>The page you requested does not exist in ReactPro.</p>
        <Link to="/" className="btn btn-primary">
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}

/**
 * Root Application Layout
 * Connects StudentProvider, navigation shell, and client-side routes.
 */
export function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <StudentProvider>
      <div className="app-shell">
        <Navbar onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />

        <div className="app-body">
          <Sidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/students/add" element={<AddStudent />} />
              <Route path="/students/:id" element={<StudentDetails />} />
              <Route path="/students/:id/edit" element={<EditStudent />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>

        <ToastContainer />
      </div>
    </StudentProvider>
  );
}

export default App;
