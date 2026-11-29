"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  MessageCircle,
} from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-lg">

        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500">
            <MessageCircle size={30} className="text-white" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Welcome Back
          </h1>

          <p className="mt-2 text-gray-500">
            Login to your Chupchap account
          </p>
        </div>

        <form className="space-y-5">

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-300 bg-gray-50 px-4 transition focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100">
              <Mail size={20} className="shrink-0 text-gray-400" />

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent py-3.5 text-gray-900 outline-none placeholder:text-gray-400"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-300 bg-gray-50 px-4 transition focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100">
              <Lock size={20} className="shrink-0 text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full bg-transparent py-3.5 text-gray-900 outline-none placeholder:text-gray-400"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="shrink-0 text-gray-400 hover:text-gray-700"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-sm font-medium text-red-500 hover:text-red-600"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-red-500 py-3.5 font-semibold text-white transition hover:bg-red-600 active:scale-[0.98]"
          >
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
         <span> {`Don't have an account?`}</span>
          <Link
            href="/register"
            className="font-semibold text-red-500 hover:text-red-600 ml-2"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
