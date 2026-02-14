"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Icon from "@/components/Icon";

const Header = () => {
  const { currentUser, logout } = useAuth();

  return (
    <div className="navbar bg-base-100/90 backdrop-blur-md sticky top-0 z-30 border-b border-base-200 px-4 h-16">
      {/* Mobile Menu Trigger */}
      <div className="flex-none lg:hidden">
        <label
          htmlFor="dashboard-drawer"
          aria-label="open sidebar"
          className="btn btn-square btn-ghost"
        >
          <Icon name="Menu" size={24} />
        </label>
      </div>

      {/* Brand / Page Title (Visible on Mobile) */}
      <div className="flex-1 lg:hidden">
        <Link href="/dashboard" className="btn btn-ghost text-xl font-bold px-2">
          Pet Health
        </Link>
      </div>

      {/* Spacer for Desktop */}
      <div className="flex-1 hidden lg:block">
        {/* Optional: Add page title or breadcrumbs here if needed */}
      </div>

      {/* User Actions */}
      <div className="flex-none gap-2">
        {/* Notifications (Mockup) */}
        <button className="btn btn-ghost btn-circle btn-sm">
          <div className="indicator">
            <Icon name="Bell" size={20} />
            <span className="badge badge-xs badge-primary indicator-item"></span>
          </div>
        </button>

        {/* User Profile Dropdown */}
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar online"
          >
            <div className="w-10 rounded-full ring ring-base-200 ring-offset-base-100 ring-offset-2">
              <img
                alt={currentUser?.name || "User"}
                src={currentUser?.avatar || `https://i.pravatar.cc/150?u=${currentUser?.email}`}
              />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="mt-3 z-[1] p-2 shadow-lg menu menu-sm dropdown-content bg-base-100 rounded-box w-52 border border-base-200"
          >
            <li className="menu-title px-4 py-2">
              <span className="text-xs font-normal text-base-content/50">Signed in as</span>
              <span className="font-bold text-base-content block truncate">{currentUser?.email}</span>
            </li>
            <div className="divider my-0"></div>
            <li>
              <Link href="/dashboard/profile" className="justify-between">
                Profile
                <span className="badge badge-sm badge-ghost">New</span>
              </Link>
            </li>
            <li>
              <Link href="/dashboard/settings">Settings</Link>
            </li>
            <div className="divider my-0"></div>
            <li>
              <button onClick={logout} className="text-error hover:bg-error/10">
                <Icon name="LogOut" size={16} />
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;