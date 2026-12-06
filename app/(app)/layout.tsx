"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useClerk, useUser } from "@clerk/nextjs";
import {
  LogOutIcon,
  MenuIcon,
  LayoutDashboardIcon,
  Share2Icon,
  UploadIcon,
  ImageIcon,
  SparklesIcon,
} from "lucide-react";

const sidebarItems = [
  { href: "/home", icon: LayoutDashboardIcon, label: "Home Page" },
  { href: "/social-share", icon: Share2Icon, label: "Social Share" },
  { href: "/video-upload", icon: UploadIcon, label: "Video Upload" },
];

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useClerk();
  const { user } = useUser();

  const handleLogoClick = () => {
    router.push("/");
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="app-shell drawer lg:drawer-open">
      <input
        id="sidebar-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={sidebarOpen}
        onChange={() => setSidebarOpen(!sidebarOpen)}
      />
      <div className="drawer-content flex min-h-screen flex-col">
        <header className="app-header sticky top-0 z-30 w-full">
          <div className="navbar mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex-none lg:hidden">
              <label
                htmlFor="sidebar-drawer"
                className="btn btn-square btn-ghost drawer-button text-base-content"
                aria-label="Open navigation menu"
              >
                <MenuIcon />
              </label>
            </div>
            <div className="flex-1">
              <Link href="/" onClick={handleLogoClick}>
                <span className="flex items-center gap-3 text-base font-semibold tracking-tight text-base-content sm:text-lg">
                  <span className="grid size-9 place-items-center rounded-xl bg-primary/15 text-primary">
                    <SparklesIcon className="size-5" />
                  </span>
                  Frameflow
                </span>
              </Link>
            </div>
            <div className="flex-none flex items-center space-x-4">
              {user && (
                <>
                  <div className="avatar">
                    <div className="w-8 h-8 rounded-full">
                      <img
                        src={user.imageUrl}
                        alt={
                          user.username || user.emailAddresses[0].emailAddress
                        }
                      />
                    </div>
                  </div>
                  <span className="hidden max-w-xs truncate text-sm text-base-content/70 sm:inline lg:max-w-md">
                    {user.username || user.emailAddresses[0].emailAddress}
                  </span>
                  <button
                    onClick={handleSignOut}
                    className="btn btn-ghost btn-circle"
                  >
                    <LogOutIcon className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
          </div>
        </header>
        <main className="flex-grow">
          <div className="mx-auto my-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
      <div className="drawer-side">
        <label htmlFor="sidebar-drawer" className="drawer-overlay"></label>
        <aside className="app-sidebar flex h-full w-64 flex-col">
          <div className="flex items-center gap-3 px-6 py-7">
            <span className="grid size-10 place-items-center rounded-xl bg-primary/15">
              <ImageIcon className="size-5 text-primary" />
            </span>
            <div>
              <p className="text-sm font-semibold">Media workspace</p>
              <p className="text-xs text-base-content/45">Your creative hub</p>
            </div>
          </div>
          <ul className="menu w-full flex-grow gap-1 px-3 text-sm text-base-content/65">
            {sidebarItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-colors ${
                    pathname === item.href
                      ? "border border-primary/15 bg-primary/10 text-primary"
                      : "hover:bg-white/[0.04] hover:text-base-content"
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="size-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          {user && (
            <div className="p-4">
              <button
                onClick={handleSignOut}
                className="btn btn-outline btn-error w-full rounded-xl"
              >
                <LogOutIcon className="mr-2 h-5 w-5" />
                Sign Out
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
