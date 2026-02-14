"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Icon from "@/components/Icon";

const Sidebar = ({ className = "" }) => {
  const { currentUser } = useAuth();
  const pathname = usePathname();

  // Define navigation links based on user roles
  const ownerLinks = [
    { href: "/dashboard/owner/my-pets", label: "My Pets", icon: "Cat" },
    { href: "/dashboard/owner/appointments", label: "Book Appointment", icon: "Calendar" },
    { href: "/dashboard/owner/marketplace", label: "Marketplace", icon: "ShoppingBag" },
  ];

  const doctorLinks = [
    { href: "/dashboard/doctor/appointments", label: "Appointments", icon: "CalendarClock" },
    { href: "/dashboard/doctor/patients", label: "Patients", icon: "Users" },
    { href: "/dashboard/doctor/profile", label: "Profile", icon: "User" },
    { href: "/dashboard/doctor/settings", label: "Settings", icon: "Settings" },
  ];

  const navLinks = currentUser?.role === "doctor" ? doctorLinks : ownerLinks;

  return (
    <div className={`drawer-side z-40 ${className}`}>
      <label htmlFor="dashboard-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
      <aside className="bg-base-100 min-h-full w-80 p-4 border-r border-base-200">
        {/* Sidebar Header */}
        <div className="flex items-center gap-3 px-2 mb-8 mt-2">
          <div className="bg-primary/10 p-2 rounded-xl">
            <Icon name="PawPrint" size={28} className="text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Pet Health</h2>
            <p className="text-xs text-base-content/60 font-medium">Dashboard</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <ul className="menu menu-lg p-0 gap-2">
          {navLinks.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`
                    group flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200
                    ${isActive 
                      ? "bg-primary text-primary-content shadow-md shadow-primary/20 font-medium" 
                      : "hover:bg-base-200 text-base-content/70 hover:text-base-content"}
                  `}
                >
                  <Icon 
                    name={link.icon} 
                    size={20} 
                    className={isActive ? "text-primary-content" : "text-base-content/50 group-hover:text-base-content transition-colors"} 
                  />
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Bottom User Info (Mobile/Tablet visual cue mainly, usually hidden if header exists, but good for drawer completeness) */}
        <div className="absolute bottom-6 left-0 right-0 px-6">
          <div className="bg-base-200/50 rounded-2xl p-4 flex items-center gap-3">
            <div className="avatar">
              <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img 
                  src={currentUser?.avatar || `https://i.pravatar.cc/150?u=${currentUser?.email}`} 
                  alt={currentUser?.name} 
                />
              </div>
            </div>
            <div className="overflow-hidden">
              <p className="font-semibold text-sm truncate">{currentUser?.name}</p>
              <p className="text-xs text-base-content/50 capitalize truncate">{currentUser?.role}</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;