import React from 'react'
import { useNavigate } from 'react-router-dom';
function AccountSettings() {
    const navigate = useNavigate();
    const name=localStorage.getItem("name");
    const email=localStorage.getItem("email");


  return (
    <div className="container4">
      <div className="card4">

        <h2 className="title">Account Settings</h2>

        <div className="profile-section">
          <div className="avatar-wrapper">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="profile"
              className="avatar"
            />
            <div className="camera-icon">📷</div>
          </div>

          <div className="user-info">
            <h3>{name}</h3>
            <p>{email}</p>
          </div>
        </div>

        <p className="description">
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy
          eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
        </p>

        <div className="divider"></div>
        <button className="login-btn" onClick={()=>{navigate('/')}} >Logout</button>

      </div>
    </div>
  )
}

export default AccountSettings