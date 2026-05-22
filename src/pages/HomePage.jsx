import { Link } from 'react-router-dom';
import { useApp } from '../Context/AppContext';
import PageLayout from '../components/PageLayout';

export default function HomePage() {
  const { students, courses, enrollments } = useApp();

  const stats = [
    { label: 'Total Students', value: students.length, link: '/students', cls: 'stat-blue' },
    { label: 'Total Courses', value: courses.length, link: '/courses', cls: 'stat-green' },
    { label: 'Total Enrollments', value: enrollments.length, link: '/enrollments', cls: 'stat-purple' },
  ];

  return (
    <PageLayout title="Dashboard" subtitle="University Course Management System">
      <div className="row g-4 mb-4">
        {stats.map((stat) => (
          <div className="col-12 col-sm-6 col-lg-4" key={stat.label}>
            <Link to={stat.link} className={`stat-3d ${stat.cls}`}>
              <span className="stat-num">{stat.value}</span>
              <span className="stat-text">{stat.label}</span>
            </Link>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <div className="card panel-3d p-4 h-100">
            <h2 className="h4 mb-3">Quick Actions</h2>
            <div className="row g-2">
              <div className="col-12 col-sm-4">
                <Link to="/students" className="btn btn-primary btn-3d w-100">
                  Manage Students
                </Link>
              </div>
              <div className="col-12 col-sm-4">
                <Link to="/courses" className="btn btn-primary btn-3d w-100">
                  Manage Courses
                </Link>
              </div>
              <div className="col-12 col-sm-4">
                <Link to="/enroll" className="btn btn-info text-white btn-3d w-100">
                  Enroll Student
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-4">
          <div className="card panel-3d p-4 h-100">
            <h2 className="h5 mb-2">Summary</h2>
            <ul className="list-group list-group-flush">
              <li className="list-group-item d-flex justify-content-between">
                <span>Students</span>
                <strong>{students.length}</strong>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                <span>Courses</span>
                <strong>{courses.length}</strong>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                <span>Enrollments</span>
                <strong>{enrollments.length}</strong>
              </li>
            </ul>
            {enrollments.length > 0 && (
              <p className="mt-3 mb-0 small text-muted">
                <Link to="/enrollments">View all enrollments →</Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
