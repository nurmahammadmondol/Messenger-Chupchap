"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  MessageCircle,
} from "lucide-react";

export default function RegisterPage() {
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
            Create Account
          </h1>

          <p className="mt-2 text-gray-500">
            Join Chupchap and start chatting
          </p>
        </div>

        <form className="space-y-5">

          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-300 bg-gray-50 px-4 transition focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100">
              <User size={20} className="shrink-0 text-gray-400" />

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full bg-transparent py-3.5 text-gray-900 outline-none placeholder:text-gray-400"
                required
              />
            </div>
          </div>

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
                placeholder="Create a password"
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

          {/* Register Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-red-500 py-3.5 font-semibold text-white transition hover:bg-red-600 active:scale-[0.98]"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-red-500 hover:text-red-600"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
