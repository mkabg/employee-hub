import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import validateCredentials from "../../services/authService";

export default function Login() {
  const { 
    login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    const foundEmployee = validateCredentials(trimmedEmail, trimmedPassword);
    if (foundEmployee) {
      login(foundEmployee);
      navigate("/");
    } else {
      setError("Email or password is incorrect");
      setLoading(false);
      return;
    }
  }

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div>
      <h1>Welcome to employee management system</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          placeholder="Enter your email"
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          placeholder="Enter your password"
          required
        />
        {error !== null && (
          <div role="alert" aria-live="polite">
            {error}
          </div>
        )}
        <button type="submit" disabled={loading}>
          {!loading && <div>Login</div>}
          {loading && <div>Logging in...</div>}
        </button>
      </form>
    </div>
  );
}
