import { Link } from 'react-router-dom';

export default function StudentCard({ student, onDelete }) {
  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(student.id);
  };

  return (
    <div className="col-sm-6 col-lg-4">
      <div className="card card-3d h-100">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h5 className="card-title mb-0">{student.name}</h5>
            <span className="badge bg-primary">{student.studentId}</span>
          </div>
          <p className="card-text small text-muted mb-1">
            <strong>Email:</strong> {student.email}
          </p>
          {student.major && (
            <p className="card-text small text-muted mb-0">
              <strong>Major:</strong> {student.major}
            </p>
          )}
        </div>
        <div className="card-footer bg-white border-0 d-flex gap-2 flex-wrap pb-3 px-3 interactive-layer">
          <Link
            to={`/student/${student.id}`}
            className="btn btn-secondary btn-sm btn-3d btn-3d-secondary"
          >
            View Details
          </Link>
          <button
            type="button"
            className="btn btn-danger btn-sm btn-3d btn-3d-danger"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
