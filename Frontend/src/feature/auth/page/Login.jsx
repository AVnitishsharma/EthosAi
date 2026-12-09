import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import { useAuth } from "../hook/useAuth"; // apne path ke hisaab se adjust karein

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { HandleLogin } = useAuth();
  const { loading, error, user } = useSelector((state) => state.auth);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await HandleLogin({ email, password });
      navigate("/"); // login ke baad jis route par bhejna ho (e.g. "/dashboard" ya "/")
    } catch {
      error: "login krne me error aa rhi hai"
    }
  }

  if(!loading && user){
    return navigate("/")
  }

  return (
    <div className="min-h-screen flex bg-[#080D0E] text-white">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 min-h-screen
        flex-col justify-between p-12 bg-[#080D0E]">

        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#64F5D2]
            flex items-center justify-center">
            <span className="text-[#071311] text-xl">✦</span>
          </div>

          <h1 className="text-xl font-bold tracking-wider">
            ETHOS <span className="text-[#64F5D2]">AI</span>
          </h1>
        </div>

        {/* Main Content */}
        <div className="max-w-lg">

          <p className="text-[#64F5D2] text-[10px]
            tracking-[0.3em] font-semibold mb-5">
            THE NEXT GENERATION OF AI
          </p>

          <h2 className="text-4xl xl:text-5xl
            font-semibold tracking-tight leading-tight mb-5">
            Intelligence,
            <span className="block text-[#64F5D2]">
              without limits.
            </span>
          </h2>

          <p className="text-[#8C9F99] text-sm
            leading-relaxed max-w-sm">
            A smarter way to think, create and discover.
            Meet your intelligent companion for everything
            that matters.
          </p>

          {/* Artwork */}
          <div className="relative mt-8 mb-7 h-72 w-full
            rounded-xl overflow-hidden
            bg-gradient-to-br from-[#163C32]
            via-[#10221F] to-[#080D0E]
            border border-white/[0.06]">

            <div className="absolute w-60 h-60
              bg-[#64F5D2]/15 blur-[90px]
              rounded-full top-0 left-1/4" />

            <div className="absolute inset-0
              flex items-center justify-center">

              <div className="w-56 h-28 rounded-[50%]
                rotate-[-20deg] border-[14px]
                border-[#64F5D2]/20
                shadow-[0_0_40px_rgba(100,245,210,0.12)]" />

              <div className="absolute w-56 h-28
                rounded-[50%] rotate-[25deg]
                border-[10px] border-[#64F5D2]/40" />

              <div className="absolute w-56 h-28
                rounded-[50%] rotate-[108deg]
                border-[10px] border-[#64F5D2]/12" />

            </div>

            <div className="absolute bottom-4 left-5">
              <p className="text-[#64F5D2] text-[9px]
                tracking-[0.25em] mb-1">
                INTELLIGENCE REDEFINED
              </p>
              <p className="text-white text-xs font-medium">
                A new dimension of possibilities.
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-x-6 gap-y-3">

            {[
              "Intelligent conversations",
              "Limitless creativity",
              "Effortless productivity"
            ].map((item) => (
              <div key={item}
                className="flex items-center gap-2">
                <span className="text-[#64F5D2] text-xs">✦</span>
                <span className="text-xs text-[#B0C0BB]">
                  {item}
                </span>
              </div>
            ))}

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 min-h-screen
        flex items-center justify-center px-6 py-10
        bg-[#0B1112]">

        <div className="w-full max-w-sm">

          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center
            justify-center gap-2 mb-12">
            <div className="w-9 h-9 rounded-lg
              bg-[#64F5D2] flex items-center justify-center">
              <span className="text-[#071311] text-xl">✦</span>
            </div>
            <h1 className="text-xl font-bold">
              ETHOS <span className="text-[#64F5D2]">AI</span>
            </h1>
          </div>

          {/* Heading */}
          <div className="mb-8">

            <p className="text-[#64F5D2] text-[10px]
              tracking-[0.3em] font-semibold mb-4">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-semibold
              tracking-tight mb-3">
              Sign in to <span className="text-[#64F5D2]">
                Ethos.
              </span>
            </h2>

            <p className="text-[#849790] text-sm">
              Your intelligence journey continues here.
            </p>

          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Error Alert */}
            {error && (
              <div className="px-4 py-2.5 rounded-lg
                bg-red-500/10 border border-red-500/40
                text-xs text-red-300">
                {error}
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-xs
                text-[#C0D0CA] mb-2.5">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 rounded-lg
                  bg-[#131D1E] border border-[#263B37]
                  text-sm text-white
                  placeholder-[#62746E] outline-none
                  focus:border-[#64F5D2]/70
                  transition-all"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs
                text-[#C0D0CA] mb-2.5">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full px-4 py-3 pr-12
                    rounded-lg bg-[#131D1E]
                    border border-[#263B37]
                    text-sm text-white
                    placeholder-[#62746E] outline-none
                    focus:border-[#64F5D2]/70
                    transition-all"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2
                    -translate-y-1/2 text-[#829790]
                    hover:text-[#64F5D2] transition">

                  {showPassword ? (
                    <svg width="19" height="19"
                      viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="1.8"
                      strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 3l18 18" />
                      <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                      <path d="M9.9 5.2A10.8 10.8 0 0112 5
                        c5 0 8.5 4.5 9 7-.2 1.1-1 2.4-2.1 3.5" />
                      <path d="M6.6 6.6C4.3 8 2.5 10.5 3 12
                        c.5 2.5 4 7 9 7 1.2 0 2.3-.3 3.3-.8" />
                    </svg>
                  ) : (
                    <svg width="19" height="19"
                      viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="1.8"
                      strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3.6-7 10-7
                        10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}

                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <a href="/forgot-password"
                className="text-xs text-[#64F5D2]
                hover:text-white transition">
                Forgot Password?
              </a>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg
                bg-[#64F5D2] text-[#071311]
                text-sm font-semibold
                hover:bg-[#8BFFE3]
                hover:shadow-[0_0_20px_rgba(100,245,210,0.15)]
                disabled:opacity-60 disabled:cursor-not-allowed
                transition-all duration-300">

              {loading ? "Signing In..." : "Sign In to Ethos AI →"}

            </button>

          </form>

          {/* Register */}
          <div className="mt-7 text-center
            text-xs text-[#849790]">

            Don't have an account?

            <a href="/register"
              className="ml-1.5 text-[#64F5D2]
              font-semibold hover:text-white transition">
              Create Account
            </a>

          </div>

          {/* Footer */}
          <div className="mt-12 pt-5
            border-t border-white/[0.06]
            text-center">

            <p className="text-[9px] text-[#52645E]
              tracking-wider">
              SECURE ACCESS · POWERED BY ETHOS AI
            </p>

          </div>

        </div>
      </div>

    </div>
  );
}