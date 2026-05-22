import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './Context/AppContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import StudentsPage from './pages/StudentsPage';
import CoursesPage from './pages/CoursesPage';
import EnrollPage from './pages/EnrollPage';
import EnrollmentsPage from './pages/EnrollmentsPage';
import StudentDetailPage from './pages/StudentDetailPage';

function AppRoutes() {
  const { loaded } = useApp();

  if (!loaded) {
    return (
      <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center text-white">
          <div className="spinner-border text-light mb-3" role="status" />
          <p className="mb-0">Loading data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="main-content py-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/enroll" element={<EnrollPage />} />
          <Route path="/enrollments" element={<EnrollmentsPage />} />
          <Route path="/student/:id" element={<StudentDetailPage />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
