import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { createUser, deleteUser, getUsers } from "../../services/api";

export default function UsersPage() {
  const { users, setUsers } = useAuth();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    address: "",
    gender: "male",
    phoneNumber: "",
    role: "customer",
  });

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await getUsers();
        const payload = response.data?.data || response.data || [];
        setUsers(Array.isArray(payload) ? payload : []);
      } catch (error) {
        console.error("Failed to load users", error);
      }
    };

    loadUsers();
  }, [setUsers]);

  const totalUsers = useMemo(() => users.length, [users]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await createUser(form);
      const createdUser = response.data?.data || response.data;
      setUsers((prev) => [...prev, createdUser]);
      setForm({
        username: "",
        email: "",
        password: "",
        firstName: "",
        lastName: "",
        address: "",
        gender: "male",
        phoneNumber: "",
        role: "customer",
      });
    } catch (error) {
      console.error("Failed to create user", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((user) => user.id !== id));
    } catch (error) {
      console.error("Failed to delete user", error);
    }
  };

  return (
    <div className="page-card">
      <div className="page-heading">
        <div>
          <h1>Users</h1>
          <p className="muted-text">Manage staff and members.</p>
        </div>
        <div className="pill">{totalUsers} users</div>
      </div>

      <form onSubmit={handleSubmit} className="form-grid">
        <input
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          placeholder="Username"
          required
        />
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email"
          required
        />
        <input
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Password"
          required
        />
        <input
          value={form.firstName}
          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          placeholder="First name"
          required
        />
        <input
          value={form.lastName}
          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          placeholder="Last name"
          required
        />
        <input
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          placeholder="Address"
          required
        />
        <input
          value={form.phoneNumber}
          onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
          placeholder="Phone number"
          required
        />
        <select
          value={form.gender}
          onChange={(e) => setForm({ ...form, gender: e.target.value })}
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="customer">Customer</option>
          <option value="staff">Staff</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit" className="btn btn-primary">
          Add user
        </button>
      </form>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((person) => (
              <tr key={person.id}>
                <td>
                  {person.username ||
                    `${person.firstName || ""} ${person.lastName || ""}`.trim()}
                </td>
                <td>{person.email}</td>
                <td>{person.role}</td>
                <td>
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleDelete(person.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
