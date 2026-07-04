import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function SignInPage() {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("1234");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await login(username, password);
    if (result?.success) {
      navigate("/dashboard");
    } else {
      setError(result?.message || "Invalid username or password.");
    }
  };

  return (
    <div className="auth-card">
      <h1>Sign in</h1>
      <p>Access the library dashboard.</p>
      <form onSubmit={handleSubmit} className="stack">
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        {error ? <p className="error-text">{error}</p> : null}
        <button type="submit" className="btn btn-primary">
          Sign in
        </button>
      </form>
      <p className="muted-text">
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </div>
  );
}
