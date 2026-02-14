"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const { currentUser, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && currentUser) {
      if (currentUser.role === "owner") {
        router.replace("/dashboard/owner/my-pets");
      } else if (currentUser.role === "doctor") {
        router.replace("/dashboard/doctor/appointments");
      } else {
        // Fallback for undefined roles
        router.replace("/login");
      }
    }
  }, [currentUser, loading, router]);

  // Loading state while redirecting
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center">
      <span className="loading loading-spinner loading-lg text-primary mb-4"></span>
      <p className="text-base-content/60 animate-pulse">Redirecting to your dashboard...</p>
    </div>
  );
}