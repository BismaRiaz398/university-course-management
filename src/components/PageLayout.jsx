export default function PageLayout({ title, subtitle, children }) {
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <header className="page-hero text-center mb-4">
            <h1>{title}</h1>
            {subtitle && <p>{subtitle}</p>}
          </header>
        </div>
      </div>
      {children}
    </div>
  );
}
