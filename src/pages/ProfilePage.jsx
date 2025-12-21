import React, { useEffect, useState } from "react";
import axios from "axios";

const ProfilePage = () => {
  const token = localStorage.getItem("token");
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState(storedUser);

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    if (!token) return;

    axios
      .get(`${process.env.REACT_APP_API_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUser(res.data);
        localStorage.setItem("user", JSON.stringify(res.data));
      })
      .catch(() => console.log("Profile fetch failed"));
  }, [token]);

  if (!user) return <h2>Please login first</h2>;

  const handleChange = (e) =>
    setUser({ ...user, [e.target.name]: e.target.value });

  const handleSave = async () => {
    try {
      const res = await axios.put(
        `${process.env.REACT_APP_API_URL}/api/auth/me`,
        { name: user.name, email: user.email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));
      setIsEditing(false);
      alert("Profile updated successfully");
    } catch {
      alert("Profile update failed");
    }
  };

  const handleCancel = () => {
    setUser(storedUser);
    setIsEditing(false);
  };

  return (
    <div className="profile-container">
      <h2>My Profile</h2>

      {!isEditing ? (
        <>
          <p>
            <b>Name:</b> {user.name}
          </p>
          <p>
            <b>Email:</b> {user.email}
          </p>
          <p>
            <b>Role:</b> {user.role}
          </p>
          <p>
            <b>Phone:</b> {user.phoneNumber}
          </p>

          {isAdmin && (
            <button className="logoutBtn" onClick={() => setIsEditing(true)}>
              ✏️ Edit Profile
            </button>
          )}
        </>
      ) : (
        <>
          <input name="name" value={user.name} onChange={handleChange} />
          <input name="email" value={user.email} onChange={handleChange} />

          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </>
      )}

      {!isAdmin && (
        <p style={{ color: "gray" }}>⚠️ Only admin can edit profile details</p>
      )}
    </div>
  );
};

export default ProfilePage;
