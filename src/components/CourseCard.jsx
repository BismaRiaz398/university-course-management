export default function CourseCard({ course, onDelete }) {
  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(course.id);
  };

  return (
    <div className="col-sm-6 col-lg-4">
      <div className="card card-3d h-100">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h5 className="card-title mb-0">{course.title}</h5>
            <span className="badge bg-success">{course.code}</span>
          </div>
          <p className="card-text small text-muted mb-1">
            <strong>Credits:</strong> {course.credits}
          </p>
          {course.instructor && (
            <p className="card-text small text-muted mb-1">
              <strong>Instructor:</strong> {course.instructor}
            </p>
          )}
          {course.description && (
            <p className="card-text small mb-0">{course.description}</p>
          )}
        </div>
        <div className="card-footer bg-white border-0 pb-3 px-3 interactive-layer">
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
