"use client";

import React, { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Icon from "@/components/Icon";

export default function OwnerSettingsPage() {
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    appointmentReminders: true,
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: "public",
    allowDoctorContact: "yes",
  });

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
    setPasswordError("");
    setPasswordSuccess(false);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess(false);

    if (passwordForm.newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters");
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("Confirm password does not match");
      return;
    }
    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      setPasswordError("All fields are required");
      return;
    }

    setPasswordSuccess(true);
    setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
  };

  const handleNotificationToggle = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePrivacyChange = (key, value) => {
    setPrivacy((prev) => ({ ...prev, [key]: value }));
  };

  const handleDeleteAccount = () => {
    if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      alert("Delete account is a frontend-only demo. No changes were made.");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* 1. Header */}
      <div>
        <h1 className="text-3xl font-bold text-base-content">Settings</h1>
      </div>

      {/* 2. Change Password Section */}
      <Card
        title="Change Password"
        className="bg-base-100 shadow-lg border border-base-200"
      >
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          {passwordError && (
            <div className="alert alert-error text-sm py-2 rounded-lg">
              <Icon name="AlertCircle" size={18} />
              <span>{passwordError}</span>
            </div>
          )}
          {passwordSuccess && (
            <div className="alert alert-success text-sm py-2 rounded-lg">
              <Icon name="CheckCircle" size={18} />
              <span>Password updated successfully (demo only)</span>
            </div>
          )}
          <Input
            label="Current Password"
            type="password"
            name="currentPassword"
            placeholder="••••••••"
            value={passwordForm.currentPassword}
            onChange={handlePasswordChange}
          />
          <Input
            label="New Password"
            type="password"
            name="newPassword"
            placeholder="••••••••"
            value={passwordForm.newPassword}
            onChange={handlePasswordChange}
          />
          <Input
            label="Confirm New Password"
            type="password"
            name="confirmPassword"
            placeholder="••••••••"
            value={passwordForm.confirmPassword}
            onChange={handlePasswordChange}
          />
          <Button type="submit" variant="primary">
            Change Password
          </Button>
        </form>
      </Card>

      {/* 3. Notification Preferences */}
      <Card
        title="Notification Preferences"
        className="bg-base-100 shadow-lg border border-base-200"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-base-content">Email Notifications</p>
              <p className="text-sm text-base-content/60">Receive updates and important account emails</p>
            </div>
            <input
              type="checkbox"
              className="toggle toggle-primary"
              checked={notifications.emailNotifications}
              onChange={() => handleNotificationToggle("emailNotifications")}
            />
          </div>
          <div className="divider my-0"></div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-base-content">Appointment Reminders</p>
              <p className="text-sm text-base-content/60">Get reminded about upcoming appointments</p>
            </div>
            <input
              type="checkbox"
              className="toggle toggle-primary"
              checked={notifications.appointmentReminders}
              onChange={() => handleNotificationToggle("appointmentReminders")}
            />
          </div>
        </div>
      </Card>

      {/* 4. Privacy Settings */}
      <Card
        title="Privacy Settings"
        className="bg-base-100 shadow-lg border border-base-200"
      >
        <div className="space-y-4">
          <div>
            <p className="font-medium text-base-content mb-2">Profile Visibility</p>
            <div className="flex gap-4">
              <label className="label cursor-pointer gap-2">
                <input
                  type="radio"
                  name="profileVisibility"
                  className="radio radio-primary"
                  checked={privacy.profileVisibility === "public"}
                  onChange={() => handlePrivacyChange("profileVisibility", "public")}
                />
                <span className="label-text">Public</span>
              </label>
              <label className="label cursor-pointer gap-2">
                <input
                  type="radio"
                  name="profileVisibility"
                  className="radio radio-primary"
                  checked={privacy.profileVisibility === "private"}
                  onChange={() => handlePrivacyChange("profileVisibility", "private")}
                />
                <span className="label-text">Private</span>
              </label>
            </div>
          </div>
          <div className="divider my-0"></div>
          <div>
            <p className="font-medium text-base-content mb-2">Allow doctors to contact directly</p>
            <div className="flex gap-4">
              <label className="label cursor-pointer gap-2">
                <input
                  type="radio"
                  name="allowDoctorContact"
                  className="radio radio-primary"
                  checked={privacy.allowDoctorContact === "yes"}
                  onChange={() => handlePrivacyChange("allowDoctorContact", "yes")}
                />
                <span className="label-text">Yes</span>
              </label>
              <label className="label cursor-pointer gap-2">
                <input
                  type="radio"
                  name="allowDoctorContact"
                  className="radio radio-primary"
                  checked={privacy.allowDoctorContact === "no"}
                  onChange={() => handlePrivacyChange("allowDoctorContact", "no")}
                />
                <span className="label-text">No</span>
              </label>
            </div>
          </div>
        </div>
      </Card>

      {/* 5. Danger Zone */}
      <Card
        title="Danger Zone"
        className="bg-base-100 shadow-lg border border-error/30"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-medium text-base-content">Delete Account</p>
            <p className="text-sm text-base-content/60">Permanently delete your account and all data. This cannot be undone.</p>
          </div>
          <Button
            variant="error"
            onClick={handleDeleteAccount}
            className="shrink-0"
          >
            <Icon name="Trash2" size={18} />
            Delete Account
          </Button>
        </div>
      </Card>
    </div>
  );
}
