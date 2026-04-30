import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import Logo from "@/components/Logo";

interface Props {
  onLogin: () => void;
}

const AdminLogin = ({ onLogin }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      onLogin();
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 gap-8">
      <div className="logo-breathe">
        <Logo variant="icon" shine="loop" imgClassName="w-20 h-20 sm:w-24 sm:h-24" />
      </div>
      <div className="w-full max-w-sm border border-border/40 bg-card p-8">
        <h1 className="text-xl uppercase tracking-widest-xl font-light text-foreground text-center mb-8">
          Admin Login
        </h1>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-foreground/70 text-sm font-light mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-input border border-border/50 text-foreground px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
              required
            />
          </div>
          <div>
            <label className="block text-foreground/70 text-sm font-light mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-input border border-border/50 text-foreground px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
              required
            />
          </div>
          {error && <p className="text-red-500 text-xs">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full border border-gold text-gold uppercase tracking-widest-xl text-xs px-8 py-3 hover:bg-gold hover:text-primary-foreground transition-all font-light disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
