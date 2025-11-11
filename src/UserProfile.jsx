import React from 'react';
import PropTypes from 'prop-types';

// Functional component nhận props: userData và theme (mặc định = 'light')
function UserProfile({ userData, theme = 'light' }) {
  // Destructure dữ liệu từ prop userData
  const { name, email, avatarUrl, imageSize } = userData;

  return (
    <>
      <div className={`profile-card theme-${theme}`}>
        <h2>User Profile</h2>
        <img
          className="profile-avatar"
          src={avatarUrl}
          alt={name}
          width={imageSize}
          height={imageSize}
        />
        <p>Name: {name}</p>
        <p>Email: {email}</p>
      </div>
    </>
  );
}

// ✅ PropTypes validation
UserProfile.propTypes = {
  userData: PropTypes.shape({
    name: PropTypes.string.isRequired,
    email: PropTypes.string,
    avatarUrl: PropTypes.string,
    imageSize: PropTypes.number,
  }).isRequired,
  theme: PropTypes.string,
};

export default UserProfile;


