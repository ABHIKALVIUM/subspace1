import { useState, useEffect } from "react";
import { NhostClient, NhostProvider } from "@nhost/react";
import { useAuthenticationStatus } from "@nhost/react";
import Login from "./Login";
import Dashboard from "./Dashboard";

const nhost = new NhostClient({
  subdomain: import.meta.env.VITE_NHOST_SUBDOMAIN,
  region: import.meta.env.VITE_NHOST_REGION,
});

function Router() {
  const { isAuthenticated, isLoading } = useAuthenticationStatus();

  if (isLoading) {
    return (
      <div style={styles.center}>
        <p style={styles.muted}>Loading…</p>
      </div>
    );
  }

  return isAuthenticated ? <Dashboard /> : <Login />;
}

export default function App() {
  return (
    <NhostProvider nhost={nhost}>
      <Router />
    </NhostProvider>
  );
}

const styles = {
  center: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    background: "#f9fafb",
  },
  muted: { color: "#6b7280", fontFamily: "sans-serif" },
};