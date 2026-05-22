import { useApp } from '../Context/AppContext';

export default function EnrollmentTable({ enrollments, onRemove, showActions = true }) {
  const { getStudentById, getCourseById } = useApp();

  if (enrollments.length === 0) {
    return <p className="text-muted text-center py-4 mb-0">No enrollments found.</p>;
  }

  const handleRemove = (id) => {
    onRemove(id);
  };

  return (
    <div className="row">
      <div className="col-12">
        <div className="table-3d-wrap table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Student</th>
                <th>Student ID</th>
                <th>Course</th>
                <th>Code</th>
                <th>Date</th>
                {showActions && <th className="text-end">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {enrollments.map((enrollment) => {
                const student = getStudentById(enrollment.studentId);
                const course = getCourseById(enrollment.courseId);
                return (
                  <tr key={enrollment.id}>
                    <td>{student?.name ?? 'Unknown'}</td>
                    <td>{student?.studentId ?? '—'}</td>
                    <td>{course?.title ?? 'Unknown'}</td>
                    <td>{course?.code ?? '—'}</td>
                    <td>
                      {enrollment.enrolledAt
                        ? new Date(enrollment.enrolledAt).toLocaleDateString()
                        : '—'}
                    </td>
                    {showActions && (
                      <td className="text-end">
                        <button
                          type="button"
                          className="btn btn-danger btn-sm btn-3d btn-3d-danger"
                          onClick={() => handleRemove(enrollment.id)}
                        >
                          Remove
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
