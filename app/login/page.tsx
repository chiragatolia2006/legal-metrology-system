"use client";

import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-sm font-bold text-blue-950">
              Government of India
            </p>
            <p className="text-xs text-slate-500">
              Ministry of Consumer Affairs, Food & Public Distribution
            </p>
          </div>

          <a
            href="/"
            className="text-sm font-medium text-blue-800 hover:underline"
          >
            ← Back to Home
          </a>
        </div>
      </header>

      {/* Login */}
      <section className="flex min-h-[calc(100vh-81px)] items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Title */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
              🔐
            </div>

            <h1 className="text-3xl font-bold text-blue-950">
              Officer Sign In
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Legal Metrology Compliance System
            </p>
          </div>

          {/* Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
            <form className="space-y-5">
              {/* Employee ID */}
              <div>
                <label
                  htmlFor="employeeId"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Employee ID
                </label>

                <input
                  id="employeeId"
                  type="text"
                  placeholder="Enter your Employee ID"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-xs font-semibold text-blue-700 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-20 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-blue-700"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Remember */}
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300"
                />
                Remember this device
              </label>

              {/* Sign In */}
              <button
                type="submit"
                className="w-full rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
              >
                Sign In
              </button>
            </form>

            {/* Security notice */}
            <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="text-xs leading-5 text-amber-900">
                <strong>Authorized access only.</strong> This system is
                intended for authorized Legal Metrology personnel. Activity
                may be monitored and recorded for security and audit purposes.
              </p>
            </div>
          </div>

          {/* Footer text */}
          <p className="mt-6 text-center text-xs text-slate-400">
            Department of Consumer Affairs • Government of India
          </p>
        </div>
      </section>
    </main>
  );
}