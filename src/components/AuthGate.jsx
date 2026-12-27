import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";

const COLORS = {
  void: "#2a3035",
  base: "#3a4248",
  surface: "#4a535b",
  cyan: "#22d4ff",
  cyanHi: "#7ce8ff",
  yellow: "#ffe556",
  muted: "#a6b0b8",
};

const GoogleIcon = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
    <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
  </svg>
);

const socialButton = {
  width: "100%",
  minHeight: 48,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 10,
  padding: "12px",
  borderRadius: 999,
  fontFamily: "inherit",
  fontSize: 14,
  fontWeight: 600,
  lineHeight: "20px",
  cursor: "pointer",
};

function AuthScreen() {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");

  const handleOAuth = async (provider) => {
    setBusy(provider);
    setMessage("");
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: window.location.origin,
    });
    if (result.error) {
      setMessage(result.error.message || "Sign-in failed. Please try again.");
      setBusy("");
      return;
    }
    if (!result.redirected) setBusy("");
  };

  const handleEmail = async (event) => {
    event.preventDefault();
    setBusy("email");
    setMessage("");
    const credentials = { email: email.trim(), password };
    const { data, error } = mode === "signin"
      ? await supabase.auth.signInWithPassword(credentials)
      : await supabase.auth.signUp(credentials);
    if (error) {
      setMessage(error.message);
    } else if (mode === "signup" && !data.session) {
      setMessage("Check your email to confirm your account, then sign in.");
    }
    setBusy("");
  };

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      background: `radial-gradient(circle at 20% 10%, ${COLORS.cyan}18, transparent 38%), radial-gradient(circle at 80% 90%, ${COLORS.yellow}16, transparent 38%), ${COLORS.void}`,
      color: COLORS.cyanHi,
      fontFamily: "'DM Sans','Inter','Helvetica Neue',sans-serif",
    }}>
      <section style={{
        width: "100%",
        maxWidth: 420,
        padding: "34px 30px",
        borderRadius: 24,
        background: `linear-gradient(155deg, ${COLORS.surface}, ${COLORS.base})`,
        border: `1px solid ${COLORS.cyan}66`,
        boxShadow: "0 18px 60px rgba(0,0,0,0.35)",
      }} aria-labelledby="signin-title">
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 12, letterSpacing: "0.28em", fontWeight: 800, color: COLORS.yellow }}>PRIVATE PERFORMANCE LOG</div>
          <h1 id="signin-title" style={{ margin: "12px 0 8px", fontSize: 38, lineHeight: 1, letterSpacing: "0.06em", color: COLORS.cyanHi }}>The Mk16</h1>
          <p style={{ margin: 0, color: COLORS.muted, fontSize: 14 }}>Sign in to sync your logs across your devices.</p>
        </div>

        <div style={{ display: "grid", gap: 12 }}>
          <button type="button" onClick={() => handleOAuth("google")} disabled={Boolean(busy)} style={{
            ...socialButton,
            background: "#131314",
            border: "1px solid #8E918F",
            color: "#E3E3E3",
            opacity: busy && busy !== "google" ? 0.6 : 1,
          }}>
            <GoogleIcon />
            {busy === "google" ? "Opening Google…" : "Continue with Google"}
          </button>
          <button type="button" onClick={() => handleOAuth("lovable")} disabled={Boolean(busy)} style={{
            ...socialButton,
            background: "transparent",
            border: `1px solid ${COLORS.cyan}`,
            color: COLORS.cyanHi,
            opacity: busy && busy !== "lovable" ? 0.6 : 1,
          }}>
            <LovableMark style={{ width: 18, height: 18 }} />
            {busy === "lovable" ? "Opening Lovable…" : "Continue with Lovable"}
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "24px 0", color: COLORS.muted, fontSize: 11, letterSpacing: "0.18em" }}>
          <div style={{ flex: 1, height: 1, background: COLORS.muted, opacity: 0.35 }} />
          OR EMAIL
          <div style={{ flex: 1, height: 1, background: COLORS.muted, opacity: 0.35 }} />
        </div>

        <form onSubmit={handleEmail} style={{ display: "grid", gap: 16 }}>
          <label style={{ display: "grid", gap: 7, fontSize: 11, letterSpacing: "0.16em", fontWeight: 700, color: COLORS.muted }}>
            EMAIL
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" style={{
              width: "100%", boxSizing: "border-box", padding: "13px 14px", borderRadius: 12,
              border: `1px solid ${COLORS.cyan}66`, background: COLORS.void, color: COLORS.cyanHi,
              font: "inherit", fontSize: 15, letterSpacing: "normal", outline: "none",
            }} />
          </label>
          <label style={{ display: "grid", gap: 7, fontSize: 11, letterSpacing: "0.16em", fontWeight: 700, color: COLORS.muted }}>
            PASSWORD
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} autoComplete={mode === "signin" ? "current-password" : "new-password"} style={{
              width: "100%", boxSizing: "border-box", padding: "13px 14px", borderRadius: 12,
              border: `1px solid ${COLORS.cyan}66`, background: COLORS.void, color: COLORS.cyanHi,
              font: "inherit", fontSize: 15, letterSpacing: "normal", outline: "none",
            }} />
          </label>
          <button type="submit" disabled={Boolean(busy)} style={{
            ...socialButton,
            background: COLORS.yellow,
            border: `1px solid ${COLORS.yellow}`,
            color: COLORS.void,
            fontWeight: 800,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            opacity: busy ? 0.7 : 1,
          }}>
            {busy === "email" ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>

        {message && <p role="alert" style={{ margin: "18px 0 0", color: COLORS.yellow, fontSize: 13, lineHeight: 1.5, textAlign: "center" }}>{message}</p>}

        <button type="button" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setMessage(""); }} style={{
          display: "block", margin: "22px auto 0", padding: 6, background: "transparent", border: "none",
          color: COLORS.cyan, font: "inherit", fontSize: 13, cursor: "pointer", textDecoration: "underline",
        }}>
          {mode === "signin" ? "Need an account? Create one" : "Already have an account? Sign in"}
        </button>
      </section>
    </main>
  );
}

export default function AuthGate({ children }) {
  const [session, setSession] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setReady(true);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setReady(true);
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  if (!ready) {
    return <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: COLORS.void, color: COLORS.cyan, fontFamily: "'DM Sans','Inter',sans-serif", fontSize: 12, letterSpacing: "0.24em", fontWeight: 800 }}>LOADING THE MK16</div>;
  }
  if (!session) return <AuthScreen />;
  return children({ signOut: () => supabase.auth.signOut() });
}
