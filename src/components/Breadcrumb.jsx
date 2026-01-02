import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Breadcrumb = ({ title, backgroundImage = '/img/bg-img/bg.jpg' }) => {
  return (
    <section
      className="breadcrumb-area bg-img bg-gradient-overlay jarallax"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="container h-100">
        <div className="row h-100 align-items-center">
          <div className="col-12">
            <motion.div 
              className="breadcrumb-content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="page-title">{title}</h2>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="/">Home</Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    {title}
                  </li>
                </ol>
              </nav>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Breadcrumb;
