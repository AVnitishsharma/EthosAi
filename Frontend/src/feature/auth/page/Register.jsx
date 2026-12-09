import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import { useAuth } from "../hook/useAuth";
export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();
  const { HandleRegister } = useAuth();
  const { loading, error, user } = useSelector((state) => state.auth);

  async function handleSubmit(e) {
    e.preventDefault();
    setLocalError("");

    if (password !== confirmPassword) {
      setLocalError("Passwords do not match.");
      return;
    }

    try {
      await HandleRegister({ email, username, password });
      navigate("/"); // registration ke baad jis route par bhejna ho
    } catch {
      error: "register me errer aa rha ha "
    }
  }

  if(!loading && user){
    return navigate("/")
  }

  const displayError = localError || error;

  return (
    <div className="h-screen flex bg-[#080D0E] text-white">

      {/* LEFT SIDE - REGISTER FORM */}
      <div className="w-full lg:w-1/2 min-h-screen flex items-center justify-center px-6 py-10 bg-[#0B1112]">

        <div className="w-full max-w-sm">

          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-9">
            <div className="w-9 h-9 rounded-lg bg-[#64F5D2] flex items-center justify-center">
              <span className="text-[#071311] text-xl">✦</span>
            </div>
            <h1 className="text-xl font-bold">
              ETHOS <span className="text-[#64F5D2]">AI</span>
            </h1>
          </div>

          {/* Heading */}
          <div className="mb-7">
            <p className="text-[#64F5D2] text-[10px] tracking-[0.3em] font-semibold mb-4">
              GET STARTED TODAY
            </p>

            <h2 className="text-3xl font-semibold tracking-tight mb-3">
              Create your <span className="text-[#64F5D2]">account.</span>
            </h2>

            <p className="text-[#849790] text-sm">
              Join Ethos AI and experience intelligence without limits.
            </p>
          </div>

          {/* Register Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Error Alert */}
            {displayError && (
              <div className="px-4 py-2.5 rounded-lg bg-red-500/10 border border-red-500/40 text-xs text-red-300">
                {displayError}
              </div>
            )}

            {/* Username / Full Name */}
            <div>
              <label className="block text-xs text-[#C0D0CA] mb-2.5">
                Username
              </label>

              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
                className="w-full px-4 py-3 rounded-lg bg-[#131D1E] border border-[#263B37] text-sm text-white placeholder-[#62746E] outline-none focus:border-[#64F5D2]/70 transition-all"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs text-[#C0D0CA] mb-2.5">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 rounded-lg bg-[#131D1E] border border-[#263B37] text-sm text-white placeholder-[#62746E] outline-none focus:border-[#64F5D2]/70 transition-all"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs text-[#C0D0CA] mb-2.5">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  required
                  className="w-full px-4 py-3 pr-12 rounded-lg bg-[#131D1E] border border-[#263B37] text-sm text-white placeholder-[#62746E] outline-none focus:border-[#64F5D2]/70 transition-all"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#829790] hover:text-[#64F5D2]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? "◉" : "◎"}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs text-[#C0D0CA] mb-2.5">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  required
                  className="w-full px-4 py-3 pr-12 rounded-lg bg-[#131D1E] border border-[#263B37] text-sm text-white placeholder-[#62746E] outline-none focus:border-[#64F5D2]/70 transition-all"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#829790] hover:text-[#64F5D2]"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? "◉" : "◎"}
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2 pt-1">
              <input
                type="checkbox"
                required
                className="mt-0.5 accent-[#64F5D2]"
              />

              <p className="text-[11px] text-[#849790] leading-relaxed">
                I agree to the{" "}
                <a href="/terms" className="text-[#64F5D2] hover:text-white">
                  Terms & Conditions
                </a>{" "}
                and{" "}
                <a href="/privacy" className="text-[#64F5D2] hover:text-white">
                  Privacy Policy
                </a>.
              </p>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-[#64F5D2] text-[#071311] text-sm font-semibold hover:bg-[#8BFFE3] hover:shadow-[0_0_20px_rgba(100,245,210,0.15)] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
            >
              {loading ? "Creating Account..." : "Create Account →"}
            </button>

          </form>

          {/* Login Link */}
          <div className="mt-6 text-center text-xs text-[#849790]">
            Already have an account?

            <a
              href="/login"
              className="ml-1.5 text-[#64F5D2] font-semibold hover:text-white transition"
            >
              Sign In
            </a>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-5 border-t border-white/[0.06] text-center">
            <p className="text-[9px] text-[#52645E] tracking-wider">
              SECURE REGISTRATION · POWERED BY ETHOS AI
            </p>
          </div>

        </div>
      </div>

      {/* RIGHT SIDE - ANIMATED AI DESIGN */}
      <div className="hidden lg:flex w-1/2 min-h-screen flex-col justify-between p-12 bg-[#080D0E] relative overflow-hidden">

        {/* BACKGROUND GRID */}
        <div
          className="absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage:
              "linear-gradient(#64F5D2 1px, transparent 1px), linear-gradient(90deg, #64F5D2 1px, transparent 1px)",
            backgroundSize: "45px 45px"
          }}
        />

        {/* BACKGROUND GLOW */}
        <div className="absolute -top-20 right-0 w-96 h-96 bg-[#64F5D2]/10 blur-[130px] rounded-full" />

        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#64F5D2]/10 blur-[130px] rounded-full" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#64F5D2]/[0.04] blur-[100px] rounded-full" />

        {/* FLOATING BACKGROUND PARTICLES */}
        <div className="absolute top-[20%] right-[15%] w-2 h-2 rounded-full bg-[#64F5D2] shadow-[0_0_20px_#64F5D2] animate-float" />

        <div className="absolute top-[45%] left-[12%] w-3 h-3 rounded-full bg-[#64F5D2]/50 shadow-[0_0_20px_#64F5D2] animate-float" />

        <div className="absolute bottom-[25%] right-[20%] w-2 h-2 rounded-full bg-[#64F5D2] shadow-[0_0_15px_#64F5D2] animate-float" />

        {/* LOGO */}
        <div className="relative z-10 flex items-center gap-2.5">

          <div className="w-9 h-9 rounded-lg bg-[#64F5D2] flex items-center justify-center">
            <span className="text-[#071311] text-xl">✦</span>
          </div>

          <h1 className="text-xl font-bold tracking-wider">
            ETHOS <span className="text-[#64F5D2]">AI</span>
          </h1>

        </div>

        {/* MAIN CONTENT */}
        <div className="relative z-10 flex-1 flex flex-col justify-center">

          <p className="text-[#64F5D2] text-[10px] tracking-[0.3em] font-semibold mt-2 mb-3">
            YOUR FUTURE STARTS HERE
          </p>

          <h2 className="text-4xl xl:text-5xl font-semibold tracking-tight leading-tight mb-3">
            Think beyond.
            <span className="block text-[#64F5D2]">
              Create what's next.
            </span>
          </h2>

          <p className="text-[#8C9F99] text-sm leading-relaxed max-w-sm">
            Step into a world where ideas evolve,
            possibilities expand and intelligence
            becomes your greatest advantage.
          </p>

          {/* ANIMATED AI ARTWORK */}
          <div className="relative w-full h-[390px] flex items-center justify-center overflow-hidden">

            {/* CENTER GLOW */}
            <div className="absolute w-72 h-72 bg-[#64F5D2]/10 blur-[90px] rounded-full animate-pulse-glow" />

            {/* SCANNING LINE */}
            <div className="absolute inset-x-0 h-full overflow-hidden pointer-events-none">
              <div className="absolute left-0 w-full h-px bg-gradient-to-r from-transparent via-[#64F5D2]/60 to-transparent animate-scan" />
            </div>

            {/* OUTER ROTATING RING */}
            <div className="absolute w-[340px] h-[340px] rounded-full border border-[#64F5D2]/15 animate-rotate-slow">

              <div className="absolute top-1/2 -left-1.5 w-3 h-3 rounded-full bg-[#64F5D2] shadow-[0_0_20px_#64F5D2]" />

              <div className="absolute top-8 right-12 w-2 h-2 rounded-full bg-[#64F5D2]/70" />

            </div>

            {/* SECOND ROTATING RING */}
            <div className="absolute w-[280px] h-[280px] rounded-full border border-dashed border-[#64F5D2]/25 animate-rotate-reverse">

              <div className="absolute top-1/2 -right-1.5 w-3 h-3 rounded-full bg-[#64F5D2] shadow-[0_0_20px_#64F5D2]" />

            </div>

            {/* ROTATING DIAMOND */}
            <div className="absolute w-64 h-64 border border-[#64F5D2]/40 rotate-45 rounded-[35px] animate-rotate-slow shadow-[0_0_50px_rgba(100,245,210,0.08)]" />

            {/* INNER DIAMOND */}
            <div className="absolute w-44 h-44 border-2 border-[#64F5D2]/50 rotate-45 rounded-[25px] animate-rotate-reverse" />

            {/* CENTER LIGHT */}
            <div className="absolute w-32 h-32 rounded-full bg-[#64F5D2]/20 blur-[45px] animate-pulse-glow" />

            {/* AI CORE */}
            <div className="relative z-10 w-24 h-24 rounded-full border border-[#64F5D2]/80 bg-[#10221F] flex items-center justify-center animate-pulse-glow">

              <span className="text-[#64F5D2] text-6xl">
                ✦
              </span>

            </div>

            {/* ORBITING DOT */}
            <div className="absolute w-3 h-3 rounded-full bg-[#64F5D2] shadow-[0_0_20px_#64F5D2] animate-orbit" />

            {/* FLOATING PARTICLES */}
            <div className="absolute top-[12%] left-[20%] w-2 h-2 rounded-full bg-[#64F5D2] animate-float" />

            <div className="absolute top-[30%] right-[12%] w-3 h-3 rounded-full bg-[#64F5D2]/70 animate-float" style={{ animationDelay: "1s" }} />

            <div className="absolute bottom-[15%] left-[18%] w-2 h-2 rounded-full bg-[#64F5D2] animate-float" style={{ animationDelay: "2s" }} />

            <div className="absolute bottom-[20%] right-[22%] w-2 h-2 rounded-full bg-[#64F5D2]/80 animate-float" style={{ animationDelay: "3s" }} />

            <div className="absolute top-[50%] left-[8%] w-1.5 h-1.5 rounded-full bg-[#64F5D2] animate-shimmer" />

            <div className="absolute top-[65%] right-[8%] w-1.5 h-1.5 rounded-full bg-[#64F5D2] animate-shimmer" />

            {/* LEFT LABEL */}
            <div className="absolute top-[25%] left-0">
              <p className="text-[9px] tracking-[0.2em] text-[#64F5D2]">
                INNOVATION
              </p>
              <div className="w-12 h-px bg-[#64F5D2]/50 mt-2" />
            </div>

            {/* RIGHT LABEL */}
            <div className="absolute bottom-[25%] right-0 text-right">
              <p className="text-[9px] tracking-[0.2em] text-[#64F5D2]">
                INTELLIGENCE
              </p>
              <div className="w-12 h-px bg-[#64F5D2]/50 mt-2 ml-auto" />
            </div>

          </div>

          {/* FEATURES */}
          <div className="flex flex-wrap gap-x-6 gap-y-3">

            {[
              "One intelligent platform",
              "Ideas without boundaries",
              "A smarter tomorrow"
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">

                <span className="text-[#64F5D2] text-xs">✦</span>

                <span className="text-xs text-[#B0C0BB]">
                  {item}
                </span>

              </div>
            ))}

          </div>

        </div>

        {/* FOOTER */}
        <div className="relative z-10 flex justify-between items-center border-t border-white/[0.06] pt-5">

          <p className="text-[9px] text-[#52645E] tracking-wider">
            INTELLIGENCE FOR EVERY POSSIBILITY
          </p>

          <span className="text-[#64F5D2] text-xs">
            ETHOS AI ✦
          </span>

        </div>

      </div>

    </div>
  );
}