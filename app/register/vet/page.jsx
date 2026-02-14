"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import Card from "@/components/ui/Card";
import Icon from "@/components/Icon";

export default function RegisterVetPage() {
  const router = useRouter();
  const { register } = useAuth();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    specialization: "",
    experience: "",
    bio: "",
    certificate: null
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const specializationOptions = [
    "General Practitioner",
    "Surgeon",
    "Dentist",
    "Dermatologist",
    "Emergency Care",
    "Nutritionist"
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      setFormData(prev => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.password ||
      !formData.specialization ||
      !formData.experience ||
      !formData.certificate
    ) {
      setError("All fields marked with * are required");
      return;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone)) {
      setError("Enter a valid 10-digit phone number");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (formData.experience < 0) {
      setError("Experience cannot be negative");
      return;
    }

    setIsLoading(true);

    try {
      const userData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        specialization: formData.specialization,
        experience: formData.experience,
        bio: formData.bio,
        certificate: formData.certificate,
        role: "doctor"
      };

      await register(userData);
      router.push("/dashboard/doctor");
    } catch (err) {
      setError(err.message || "Failed to create account");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="mb-6">
          <Link href="/login" className="btn btn-ghost btn-sm gap-2 pl-0 hover:bg-transparent">
            <Icon name="ArrowLeft" size={18} />
            Back to Login
          </Link>
        </div>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4">
            <Icon name="Stethoscope" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-base-content">Veterinarian Registration</h1>
          <p className="text-base-content/60 mt-2">Partner with us to provide world-class care</p>
        </div>

        <Card className="bg-base-100 shadow-xl border-t-4 border-accent">
          <form onSubmit={handleSubmit} className="space-y-4">

            {error && (
              <div className="alert alert-error text-sm py-2 rounded-lg">
                <Icon name="AlertCircle" size={18} />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4">
              <Input
                label="Full Name (with title) *"
                type="text"
                name="name"
                placeholder="Dr. Sarah Smith"
                value={formData.name}
                onChange={handleChange}
                disabled={isLoading}
                required
              />

              <Input
                label="Email Address *"
                type="email"
                name="email"
                placeholder="doctor@clinic.com"
                value={formData.email}
                onChange={handleChange}
                disabled={isLoading}
                required
              />

              <Input
                label="Phone Number *"
                type="tel"
                name="phone"
                placeholder="9876543210"
                value={formData.phone}
                onChange={handleChange}
                disabled={isLoading}
                required
              />
            </div>

            <Select
              label="Specialization *"
              name="specialization"
              options={specializationOptions}
              value={formData.specialization}
              onChange={handleChange}
              disabled={isLoading}
            />

            <Input
              label="Years of Experience *"
              type="number"
              name="experience"
              placeholder="5"
              value={formData.experience}
              onChange={handleChange}
              disabled={isLoading}
              min="0"
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Password *"
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                disabled={isLoading}
                required
              />
              <Input
                label="Confirm Password *"
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                disabled={isLoading}
                required
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">
                  Upload Medical Certificate *
                </span>
              </label>
              <input
                type="file"
                name="certificate"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleChange}
                disabled={isLoading}
                required
                className="file-input file-input-bordered w-full"
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Professional Bio (Optional)</span>
              </label>
              <textarea
                className="textarea textarea-bordered h-24 w-full focus:outline-offset-2"
                name="bio"
                placeholder="Tell us about your experience..."
                value={formData.bio}
                onChange={handleChange}
                disabled={isLoading}
              ></textarea>
            </div>

            <div className="pt-4">
              <Button
                type="submit"
                variant="accent"
                fullWidth
                isLoading={isLoading}
              >
                Create Vet Account
              </Button>
            </div>

            <p className="text-center text-sm text-base-content/60 mt-4">
              Looking for pet care? <Link href="/register/owner" className="link link-accent">Register as Owner</Link>
            </p>

          </form>
        </Card>
      </div>
    </div>
  );
}
