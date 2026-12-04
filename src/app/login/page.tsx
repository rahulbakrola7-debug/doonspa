"use client";

import { useState } from "react";
import { signIn } from "@/auth/auth";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-background">
      <div className="max-w-md mx-auto px-4 py-12">
        <div className="spa-card p-8 max-w-md mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-6 text-center">
            Welcome Back
          </h2>
          {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded mb-6">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="spa-input w-full rounded-xl px-4 py-3 border border-muted/50 focus:border-primary focus:outline-none transition-colors"
                placeholder="hello@doonspa.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="spa-input w-full rounded-xl px-4 py-3 border border-muted/50 focus:border-primary focus:outline-none transition-colors"
                placeholder="Enter your password"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`btn-spa-primary w-full px-8 py-3 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
            <p className="text-center text-sm text-muted-foreground">
              Don&apos;t have an account? <Link href="/signup" className="font-medium text-primary hover:underline">Sign Up</Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}