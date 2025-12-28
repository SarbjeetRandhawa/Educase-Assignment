import './MobileContainer.css';

const MobileContainer = ({ children }) => {
  return (
    <div className="mobile-container">
      <div className="mobile-content">{children}</div>
    </div>
  );
};

export default MobileContainer;
