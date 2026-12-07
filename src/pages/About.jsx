import { Link } from 'react-router-dom';
import {
  Layers,
  Database,
  Code2,
  CheckCircle2,
  ArrowRight,
  Cpu,
} from 'lucide-react';

/**
 * About Project Page
 * Summarizes architecture, REST API integration, and all React concepts
 * demonstrated in the 15-day React Development Internship capstone project.
 */
export function About() {
  const reactConcepts = [
    'JSX & Component Composition',
    'Props & Reusable UI Components',
    'State Management with useState',
    'Side Effects & API Lifecycle via useEffect',
    'Global State via Context API & useContext',
    'DOM Focus & Refs via useRef',
    'Memoized Filtering & Stats via useMemo',
    'Stable Event Handlers via useCallback',
    'Custom Hook (useStudents)',
    'React Router v6 Dynamic Routes',
    'Controlled Forms & Validation',
    'Axios REST Integration (GET, POST, PUT, PATCH, DELETE)',
    'LocalStorage Preference Persistence',
    'Loading States, Error Handling & Toast Alerts',
    'Responsive SaaS Layout (Desktop, Tablet, Mobile)',
  ];

  const endpoints = [
    { method: 'GET', path: '/students', desc: 'Retrieve all student records' },
    { method: 'GET', path: '/students/:id', desc: 'Retrieve a single student profile' },
    { method: 'POST', path: '/students', desc: 'Create a new student record' },
    { method: 'PUT', path: '/students/:id', desc: 'Update complete student record' },
    { method: 'PATCH', path: '/students/:id', desc: 'Toggle student Active/Inactive status' },
    { method: 'DELETE', path: '/students/:id', desc: 'Remove a student record' },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">About ReactPro</h1>
          <p className="page-subtitle">
            15-Day React Development Internship Capstone — Full-Stack-Ready CRUD Architecture
          </p>
        </div>

        <Link to="/students" className="btn btn-primary">
          <span>Explore Students</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="about-grid">
        <section className="card about-card">
          <div className="about-card-header">
            <div className="about-icon about-icon--indigo">
              <Layers size={20} />
            </div>
            <h2>Project Overview</h2>
          </div>
          <p className="about-text">
            <strong>ReactPro — Student Management System</strong> is a modern SaaS-style
            administrative web application built with React 18, Vite, React Router,
            Context API, Axios, and JSON Server. It separates API communication, state
            management, validation, and reusable UI components into a scalable folder
            architecture suitable for real-world production teams.
          </p>
        </section>

        <section className="card about-card">
          <div className="about-card-header">
            <div className="about-icon about-icon--blue">
              <Cpu size={20} />
            </div>
            <h2>Technology Stack</h2>
          </div>
          <div className="tech-pills">
            {[
              'React 18 (ES6+)',
              'Vite',
              'React Router DOM v6',
              'Context API + Hooks',
              'Axios REST Client',
              'JSON Server',
              'LocalStorage',
              'Lucide Icons',
              'CSS3 Grid & Flexbox',
            ].map((tech) => (
              <span key={tech} className="tech-pill">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="card about-card">
          <div className="about-card-header">
            <div className="about-icon about-icon--emerald">
              <Code2 size={20} />
            </div>
            <h2>React Concepts Demonstrated</h2>
          </div>
          <ul className="concept-list">
            {reactConcepts.map((concept) => (
              <li key={concept}>
                <CheckCircle2 size={16} className="concept-check" />
                <span>{concept}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card about-card">
          <div className="about-card-header">
            <div className="about-icon about-icon--amber">
              <Database size={20} />
            </div>
            <h2>REST API Endpoints (JSON Server)</h2>
          </div>
          <div className="endpoint-list">
            {endpoints.map((ep) => (
              <div key={`${ep.method}-${ep.path}`} className="endpoint-row">
                <span className={`http-badge http-badge--${ep.method.toLowerCase()}`}>
                  {ep.method}
                </span>
                <code className="endpoint-path">{ep.path}</code>
                <span className="endpoint-desc">{ep.desc}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
