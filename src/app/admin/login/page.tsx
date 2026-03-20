"use client";
import React, { useState, useEffect, useRef } from "react";
import { Mail, Lock, LogIn, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import gsap from "gsap";

const AdminLoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance Animations
    const tl = gsap.timeline();
    tl.fromTo(
      containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: "power2.out" },
    );
    tl.fromTo(
      formRef.current,
      { y: 30, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.2)" },
      "-=0.5",
    );

    // Decorative floating blobs animation
    gsap.to(".blob", {
      x: "random(-40, 40)",
      y: "random(-40, 40)",
      duration: "random(4, 6)",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.5,
    });
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Successful login
        gsap.to(formRef.current, {
          scale: 0.9,
          opacity: 0,
          duration: 0.4,
          ease: "power2.in",
          onComplete: () => router.push("/admin/dashboard"),
        });
      } else {
        setError(data.error || "Login failed. Please check credentials.");
        // Shake animation for error
        gsap.to(formRef.current, {
          x: 10,
          duration: 0.1,
          repeat: 3,
          yoyo: true,
          ease: "power2.inOut",
          onComplete: () => {
            gsap.to(formRef.current, { x: 0, duration: 0.1 });
          },
        });
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden px-4 selection:bg-purple-500/30 selection:text-white"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0">
        <div className="blob absolute top-1/4 -left-20 w-80 h-80 bg-purple-600/20 blur-[120px] rounded-full" />
        <div className="blob absolute bottom-1/4 -right-20 w-80 h-80 bg-emerald-600/20 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[40px_40px]" />
      </div>

      {/* Login Card */}
      <div ref={formRef} className="w-full max-w-md z-10">
        <div className="bg-zinc-900/50 backdrop-blur-2xl border border-white/10 rounded-[32px] p-8 md:p-10 shadow-2xl relative overflow-hidden group">
          {/* Subtle light streak */}
          <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-4 shadow-inner">
              <ShieldCheck className="text-purple-400" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Admin Portal
            </h1>
            <p className="text-zinc-500 mt-2 text-sm">
              Secure access for administrative tasks
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-widest ml-1">
                Email Address
              </label>
              <div className="relative group/input">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-500 group-focus-within/input:text-purple-400 transition-colors">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="w-full bg-black/40 border border-white/5 text-white pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/10 transition-all placeholder:text-zinc-700"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-widest ml-1">
                Password
              </label>
              <div className="relative group/input">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-500 group-focus-within/input:text-purple-400 transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black/40 border border-white/5 text-white pl-12 pr-12 py-4 rounded-2xl focus:outline-none focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/10 transition-all placeholder:text-zinc-700"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-4 flex items-center text-zinc-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full relative group/btn overflow-hidden rounded-2xl p-0.5 font-bold"
            >
              <div className="absolute inset-0 bg-linear-to-r from-purple-600 to-indigo-600 transition-all duration-300 group-hover:btn/hover:opacity-100" />
              <div className="relative bg-zinc-950 rounded-[15px] px-8 py-4 flex items-center justify-center gap-3 transition-all duration-300 group-hover/btn:bg-transparent group-active/btn:scale-[0.98]">
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span className="text-white">Authorize Access</span>
                    <LogIn
                      size={20}
                      className="text-purple-400 group-hover/btn:text-white transition-colors"
                    />
                  </>
                )}
              </div>
            </button>
          </form>

          <div className="mt-8 text-center text-zinc-600 text-xs">
            &copy; {new Date().getFullYear()} Project EID. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
