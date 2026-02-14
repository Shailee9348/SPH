"use client";

import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { saveUser } from "@/utils/storage";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/Icon";

const SPECIALIZATION_OPTIONS = [
  "General Practitioner",
  "Surgeon",
  "Dentist",
  "Dermatologist",
  "Emergency Care",
  "Nutritionist",
];

export default function DoctorProfilePage() {
  const { currentUser } = useAuth();
  const fileInputRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    specialization: "General Practitioner",
    experience: "",
    clinicAddress: "",
    consultationFees: "",
    licenseNumber: "",
    certificate: "",
  });

  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({
        ...prev,
        name: currentUser.name || "",
        phone: currentUser.phone || "",
        specialization: currentUser.specialization || "General Practitioner",
        experience: currentUser.experience?.toString() ?? "",
        clinicAddress: currentUser.clinicAddress || "",
        consultationFees: currentUser.consultationFees?.toString() ?? "",
        licenseNumber: currentUser.licenseNumber || "",
        certificate: currentUser.certificate || "",
      }));
    }
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files && files[0]) {
      // Handle certificate upload (store as object URL for demo)
      const file = files[0];
      const objectUrl = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, certificate: objectUrl }));
    } else if (name) {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    if (error) setError("");
    if (success) setSuccess(false);
  };

  const handleSave = (e) => {
    e?.preventDefault();
    if (!currentUser) return;

    setIsLoading(true);
    setError("");
    setSuccess(false);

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
    if (!formData.experience.trim()) {
      setError("Years of Experience is required");
      setIsLoading(false);
      return;
    }
    const exp = parseInt(formData.experience, 10);
    if (isNaN(exp) || exp < 0) {
      setError("Experience must be a non-negative number");
      setIsLoading(false);
      return;
    }
    if (!formData.licenseNumber.trim()) {
      setError("License Number is required");
      setIsLoading(false);
      return;
    }
    if (!formData.certificate) {
      setError("Certificate upload is required");
      setIsLoading(false);
      return;
    }

    const updatedUser = {
      ...currentUser,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      specialization: formData.specialization,
      experience: exp,
      clinicAddress: formData.clinicAddress.trim(),
      consultationFees: formData.consultationFees ? parseFloat(formData.consultationFees) : null,
      licenseNumber: formData.licenseNumber.trim(),
      certificate: formData.certificate || currentUser.certificate,
      verificationStatus: currentUser.verificationStatus || "Pending",
    };

    saveUser(updatedUser);
    localStorage.setItem("pet_health_current_user", JSON.stringify(updatedUser));
    setSuccess(true);
    setIsLoading(false);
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

  const verificationStatus = currentUser.verificationStatus || "Pending";
  const statusBadgeColor = verificationStatus === "Verified" ? "success" : 
                           verificationStatus === "Rejected" ? "error" : "warning";

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content">Doctor Profile</h1>
          <p className="text-base-content/60 mt-1">
            Manage your professional information and credentials
          </p>
        </div>

        {/* Verification Status Badge */}
        <div className="flex items-center gap-3">
          <Badge 
            variant={statusBadgeColor} 
            size="lg"
          >
            {verificationStatus}
          </Badge>
        </div>
      </div>

      {/* Profile Card */}
      <Card
        title=""
        className="bg-base-100 shadow-lg border-t-4 border-accent"
      >
        <form onSubmit={handleSave} className="space-y-6">
          {error && (
            <div className="alert alert-error text-sm py-2 rounded-lg">
              <Icon name="AlertCircle" size={18} />
              <span>{error}</span>
            </div>
          )}

          {/* Full Name (Editable) */}
          <Input
            label="Full Name"
            type="text"
            name="name"
            placeholder="Dr. Sarah Smith"
            value={formData.name}
            onChange={handleChange}
            disabled={isLoading}
          />

          {/* Email (Read-only) */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Email Address</span>
              <span className="label-text-alt text-info text-xs">Read-only</span>
            </label>
            <div className="input input-bordered bg-base-200/50 pointer-events-none">
              {currentUser.email}
            </div>
          </div>

          {/* Phone Number (Mandatory) */}
          <Input
            label="Phone Number *"
            type="tel"
            name="phone"
            placeholder="9876543210"
            value={formData.phone}
            onChange={handleChange}
            disabled={isLoading}
            error={!formData.phone.trim() ? "Phone number is required" : ""}
          />

          {/* Years of Experience (Mandatory) */}
          <Input
            label="Years of Experience *"
            type="number"
            name="experience"
            placeholder="5"
            value={formData.experience}
            onChange={handleChange}
            disabled={isLoading}
            min="0"
          />

          {/* Specialization */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Specialization *</span>
            </label>
            <select
              name="specialization"
              className="select select-bordered w-full"
              value={formData.specialization}
              onChange={handleChange}
              disabled={isLoading}
            >
              {SPECIALIZATION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Clinic Address */}
          <Input
            label="Clinic Address"
            type="text"
            name="clinicAddress"
            placeholder="123 Medical Center Road, City"
            value={formData.clinicAddress}
            onChange={handleChange}
            disabled={isLoading}
          />

          {/* Consultation Fees (optional) */}
          <Input
            label="Consultation Fees"
            type="number"
            name="consultationFees"
            placeholder="500"
            value={formData.consultationFees}
            onChange={handleChange}
            disabled={isLoading}
            min="0"
            step="0.01"
          />

          {/* Certification Section */}
          <div className="border-t border-base-200 pt-6">
            <h3 className="text-lg font-semibold text-base-content mb-4">Certification</h3>
            <Input
              label="License Number *"
              type="text"
              name="licenseNumber"
              placeholder="VET-12345"
              value={formData.licenseNumber}
              onChange={handleChange}
              disabled={isLoading}
            />
            <div className="form-control w-full mt-4">
              <label className="label">
                <span className="label-text font-medium">Certificate Upload *</span>
                <span className="label-text-alt text-info text-xs">Required for verification</span>
              </label>
              <input
                ref={fileInputRef}
                type="file"
                name="certificate"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleChange}
                className="hidden"
              />
              {formData.certificate ? (
                <div className="flex flex-col md:flex-row items-start gap-4">
                  <div className="rounded-lg border border-base-200 overflow-hidden bg-base-200/30 max-h-24">
                    <img
                      src={formData.certificate}
                      alt="Certificate preview"
                      className="max-h-24 object-contain"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="success" size="sm">Uploaded</Badge>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={isLoading}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Icon name="Upload" size={14} />
                      Change
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  disabled={isLoading}
                  onClick={() => fileInputRef.current?.click()}
                  className="gap-2"
                >
                  <Icon name="Upload" size={16} />
                  Upload Certificate
                </Button>
              )}
            </div>
            <div className="mt-4">
              <span className="text-sm text-base-content/60">Verification Status: </span>
              <Badge variant={statusBadgeColor} size="sm">
                {verificationStatus}
              </Badge>
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-4">
            <Button
              type="submit"
              variant="accent"
              className="shadow-lg shadow-accent/20 hover:shadow-accent/30"
              isLoading={isLoading}
            >
              <Icon name="CheckCircle" size={18} />
              Save Profile
            </Button>
          </div>
        </form>
      </Card>

      {/* Success Message */}
      {success && !error && (
        <div className="bg-base-100 rounded-xl p-6 border border-base-200 shadow-sm text-center">
          <div className="bg-success/10 p-4 rounded-full mb-4 inline-flex">
            <Icon name="CheckCircle" size={32} className="text-success" />
          </div>
          <h3 className="text-lg font-bold text-success">Profile saved successfully!</h3>
          <p className="text-sm text-base-content/60 mt-2">Your information has been updated and saved to local storage.</p>
          <div className="mt-4">
            <Badge variant={statusBadgeColor} size="sm">
              Verification Status: {verificationStatus}
            </Badge>
          </div>
        </div>
      )}
    </div>
  );
}