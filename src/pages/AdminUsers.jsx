import React, { useEffect, useState } from "react";
import axios from "axios";
import Footer from "../components/Footer";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const token = localStorage.getItem("token");
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const isAdmin = storedUser?.role === "admin";

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/auth/users`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (Array.isArray(res.data)) setUsers(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUsers();
  }, [token]);

  const handleEdit = (user) => {
    if (!isAdmin) return; // Only admin can open edit
    setSelectedUser(user);
  };

  const handleChange = (e) => {
    setSelectedUser({ ...selectedUser, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const res = await axios.put(
        `${process.env.REACT_APP_API_URL}/api/auth/users/${selectedUser._id}`,
        selectedUser,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUsers(users.map((u) => (u._id === res.data._id ? res.data : u)));
      setSelectedUser(null);
      alert("User updated successfully");
    } catch (err) {
      alert("Update failed");
      console.error(err);
    }
  };

  return (
    <div className="admin-users">
      <h2>👑 All Users</h2>

      {users.length > 0 ? (
        users.map((u) => (
          <div key={u._id} className="user-card" onClick={() => handleEdit(u)}>
            <p>
              <b>Name:</b> {u.name}
            </p>
            <p>
              <b>Email:</b> {u.email}
            </p>
            <p>
              <b>Role:</b> {u.role}
            </p>
          </div>
        ))
      ) : (
        <p>No users found</p>
      )}

      {/* Modal / edit form for admin */}
      {selectedUser && isAdmin && (
        <div className="modal">
          <h3>Edit User</h3>
          <input
            name="name"
            value={selectedUser.name}
            onChange={handleChange}
          />
          <input
            name="email"
            value={selectedUser.email}
            onChange={handleChange}
          />
          <select name="role" value={selectedUser.role} onChange={handleChange}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setSelectedUser(null)}>Cancel</button>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default AdminUsers;
