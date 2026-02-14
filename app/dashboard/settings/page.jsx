"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

/**
 * Role-based settings redirect.
 * Header "Settings" link points here; redirects to role-specific settings.
 */
export default function SettingsRedirectPage() {
  const { currentUser, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!currentUser) {
      router.replace("/login");
      return;
    }
    if (currentUser?.role === "doctor") {
      router.replace("/dashboard/doctor/settings");
    } else {
      router.replace("/dashboard/owner/settings");
    }
  }, [currentUser, loading, router]);

  return (
    <div className="min-h-[200px] flex items-center justify-center">
      <span className="loading loading-spinner loading-lg text-primary"></span>
    </div>
  );
}
