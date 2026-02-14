"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Icon from "@/components/Icon";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      const user = await login(formData.email, formData.password);
      if (user?.role === "owner") {
        router.push("/dashboard/owner");
      } else if (user?.role === "doctor") {
        router.push("/dashboard/doctor");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setError(err.message || "Failed to login");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
            <Icon name="PawPrint" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-base-content">Welcome Back</h1>
          <p className="text-base-content/60 mt-2">Sign in to manage your pet's health</p>
        </div>

        <Card className="bg-base-100 shadow-xl border-t-4 border-primary">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="alert alert-error text-sm py-2 rounded-lg">
                <Icon name="AlertCircle" size={18} />
                <span>{error}</span>
              </div>
            )}

            <Input
              label="Email Address"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              disabled={isLoading}
              className="bg-base-50"
            />

            <div className="form-control w-full">
              <Input
                label="Password"
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                disabled={isLoading}
                className="bg-base-50"
                bottomRightLabel={
                  <Link href="#" className="link link-primary no-underline hover:underline">
                    Forgot Password?
                  </Link>
                }
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              isLoading={isLoading}
              className="mt-6"
            >
              Sign In
            </Button>
          </form>
          
          <div className="divider text-xs text-base-content/40 my-6">OR</div>

          <div className="text-center space-y-3">
            <p className="text-sm text-base-content/70">Don't have an account?</p>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/register/owner" className="w-full">
                <Button variant="outline" fullWidth className="gap-2 h-auto py-3 text-sm">
                  <Icon name="User" size={18} />
                  Pet Owner
                </Button>
              </Link>
              <Link href="/register/vet" className="w-full">
                <Button variant="outline" fullWidth className="gap-2 h-auto py-3 text-sm">
                  <Icon name="Stethoscope" size={18} />
                  Veterinarian
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}