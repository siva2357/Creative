import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      {/* Public Navigation Bar */}
      <header className="border-b border-zinc-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Public Page Links */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                alt="Creative Hub Logo"
                width={130}
                height={36}
                className="h-9 w-auto object-contain"
                priority
              />
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600">
              <Link href="/" className="hover:text-zinc-900 transition-colors">
                Home
              </Link>
              <Link href="/explore" className="hover:text-zinc-900 transition-colors">
                Explore
              </Link>
              <Link href="/features" className="hover:text-zinc-900 transition-colors">
                Features
              </Link>
              <Link href="/models" className="hover:text-zinc-900 transition-colors">
                Models
              </Link>
              <Link href="/pricing" className="hover:text-zinc-900 transition-colors">
                Pricing
              </Link>
            </nav>
          </div>

          {/* Login & Sign Up Action Buttons */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-zinc-700 hover:text-zinc-950 transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 rounded-lg transition-colors"
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      {/* Main Page Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
