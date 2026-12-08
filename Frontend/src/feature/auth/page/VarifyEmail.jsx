
import React from "react";
import { Link } from "react-router";
import { MailCheck, RefreshCw, LogOut } from "lucide-react";

const VerifyEmail = () => {
  // Temporary email: later Redux se lenge
  const email = "nitish@example.com";

  const handleResendEmail = () => {
    // Next step: Resend verification API integrate karenge
    console.log("Resend verification email");
  };

  const handleLogout = () => {
    // Next step: Existing logout functionality integrate karenge
    console.log("Logout");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4 py-10">

      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 p-8 shadow-2xl">

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-500/10">
            <MailCheck size={42} className="text-blue-400" />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-white">
            Verify your email
          </h1>

          <p className="mt-3 text-gray-400">
            One more step to get started!
          </p>
        </div>

        {/* Email */}
        <div className="rounded-xl border border-gray-700 bg-gray-800/70 p-4 text-center mb-6">
          <p className="text-xs uppercase tracking-wider text-gray-400">
            Verification link sent to
          </p>

          <p className="mt-2 break-all font-semibold text-blue-400">
            {email}
          </p>
        </div>

        {/* Instructions */}
        <div className="space-y-4 mb-7">
          <div className="flex items-start gap-3">
            <MailCheck className="mt-1 text-blue-400" size={20} />
            <p className="text-sm text-gray-300">
              Check your inbox and spam folder for the verification email.
            </p>
          </div>

          <div className="flex items-start gap-3">
            <RefreshCw className="mt-1 text-blue-400" size={20} />
            <p className="text-sm text-gray-300">
              Click the verification link to activate your account.
            </p>
          </div>
        </div>

        {/* Resend Button */}
        <button
          onClick={handleResendEmail}
          className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Resend verification email
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-700 py-3 text-gray-300 transition hover:bg-gray-800"
        >
          <LogOut size={18} />
          Logout
        </button>

        <p className="mt-6 text-center text-xs text-gray-500">
          Didn't receive the email? Check your spam folder.
        </p>

      </div>
    </div>
  );
};

export default VerifyEmail;
