import { useState } from "react";
import { useSignInEmailPassword, useSignUpEmailPassword } from "@nhost/react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { signInEmailPassword, isLoading: signingIn } = useSignInEmailPassword();
  const { signUpEmailPassword, isLoading: signingUp } = useSignUpEmailPassword();

  const isLoading = signingIn || signingUp;

  async function handleLogin() {
    setError("");
    const { error } = await signInEmailPassword(email, password);
    if (error) setError(error.message);
  }

  async function handleSignUp() {
    setError("");
    const { error } = await signUpEmailPassword(email, password);
    if (error) setError(error.message);
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Welcome</h1>
        <p style={styles.subtitle}>Sign in or create an account to continue.</p>

        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
        />
        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.row}>
          <button style={styles.btnPrimary} onClick={handleLogin} disabled={isLoading}>
            {signingIn ? "Logging in…" : "Log In"}
          </button>
          <button style={styles.btnSecondary} onClick={handleSignUp} disabled={isLoading}>
            {signingUp ? "Signing up…" : "Sign Up"}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    background: "#f9fafb",
    fontFamily: "system-ui, sans-serif",
  },
  card: {
    background: "#fff",
    borderRadius: 12,
    padding: "2.5rem 2rem",
    width: "100%",
    maxWidth: 380,
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  title: { margin: 0, fontSize: 24, fontWeight: 700, color: "#111" },
  subtitle: { margin: 0, fontSize: 14, color: "#6b7280" },
  input: {
    padding: "10px 14px",
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    fontSize: 15,
    outline: "none",
    transition: "border-color 0.15s",
    width: "100%",
    boxSizing: "border-box",
  },
  error: { margin: 0, fontSize: 13, color: "#ef4444" },
  row: { display: "flex", gap: 8, marginTop: 4 },
  btnPrimary: {
    flex: 1,
    padding: "10px 0",
    borderRadius: 8,
    border: "none",
    background: "#2563eb",
    color: "#fff",
    fontWeight: 600,
    fontSize: 15,
    cursor: "pointer",
  },
  btnSecondary: {
    flex: 1,
    padding: "10px 0",
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    background: "#fff",
    color: "#374151",
    fontWeight: 600,
    fontSize: 15,
    cursor: "pointer",
  },
};