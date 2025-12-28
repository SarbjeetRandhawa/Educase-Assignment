import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MobileContainer from '../../components/MobileContainer';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedData = localStorage.getItem('userData');
    if (!storedData) {
      setError('No account found. Please register first.');
      return;
    }

    const userData = JSON.parse(storedData);

    if (form.email === userData.email && form.password === userData.password) {
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/account');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <MobileContainer>
      <div className="login-page">
        <div className="login-header">
          <h1 className="login-title">Signin to your PopX account</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {error && <div className="login-error">{error}</div>}

          <div className="login-field">
            <label className="login-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="login-input"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="login-field">
            <label className="login-label">Password</label>
            <input
              type="password"
              name="password"
              className="login-input"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        
      </div>
    </MobileContainer>
  );
};

export default Login;
