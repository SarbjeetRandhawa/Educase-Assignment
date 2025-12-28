import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileContainer from '../../components/MobileContainer';
import './Account.css';

const Account = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      navigate('/login');
      setLoading(false);
      return;
    }

    // Get user data from localStorage
    const storedData = localStorage.getItem('userData');
    if (storedData) {
      setUserData(JSON.parse(storedData));
    }
    setLoading(false);
  }, [navigate]);

  if (loading) {
    return (
      <MobileContainer>
        <div className="account-page">
          <div style={{ padding: '24px', textAlign: 'center' }}>Loading...</div>
        </div>
      </MobileContainer>
    );
  }

  if (!userData) {
    return (
      <MobileContainer>
        <div className="account-page">
          <div className="account-container">
            <h1 className="account-title">Account Settings</h1>
            <div className="account-content">
              <div style={{ padding: '24px', textAlign: 'center' }}>
                <p>No user data found. Please register or login.</p>
              </div>
            </div>
          </div>
        </div>
      </MobileContainer>
    );
  }

  return (
    <MobileContainer>
      <div className="account-page">
        <div className="account-container">
          <h1 className="account-title">Account Settings</h1>
        </div> 
          <div className="account-content">
            <div className="profile-section">
              <div className="profile-picture-wrapper">
                <div className="profile-picture">
                  <img src="/Ellipse 114@2x.png" alt="Profile" className="profile-image" />
                </div>
                <button className="camera-icon-button" aria-label="Edit profile picture">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 15.5C13.933 15.5 15.5 13.933 15.5 12C15.5 10.067 13.933 8.5 12 8.5C10.067 8.5 8.5 10.067 8.5 12C8.5 13.933 10.067 15.5 12 15.5Z" fill="white"/>
                    <path d="M9 2L7.17 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4H16.83L15 2H9ZM12 17C9.24 17 7 14.76 7 12C7 9.24 9.24 7 12 7C14.76 7 17 9.24 17 12C17 14.76 14.76 17 12 17Z" fill="white"/>
                  </svg>
                </button>
              </div>
              <div className="profile-info">
                <p className="profile-name">{userData.fullName || 'Marry Doe'}</p>
                <p className="profile-email">{userData.email || 'Marry@Gmail.Com'}</p>
              </div>
            </div>

            <p className="lorem-text">
              Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat. Sed Diam
            </p>

            <div className="separator-line"></div>
          </div>
        </div>
      
    </MobileContainer>
  );
};

export default Account;
