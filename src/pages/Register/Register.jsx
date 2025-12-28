import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MobileContainer from '../../components/MobileContainer';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'radio' ? value : value,
    }));
  };

  const validate = () => {
    let errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!form.phone.trim()) errs.phone = 'Phone Number is required';
    if (!form.email.trim()) errs.email = 'Email Address is required';
    if (!form.password.trim()) errs.password = 'Password is required';
    if (!form.agency) errs.agency = 'Select if you are an agency';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      // Store user data in localStorage
      const userData = {
        fullName: form.fullName,
        phone: form.phone,
        email: form.email,
        password: form.password,
        company: form.company,
        agency: form.agency
      };
      localStorage.setItem('userData', JSON.stringify(userData));
      localStorage.setItem('isLoggedIn', 'true');
      
      // Redirect to account page
      navigate('/account');
    }
  };

  return (
    <MobileContainer>
      <div className="register-page">
        <div className="register-header">
          <h2 className="register-title">Create Your PopX Account</h2>
        </div>
        <form className="register-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <div className="rectangle">
              <label htmlFor="fullName" className="form-label">
                Full Name<span style={{color: 'red'}}>*</span>
              </label>
            </div>
            <input
              type="text"
              id="fullName"
              name="fullName"
              className="form-input"
              placeholder="Enter your full name"
              value={form.fullName}
              onChange={handleChange}
            />
            {errors.fullName && <span className="error">{errors.fullName}</span>}
          </div>
          <div className="form-group">
            <div className="rectangle">
              <label htmlFor="phone" className="form-label">
                Phone Number<span style={{color: 'red'}}>*</span>
              </label>
            </div>
            <input
              type="tel"
              id="phone"
              name="phone"
              className="form-input"
              placeholder="Enter your phone number"
              value={form.phone}
              onChange={handleChange}
            />
            {errors.phone && <span className="error">{errors.phone}</span>}
          </div>
          <div className="form-group">
            <div className="rectangle">
              <label htmlFor="email" className="form-label">
                Email Address<span style={{color: 'red'}}>*</span>
              </label>
            </div>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="Enter your email address"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>
          <div className="form-group">
            <div className="rectangle">
              <label htmlFor="password" className="form-label">
                Password<span style={{color: 'red'}}>*</span>
              </label>
            </div>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
            />
            {errors.password && <span className="error">{errors.password}</span>}
          </div>
          <div className="form-group">
            <div className="rectangle">
              <label htmlFor="company" className="form-label">
                Company Name
              </label>
            </div>
            <input
              type="text"
              id="company"
              name="company"
              className="form-input"
              placeholder="Enter your company name"
              value={form.company}
              onChange={handleChange}
            />
            {errors.company && <span className="error">{errors.company}</span>}
          </div>
          <div className="form-group">
            <span>
              <label className="form-label">
                Are you an agency?<span style={{color: 'red'}}>*</span>
              </label>
            </span>
            <div style={{ display: 'flex', gap: '24px' }}>
              <label>
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={form.agency === 'yes'}
                  onChange={handleChange}
                />{' '}
                Yes
              </label>
              <label>
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={form.agency === 'no'}
                  onChange={handleChange}
                />{' '}
                No
              </label>
            </div>
            {errors.agency && <span className="error">{errors.agency}</span>}
          </div>
          <button type="submit" className="btn btn-primary btn-submit">
            Create Account
          </button>
        </form>
      </div>
    </MobileContainer>
  );
};

export default Register;
