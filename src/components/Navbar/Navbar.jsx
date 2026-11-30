"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Navbar = ({ children }) => {
  const pathname = usePathname();

  const menu = [
    {
      name: "Home",
      href: "/",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9v12h14V9" />
          <path d="M9 21v-7h6v7" />
        </svg>
      ),
    },
    {
      name: "Chats",
      href: "/chats",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5Z" />
        </svg>
      ),
    },
    {
      name: "Groups",
      href: "/groups",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <circle cx="9" cy="7" r="4" />
          <path d="M3 21v-2a6 6 0 0 1 12 0v2" />
          <path d="M16 3.1a4 4 0 0 1 0 7.8" />
          <path d="M21 21v-2a6 6 0 0 0-4-5.7" />
        </svg>
      ),
    },
    {
      name: "Find People",
      href: "/findpeople",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <circle cx="9" cy="7" r="4" />
          <path d="M3 21v-2a6 6 0 0 1 12 0v2" />
          <path d="M16 3.1a4 4 0 0 1 0 7.8" />
          <path d="M21 21v-2a6 6 0 0 0-4-5.7" />
        </svg>
      ),
    },

    {
      name: "Settings",
      href: "/settings",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
          <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4 1.4-1.1a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen ">
      {/* Navbar */}
      <nav className="navbar fixed top-0 z-50 w-full bg-base-100 shadow-sm">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-2xl bg-red-500">
            <MessageCircle size={20} className="text-white" />
          </div>

          <div className="hidden md:flex px-2 text-2xl font-bold">Chupchap</div>
        </Link>

        {/* Search */}
        <label className="input ml-auto w-40 sm:w-64 rounded-full">
          <svg
            className="h-[1em] opacity-50 "
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>

          <input type="search" placeholder="Search" />
        </label>

        {/* Profile Picture */}
        <Link href="/profile">
          <div className="avatar ml-3 mr-3">
            <div className="w-10 rounded-full">
              <img
                alt="Profile"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
        </Link>
      </nav>

      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-16 hidden h-[calc(100vh-4rem)] w-56 border border-base-300 bg-base-100 lg:flex lg:flex-col">
        {/* Sidebar Logo */}

        {/* Desktop Menu */}
        <ul className="menu w-full flex-1 gap-2 px-3">
          {menu.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 rounded-lg py-3 ${
                  pathname === item.href
                    ? "bg-red-500 text-primary-content"
                    : ""
                }`}
              >
                {item.icon}

                <span>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="pt-16 pb-20 lg:ml-64 lg:pb-0">
        <div className="p-4">{children}</div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around border-t border-base-300 bg-base-100 py-2 lg:hidden">
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 rounded-lg px-3 py-2 ${
              pathname === item.href ? "text-red-500" : "text-base-content/60"
            }`}
          >
            {item.icon}

            {/* <span className="text-xs">
              {item.name}
            </span> */}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Navbar;
// 1192360000626 -Act No 