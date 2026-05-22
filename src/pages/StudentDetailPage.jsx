import { useParams, Link } from 'react-router-dom';
import { useApp } from '../Context/AppContext';
import EnrollmentTable from '../components/EnrollmentTable';

export default function StudentDetailPage() {
  const { id } = useParams();
  const { getStudentById, getStudentEnrollments, getCourseById } = useApp();

  const student = getStudentById(id);
  const studentEnrollments = getStudentEnrollments(id);

  if (!student) {
    return (
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 col-md-6 mx-auto text-center py-5">
            <div className="alert alert-danger" role="alert">
              Student not found.
            </div>
            <Link to="/students" className="btn btn-secondary btn-3d btn-3d-secondary">
              Back to Students
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <header className="page-hero text-start mb-4">
            <Link to="/students" className="back-link-3d">
              ← Back to Students
            </Link>
            <h1>{student.name}</h1>
            <p>Student profile and enrolled courses</p>
          </header>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-md-4 col-lg-3">
          <div className="card panel-3d p-4 h-100">
            <h2 className="h5 mb-3">Student Information</h2>
            <dl className="row mb-0 small">
              <dt className="col-5 text-muted">Student ID</dt>
              <dd className="col-7">{student.studentId}</dd>
              <dt className="col-5 text-muted">Email</dt>
              <dd className="col-7">{student.email}</dd>
              {student.major && (
                <>
                  <dt className="col-5 text-muted">Major</dt>
                  <dd className="col-7">{student.major}</dd>
                </>
              )}
              <dt className="col-5 text-muted">Courses</dt>
              <dd className="col-7">{studentEnrollments.length}</dd>
            </dl>
          </div>
        </div>

        <div className="col-12 col-md-8 col-lg-9">
          <div className="card panel-3d p-4">
            <h2 className="h5 mb-3">Enrolled Courses</h2>
            {studentEnrollments.length === 0 ? (
              <p className="text-muted mb-0">This student is not enrolled in any courses.</p>
            ) : (
              <>
                <ul className="list-group list-group-flush mb-4">
                  {studentEnrollments.map((enrollment) => {
                    const course = getCourseById(enrollment.courseId);
                    return (
                      <li
                        key={enrollment.id}
                        className="list-group-item d-flex flex-wrap gap-2 align-items-center"
                      >
                        <strong>{course?.title ?? 'Unknown'}</strong>
                        <span className="badge bg-success">{course?.code}</span>
                        <span className="text-muted small">{course?.credits} credits</span>
                      </li>
                    );
                  })}
                </ul>
                <EnrollmentTable
                  enrollments={studentEnrollments}
                  onRemove={() => {}}
                  showActions={false}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
