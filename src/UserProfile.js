import React, { useState } from "react";
import "./UserProfile.css";

function UserProfile() {
  const [content, setContent] = useState("");
  const [activities, setActivities] = useState([
    "✅ Donated 'The Great Gatsby' on 25-Aug-2025",
    "📖 Requested '1984' on 20-Aug-2025",
    "⭐ Earned 'Top Donor Badge' on 10-Aug-2025",
  ]);
  const [bio, setBio] = useState("Avid reader and book lover.");
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [goalProgress, setGoalProgress] = useState(60); // percent
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleAddActivity = () => {
    if (content.trim()) {
      setActivities([content, ...activities]);
      setContent("");
    }
  };

  const toggleBioEdit = () => setIsEditingBio(!isEditingBio);

  const confirmLogout = () => {
    setShowLogoutConfirm(false);
    alert("You have been logged out.");
    // Optionally, redirect to login
  };

  return (
    <div className="user-profile">
      <h2>👤 My Profile</h2>

      {/* Profile Info */}
      <div className="profile-card">
        <img
          src="https://randomuser.me/api/portraits/men/75.jpg"
          alt="profile"
          className="profile-pic"
        />
        <h3>
          John Doe{" "}
          <span
            className="icon-edit"
            title="Edit Profile"
            role="img"
            aria-label="edit profile"
          >
            ✏️
          </span>
        </h3>
        <p>
          <b>Email:</b> johndoe@gmail.com
        </p>
        <p>
          <b>Location:</b> Delhi, India
        </p>
        <p>
          <b>Member Since:</b> Jan 2025
        </p>

        {/* Bio Edit */}
        {isEditingBio ? (
          <textarea
            className="bio-input"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            onBlur={toggleBioEdit}
            autoFocus
          />
        ) : (
          <p className="bio-text">
            {bio}{" "}
            <span
              className="icon-edit"
              title="Edit Bio"
              onClick={toggleBioEdit}
              role="img"
              aria-label="edit bio"
            >
              ✏️
            </span>
          </p>
        )}
      </div>

      {/* Reading Goal Progress */}
      <div className="progress-section">
        <h3>📚 Reading Goal: Read 100 books in 2025</h3>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${goalProgress}%` }}>
            {goalProgress}%
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-container">
        <div className="stat-card">📘 <h3>5</h3><p>Donations</p></div>
        <div className="stat-card">📗 <h3>3</h3><p>Requests</p></div>
        <div className="stat-card">⭐ <h3>15</h3><p>Achievements</p></div>
        <div className="stat-card">📕 <h3>60</h3><p>Books Read</p></div>
      </div>

      {/* Add Activity */}
      <div className="content-box">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Log your activity (e.g., Donated or Requested a book)..."
          className="textbox"
        />
        <button onClick={handleAddActivity} className="add-btn">
          Add Activity
        </button>
      </div>

      {/* Activity Log */}
      <h3>📌 Recent Activity</h3>
      <ul className="activity-list">
        {activities.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      {/* Settings */}
      <h3>⚙️ Account Settings</h3>
      <ul className="settings-list">
        <li>🔒 Change Password</li>
        <li>📧 Update Email</li>
        <li>🖼️ Change Profile Picture</li>
        <li
          onClick={() => setShowLogoutConfirm(true)}
          style={{ color: "red", cursor: "pointer" }}
        >
          🚪 Logout
        </li>
      </ul>

      {showLogoutConfirm && (
        <div className="logout-popup">
          <p>Are you sure you want to logout?</p>
          <button onClick={confirmLogout}>Yes</button>
          <button onClick={() => setShowLogoutConfirm(false)}>Cancel</button>
        </div>
      )}
    </div>
  );
}

export default UserProfile;
