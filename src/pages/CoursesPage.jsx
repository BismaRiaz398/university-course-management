import { useState } from 'react';
import { useApp } from '../Context/AppContext';
import PageLayout from '../components/PageLayout';
import CourseCard from '../components/CourseCard';

function validateCourse(form) {
  const errors = {};
  if (!form.title.trim()) errors.title = 'Course title is required';
  if (!form.code.trim()) errors.code = 'Course code is required';
  if (!form.credits || Number(form.credits) < 1 || Number(form.credits) > 10) {
    errors.credits = 'Credits must be between 1 and 10';
  }
  return errors;
}

export default function CoursesPage() {
  const { courses, addCourse, deleteCourse } = useApp();
  const [form, setForm] = useState({
    title: '',
    code: '',
    credits: '',
    instructor: '',
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateCourse(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const duplicate = courses.some(
      (c) => c.code.toLowerCase() === form.code.trim().toLowerCase()
    );
    if (duplicate) {
      setErrors({ code: 'This course code already exists' });
      return;
    }

    addCourse({
      title: form.title.trim(),
      code: form.code.trim(),
      credits: Number(form.credits),
      instructor: form.instructor.trim(),
      description: form.description.trim(),
    });
    setForm({ title: '', code: '', credits: '', instructor: '', description: '' });
    setErrors({});
    setMessage('Course added successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this course? Related enrollments will also be removed.')) {
      deleteCourse(id);
    }
  };

  return (
    <PageLayout title="Courses" subtitle="Add, view, and manage courses">
      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <div className="card panel-3d p-4 h-100">
            <h2 className="h5 mb-3">Add Course</h2>
            {message && (
              <div className="alert alert-success py-2" role="alert">
                {message}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="title" className="form-label">Course Title *</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  className={`form-control${errors.title ? ' is-invalid' : ''}`}
                  value={form.title}
                  onChange={handleChange}
                />
                {errors.title && (
                  <div className="invalid-feedback d-block">{errors.title}</div>
                )}
              </div>
              <div className="mb-3">
                <label htmlFor="code" className="form-label">Course Code *</label>
                <input
                  id="code"
                  name="code"
                  type="text"
                  className={`form-control${errors.code ? ' is-invalid' : ''}`}
                  value={form.code}
                  onChange={handleChange}
                />
                {errors.code && (
                  <div className="invalid-feedback d-block">{errors.code}</div>
                )}
              </div>
              <div className="mb-3">
                <label htmlFor="credits" className="form-label">Credits *</label>
                <input
                  id="credits"
                  name="credits"
                  type="number"
                  min="1"
                  max="10"
                  className={`form-control${errors.credits ? ' is-invalid' : ''}`}
                  value={form.credits}
                  onChange={handleChange}
                />
                {errors.credits && (
                  <div className="invalid-feedback d-block">{errors.credits}</div>
                )}
              </div>
              <div className="mb-3">
                <label htmlFor="instructor" className="form-label">Instructor</label>
                <input
                  id="instructor"
                  name="instructor"
                  type="text"
                  className="form-control"
                  value={form.instructor}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="description" className="form-label">Description</label>
                <textarea
                  id="description"
                  name="description"
                  rows="3"
                  className="form-control"
                  value={form.description}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-3d w-100">
                Add Course
              </button>
            </form>
          </div>
        </div>

        <div className="col-12 col-lg-8">
          <h2 className="h5 list-section-title mb-3">All Courses ({courses.length})</h2>
          {courses.length === 0 ? (
            <p className="empty-msg">No courses yet. Add one above.</p>
          ) : (
            <div className="row g-3">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
