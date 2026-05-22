import { useApp } from '../Context/AppContext';
import PageLayout from '../components/PageLayout';
import EnrollmentTable from '../components/EnrollmentTable';

export default function EnrollmentsPage() {
  const { enrollments, removeEnrollment } = useApp();

  const handleRemove = (id) => {
    if (window.confirm('Remove this enrollment?')) {
      removeEnrollment(id);
    }
  };

  return (
    <PageLayout title="Enrollments" subtitle="View and manage all enrollments">
      <div className="row">
        <div className="col-12">
          <div className="card panel-3d p-4">
            <h2 className="h5 mb-3">All Enrollments ({enrollments.length})</h2>
            <EnrollmentTable enrollments={enrollments} onRemove={handleRemove} />
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
