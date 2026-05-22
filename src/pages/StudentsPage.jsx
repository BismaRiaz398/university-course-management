import { useState } from 'react';
import { useApp } from '../Context/AppContext';
import PageLayout from '../components/PageLayout';
import StudentCard from '../components/StudentCard';

function validateStudent(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Name is required';
  if (!form.studentId.trim()) errors.studentId = 'Student ID is required';
  if (!form.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address';
  }
  return errors;
}

export default function StudentsPage() {
  const { students, addStudent, deleteStudent } = useApp();
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', studentId: '', email: '', major: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.studentId.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      (s.major && s.major.toLowerCase().includes(search.toLowerCase()))
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateStudent(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const duplicate = students.some(
      (s) => s.studentId.toLowerCase() === form.studentId.trim().toLowerCase()
    );
    if (duplicate) {
      setErrors({ studentId: 'This Student ID already exists' });
      return;
    }

    addStudent({
      name: form.name.trim(),
      studentId: form.studentId.trim(),
      email: form.email.trim(),
      major: form.major.trim(),
    });
    setForm({ name: '', studentId: '', email: '', major: '' });
    setErrors({});
    setMessage('Student added successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this student? Related enrollments will also be removed.')) {
      deleteStudent(id);
    }
  };

  return (
    <PageLayout title="Students" subtitle="Add, view, and manage students">
      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <div className="card panel-3d p-4 h-100">
            <h2 className="h5 mb-3">Add Student</h2>
            {message && (
              <div className="alert alert-success py-2" role="alert">
                {message}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Full Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className={`form-control${errors.name ? ' is-invalid' : ''}`}
                  value={form.name}
                  onChange={handleChange}
                />
                {errors.name && (
                  <div className="invalid-feedback d-block">{errors.name}</div>
                )}
              </div>
              <div className="mb-3">
                <label htmlFor="studentId" className="form-label">Student ID *</label>
                <input
                  id="studentId"
                  name="studentId"
                  type="text"
                  className={`form-control${errors.studentId ? ' is-invalid' : ''}`}
                  value={form.studentId}
                  onChange={handleChange}
                />
                {errors.studentId && (
                  <div className="invalid-feedback d-block">{errors.studentId}</div>
                )}
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`form-control${errors.email ? ' is-invalid' : ''}`}
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <div className="invalid-feedback d-block">{errors.email}</div>
                )}
              </div>
              <div className="mb-3">
                <label htmlFor="major" className="form-label">Major</label>
                <input
                  id="major"
                  name="major"
                  type="text"
                  className="form-control"
                  value={form.major}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-3d w-100">
                Add Student
              </button>
            </form>
          </div>
        </div>

        <div className="col-12 col-lg-8">
          <div className="row g-2 align-items-center mb-3">
            <div className="col-12 col-md-6">
              <h2 className="h5 list-section-title mb-0">
                All Students ({filteredStudents.length})
              </h2>
            </div>
            <div className="col-12 col-md-6">
              <input
                type="search"
                className="form-control"
                placeholder="Search students..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          {filteredStudents.length === 0 ? (
            <p className="empty-msg">
              {search ? 'No students match your search.' : 'No students yet. Add one.'}
            </p>
          ) : (
            <div className="row g-3">
              {filteredStudents.map((student) => (
                <StudentCard key={student.id} student={student} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
