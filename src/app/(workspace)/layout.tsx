"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Bell,
  LayoutDashboard,
  Image as ImageIcon,
  FileText,
  BookOpen,
  Video,
  Film,
  Folder,
  Layers,
  History,
  Coins,
  Settings,
  ChevronRight,
  User,
  LifeBuoy,
  LogOut,
  ChevronDown,
  Scissors,
} from "lucide-react";

const workspaceNavItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/image-generation", label: "Image Generation", icon: ImageIcon },
  { href: "/content-generation", label: "Content Generation", icon: FileText },
  { href: "/story-generation", label: "Story Generation", icon: BookOpen },
  { href: "/video-generation", label: "Video Generation", icon: Video },
  { href: "/animation-studio", label: "Animation Studio", icon: Film },
  { href: "/video-editor", label: "Video Editor", icon: Scissors },
  { href: "/projects", label: "Projects", icon: Folder },
  { href: "/assets", label: "Assets", icon: Layers },
  { href: "/history", label: "History", icon: History },
  { href: "/credits", label: "Credits", icon: Coins },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col text-zinc-900">
      {/* Top Navbar: Full Width at the very top */}
      <header className="h-16 bg-white border-b border-zinc-200 sticky top-0 z-40 flex items-center justify-between px-4 sm:px-6">
        {/* Left: Fixed Logo + "Creative Hub" + Hamburger Toggle + Breadcrumb */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link href="/dashboard" className="flex items-center gap-2.5 shrink-0">
            <Image
              src="/logo.png"
              alt="Creative Hub"
              width={32}
              height={32}
              className="h-8 w-8 object-contain shrink-0"
              priority
            />
            <span className="font-bold text-base tracking-tight text-zinc-900 whitespace-nowrap">
              Creative Hub
            </span>
          </Link>

          {/* Single Hamburger Toggle in Navbar */}
          <button
            onClick={() => {
              if (typeof window !== "undefined" && window.innerWidth < 1024) {
                setIsMobileOpen(!isMobileOpen);
              } else {
                setIsSidebarOpen(!isSidebarOpen);
              }
            }}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100 transition-colors"
            title="Toggle sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Breadcrumb separator & path */}
          <div className="hidden sm:flex items-center pl-3 border-l border-zinc-200 text-sm text-zinc-500">
            <span>Workspace</span>
            <ChevronRight className="w-4 h-4 mx-1.5 text-zinc-400" />
            <span className="font-medium text-zinc-900 capitalize">
              {pathname?.replace(/^\//, "").replace(/-/g, " ") || "Dashboard"}
            </span>
          </div>
        </div>

        {/* Right: Notifications & User Profile */}
        <div className="flex items-center gap-3">
          {/* Notification Button */}
          <button
            className="relative p-2 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          {/* User Profile Avatar with Dropdown */}
          <div className="relative pl-2 border-l border-zinc-200" ref={profileRef}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-zinc-100 transition-colors"
              title="User Profile Menu"
            >
              <div className="w-8 h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center text-xs font-semibold">
                <User className="w-4 h-4" />
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-xs font-medium text-zinc-900">Creator Studio</span>
                <span className="text-[11px] text-zinc-500">Pro Plan</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400 hidden sm:block" />
            </button>

            {/* Dropdown Menu */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-zinc-200 rounded-xl shadow-lg py-1.5 z-50 animate-in fade-in-50 duration-150">
                <div className="px-4 py-2 border-b border-zinc-100">
                  <p className="text-xs font-semibold text-zinc-900">Creator Studio</p>
                  <p className="text-[11px] text-zinc-500 truncate">creator@creativehub.ai</p>
                </div>

                <div className="py-1">
                  <Link
                    href="/profile"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 transition-colors"
                  >
                    <User className="w-4 h-4 text-zinc-500" />
                    <span>My Profile</span>
                  </Link>
                  <Link
                    href="/account-settings"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 transition-colors"
                  >
                    <Settings className="w-4 h-4 text-zinc-500" />
                    <span>Account Settings</span>
                  </Link>
                  <Link
                    href="/support-request"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 transition-colors"
                  >
                    <LifeBuoy className="w-4 h-4 text-zinc-500" />
                    <span>Support Request</span>
                  </Link>
                </div>

                <div className="border-t border-zinc-100 pt-1">
                  <Link
                    href="/login"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors"
                  >
                    <LogOut className="w-4 h-4 text-red-500" />
                    <span>Logout</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Workspace Body: Sidebar + Main Content (both beneath Navbar) */}
      <div className="flex-1 flex min-h-0">
        {/* Mobile Backdrop */}
        {isMobileOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-30 lg:hidden"
            onClick={() => setIsMobileOpen(false)}
          />
        )}

        {/* Sidebar beneath Navbar */}
        <aside
          className={`fixed lg:sticky top-16 bottom-0 left-0 z-30 h-[calc(100vh-4rem)] flex flex-col bg-white border-r border-zinc-200 transition-all duration-300 ease-in-out shrink-0 ${
            isSidebarOpen ? "w-64" : "w-20"
          } ${
            isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          {/* Sidebar Nav Links */}
          <nav className={`flex-1 p-3 space-y-1 ${isSidebarOpen ? "overflow-y-auto" : "overflow-visible"}`}>
            {workspaceNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`group relative flex items-center rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-zinc-900 text-white"
                      : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100"
                  } ${
                    isSidebarOpen ? "px-3 py-2.5 gap-3" : "h-11 w-11 mx-auto justify-center"
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span
                    className={`truncate whitespace-nowrap transition-all duration-200 origin-left ${
                      isSidebarOpen
                        ? "opacity-100 max-w-[180px] block"
                        : "opacity-0 max-w-0 hidden pointer-events-none"
                    }`}
                  >
                    {item.label}
                  </span>

                  {/* Floating Tooltip on hover when collapsed */}
                  {!isSidebarOpen && (
                    <div className="absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-zinc-900 text-white text-xs font-medium rounded-md whitespace-nowrap shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 z-50">
                      {item.label}
                      <div className="absolute -left-1 top-1/2 -translate-y-1/2 border-y-4 border-y-transparent border-r-4 border-r-zinc-900" />
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace Page Content */}
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto transition-all duration-300 ease-in-out min-w-0">
          <div className="w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
