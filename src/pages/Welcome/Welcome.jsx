import { Link } from 'react-router-dom';
import MobileContainer from '../../components/MobileContainer';
import './Welcome.css';

const Welcome = () => {
  console.log('Welcome component rendering...');
  return (
    <MobileContainer>
      <div className="welcome-page">
        <div className="welcome-content">
          <h1 className="welcome-title">Welcome to PopX</h1>
          <p className="welcome-subtitle">
            Lorem ipsum dolor sit amet consectetur adipisicing elit
          </p>
        </div>
        <div className="welcome-actions">
          <Link to="/register" className="btn btn-primary">
            Create Account
          </Link>
          <Link to="/login" className="btn btn-secondary">
            Already registered? Login
          </Link>
        </div>
      </div>
    </MobileContainer>
  );
};

export default Welcome;
