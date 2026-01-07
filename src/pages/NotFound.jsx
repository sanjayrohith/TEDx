import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <section className="not-found-area section-padding-100">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8 text-center">
            <div className="not-found-content">
              <h1 className="text-white mb-4" style={{ fontSize: '8rem', fontWeight: '700' }}>
                404
              </h1>
              <h2 className="text-white mb-4">Page Not Found</h2>
              <p className="text-white mb-5">
                Oops! The page you're looking for doesn't exist or has been moved.
              </p>
              <Link to="/" className="btn con:first-btn">
                <i className="fa fa-home mr-2"></i> Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
