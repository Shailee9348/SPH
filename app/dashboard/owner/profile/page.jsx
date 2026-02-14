"use client";

import React, { useState, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { saveUser } from "@/utils/storage";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Icon from "@/components/Icon";

export default function OwnerProfilePage() {
  const { currentUser } = useAuth();
  const fileInputRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    name: currentUser?.name || "",
    phone: currentUser?.phone || "",
    address: currentUser?.address || "",
    profilePicture: currentUser?.profilePicture || currentUser?.avatar || ""
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files && files[0]) {
      // Handle profile picture upload (store as object URL for demo)
      const file = files[0];
      const objectUrl = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, profilePicture: objectUrl }));
    } else if (name) {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    if (error) setError("");
  };

  const handleSave = async () => {
    if (!currentUser) return;

    setIsLoading(true);
    setError("");

    try {
      // Basic validation
      if (!formData.name.trim()) {
        setError("Full Name is required");
        setIsLoading(false);
        return;
      }

      if (!formData.phone.trim()) {
        setError("Phone Number is required");
        setIsLoading(false);
        return;
      }

      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(formData.phone)) {
        setError("Enter a valid 10-digit phone number");
        setIsLoading(false);
        return;
      }

      // Update user in storage
      const updatedUser = {
        ...currentUser,
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        avatar: formData.profilePicture || currentUser.avatar,
        profilePicture: formData.profilePicture || currentUser.avatar
      };

      saveUser(updatedUser);

      // Update localStorage session
      localStorage.setItem("pet_health_current_user", JSON.stringify(updatedUser));

    } catch (err) {
      setError("Failed to update profile. Please try again.");
      console.error(" profile save error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="alert alert-error rounded-lg">
          <Icon name="AlertCircle" size={24} />
          Please log in to view your profile
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* 1. Header */}
      <div>
        <h1 className="text-3xl font-bold text-base-content">My Profile</h1>
      </div>

      {/* Profile Card */}
      <Card 
        title=""
        className="bg-base-100 shadow-lg border-t-4 border-secondary"
      >
        <form className="space-y-6">
          {error && (
            <div className="alert alert-error text-sm py-2 rounded-lg">
              <Icon name="AlertCircle" size={18} />
              <span>{error}</span>
            </div>
          )}

          {/* 2. Profile Picture Section */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Profile Picture</span>
            </label>
            <div className="flex flex-col md:flex-row items-start gap-4">
              <div className="avatar">
                <div className="w-24 h-24 rounded-full ring ring-base-200 ring-offset-base-100 ring-offset-2 overflow-hidden bg-base-200">
                  <img 
                    src={formData.profilePicture || currentUser.avatar || `https://i.pravatar.cc/150?u=${currentUser?.email}`} 
                    alt="Profile Picture"
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleChange}
              />
              <Button
                type="button"
                variant="primary"
                size="sm"
                disabled={isLoading}
                onClick={() => fileInputRef.current?.click()}
                className="gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30"
              >
                <Icon name="Upload" size={16} />
                Upload
              </Button>
            </div>
          </div>

          {/* 3. Personal Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-base-content border-b border-base-200 pb-2">
              Personal Information
            </h3>
            <Input
              label="Full Name *"
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              disabled={isLoading}
            />
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Email Address</span>
                <span className="label-text-alt text-info text-xs">Read-only</span>
              </label>
              <div className="input input-bordered bg-base-200/50 pointer-events-none">
                {currentUser.email}
              </div>
            </div>
            <Input
              label="Phone Number *"
              type="tel"
              name="phone"
              placeholder="9876543210"
              value={formData.phone}
              onChange={handleChange}
              disabled={isLoading}
            />
            <Input
              label="Address"
              type="text"
              name="address"
              placeholder="123 Pet Street, City"
              value={formData.address}
              onChange={handleChange}
              disabled={isLoading}
            />
          </div>

          {/* 4. Account Info Section (Display Only) */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-base-content border-b border-base-200 pb-2">
              Account Info
            </h3>
            <div className="flex flex-wrap gap-4">
              <div>
                <span className="text-sm text-base-content/60">Role:</span>
                <span className="ml-2 font-medium">Pet Owner</span>
              </div>
              <div>
                <span className="text-sm text-base-content/60">Member Since:</span>
                <span className="ml-2 font-medium">January 2024</span>
              </div>
            </div>
          </div>

          {/* 5. Save Button */}
          <div className="pt-4">
            <Button
              type="button"
              variant="secondary"
              className="shadow-lg shadow-secondary/20 hover:shadow-secondary/30"
              isLoading={isLoading}
              onClick={handleSave}
            >
              <Icon name="CheckCircle" size={18} />
              Update Profile
            </Button>
          </div>
        </form>
      </Card>

      {/* Success Message (shown after save) */}
      {!isLoading && !error && formData.name === currentUser?.name && (
        <div className="bg-base-100 rounded-xl p-6 border border-base-200 shadow-sm text-center">
          <div className="bg-success/10 p-4 rounded-full mb-4">
            <Icon name="CheckCircle" size={32} className="text-success" />
          </div>
          <h3 className="text-lg font-bold text-success">Profile updated successfully!</h3>
          <p className="text-sm text-base-content/60 mt-2">Your information has been updated</p>
        </div>
      )}
    </div>
  );
}