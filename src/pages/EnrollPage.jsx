import { useState } from 'react';
import { useApp } from '../Context/AppContext';
import PageLayout from '../components/PageLayout';

export default function EnrollPage() {
  const { students, courses, enrollStudent } = useApp();
  const [studentId, setStudentId] = useState('');
  const [courseId, setCourseId] = useState('');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!studentId) newErrors.studentId = 'Please select a student';
    if (!courseId) newErrors.courseId = 'Please select a course';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setMessage({ type: '', text: '' });
      return;
    }

    const result = enrollStudent(studentId, courseId);
    if (result.success) {
      setStudentId('');
      setCourseId('');
      setErrors({});
      setMessage({ type: 'success', text: 'Student enrolled successfully!' });
    } else {
      setMessage({ type: 'error', text: result.message });
    }
    setTimeout(() => setMessage({ type: '', text: '' }), 4000);
  };

  if (students.length === 0 || courses.length === 0) {
    return (
      <PageLayout title="Enroll Student">
        <div className="row">
          <div className="col-12 col-md-8 mx-auto">
            <div className="alert alert-warning" role="alert">
              {students.length === 0 && courses.length === 0
                ? 'Add students and courses before enrolling.'
                : students.length === 0
                  ? 'Add at least one student before enrolling.'
                  : 'Add at least one course before enrolling.'}
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title="Enroll Student" subtitle="Enroll a student into a course">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card panel-3d p-4">
            {message.text && (
              <div
                className={`alert alert-${message.type === 'success' ? 'success' : 'danger'}`}
                role="alert"
              >
                {message.text}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="student" className="form-label">Student *</label>
                <select
                  id="student"
                  className={`form-select${errors.studentId ? ' is-invalid' : ''}`}
                  value={studentId}
                  onChange={(e) => {
                    setStudentId(e.target.value);
                    if (errors.studentId) setErrors((prev) => ({ ...prev, studentId: '' }));
                  }}
                >
                  <option value="">Select a student</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.studentId})
                    </option>
                  ))}
                </select>
                {errors.studentId && (
                  <div className="invalid-feedback d-block">{errors.studentId}</div>
                )}
              </div>

              <div className="mb-3">
                <label htmlFor="course" className="form-label">Course *</label>
                <select
                  id="course"
                  className={`form-select${errors.courseId ? ' is-invalid' : ''}`}
                  value={courseId}
                  onChange={(e) => {
                    setCourseId(e.target.value);
                    if (errors.courseId) setErrors((prev) => ({ ...prev, courseId: '' }));
                  }}
                >
                  <option value="">Select a course</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title} ({c.code})
                    </option>
                  ))}
                </select>
                {errors.courseId && (
                  <div className="invalid-feedback d-block">{errors.courseId}</div>
                )}
              </div>

              <button type="submit" className="btn btn-primary btn-3d w-100">
                Enroll Student
              </button>
            </form>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
