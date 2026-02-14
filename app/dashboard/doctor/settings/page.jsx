"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { saveUser } from "@/utils/storage";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Icon from "@/components/Icon";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const CONSULTATION_TYPES = ["Online", "Offline", "Both"];

const DEFAULT_SETTINGS = {
  password: "",
  confirmPassword: "",
  workingDays: { Mon: true, Tue: true, Wed: true, Thu: true, Fri: true, Sat: false, Sun: false },
  startTime: "09:00",
  endTime: "18:00",
  consultationType: "Both",
  appointmentAlerts: true,
  paymentNotifications: true,
  emailNotifications: true,
};

export default function DoctorSettingsPage() {
  const { currentUser } = useAuth();
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const stored = typeof window !== "undefined" && localStorage.getItem("pet_health_doctor_settings");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setSettings((prev) => ({ ...prev, ...parsed }));
      } catch (_) {}
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => {
      if (type === "checkbox") {
        if (name.startsWith("day_")) {
          const day = name.replace("day_", "");
          return { ...prev, workingDays: { ...prev.workingDays, [day]: checked } };
        }
        return { ...prev, [name]: checked };
      }
      return { ...prev, [name]: value };
    });
    setError("");
    setSuccess(false);
  };

  const handleSave = (e) => {
    e?.preventDefault();
    setError("");
    setSuccess(false);
    setIsLoading(true);

    if (settings.password || settings.confirmPassword) {
      if (settings.password.length < 6) {
        setError("Password must be at least 6 characters");
        setIsLoading(false);
        return;
      }
      if (settings.password !== settings.confirmPassword) {
        setError("Passwords do not match");
        setIsLoading(false);
        return;
      }
      if (currentUser) {
        const updated = { ...currentUser, password: settings.password };
        saveUser(updated);
        localStorage.setItem("pet_health_current_user", JSON.stringify(updated));
      }
    }

    const toStore = {
      workingDays: settings.workingDays,
      startTime: settings.startTime,
      endTime: settings.endTime,
      consultationType: settings.consultationType,
      appointmentAlerts: settings.appointmentAlerts,
      paymentNotifications: settings.paymentNotifications,
      emailNotifications: settings.emailNotifications,
    };
    localStorage.setItem("pet_health_doctor_settings", JSON.stringify(toStore));
    setSettings((prev) => ({ ...prev, password: "", confirmPassword: "" }));
    setSuccess(true);
    setIsLoading(false);
  };

  if (!currentUser) {
    return (
      <div className="min-h-[200px] flex items-center justify-center">
        <div className="alert alert-error rounded-lg">
          <Icon name="AlertCircle" size={24} />
          Please log in to view settings
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div>
        <h1 className="text-3xl font-bold text-base-content">Doctor Settings</h1>
        <p className="text-base-content/60 mt-1">Manage your account and preferences</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {error && (
          <div className="alert alert-error text-sm py-2 rounded-lg">
            <Icon name="AlertCircle" size={18} />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="alert alert-success text-sm py-2 rounded-lg">
            <Icon name="CheckCircle" size={18} />
            <span>Settings saved successfully!</span>
          </div>
        )}

        {/* Account Settings */}
        <Card title="Account Settings" className="bg-base-100 shadow-lg border border-base-200">
          <div className="space-y-4">
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Email</span>
                <span className="label-text-alt text-info text-xs">Read-only</span>
              </label>
              <div className="input input-bordered bg-base-200/50 pointer-events-none">
                {currentUser.email}
              </div>
            </div>
            <Input
              label="Change Password"
              type="password"
              name="password"
              placeholder="Leave blank to keep current"
              value={settings.password}
              onChange={handleChange}
              disabled={isLoading}
            />
            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              placeholder="Confirm new password"
              value={settings.confirmPassword}
              onChange={handleChange}
              disabled={isLoading}
            />
          </div>
        </Card>

        {/* Availability Settings */}
        <Card title="Availability Settings" className="bg-base-100 shadow-lg border border-base-200">
          <div className="space-y-4">
            <div>
              <p className="label-text font-medium mb-2">Working Days</p>
              <div className="flex flex-wrap gap-3">
                {DAYS.map((day) => (
                  <label key={day} className="label cursor-pointer gap-2">
                    <input
                      type="checkbox"
                      name={`day_${day}`}
                      className="checkbox checkbox-primary checkbox-sm"
                      checked={settings.workingDays[day] ?? false}
                      onChange={handleChange}
                    />
                    <span className="label-text">{day}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Start Time"
                type="time"
                name="startTime"
                value={settings.startTime}
                onChange={handleChange}
                disabled={isLoading}
              />
              <Input
                label="End Time"
                type="time"
                name="endTime"
                value={settings.endTime}
                onChange={handleChange}
                disabled={isLoading}
              />
            </div>
            <div>
              <p className="label-text font-medium mb-2">Consultation Type</p>
              <div className="flex flex-wrap gap-3">
                {CONSULTATION_TYPES.map((type) => (
                  <label key={type} className="label cursor-pointer gap-2">
                    <input
                      type="radio"
                      name="consultationType"
                      className="radio radio-primary"
                      value={type}
                      checked={settings.consultationType === type}
                      onChange={handleChange}
                    />
                    <span className="label-text">{type}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card title="Notification Settings" className="bg-base-100 shadow-lg border border-base-200">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-base-content">Appointment Alerts</p>
                <p className="text-sm text-base-content/60">Get notified about new appointments</p>
              </div>
              <input
                type="checkbox"
                name="appointmentAlerts"
                className="toggle toggle-primary"
                checked={settings.appointmentAlerts}
                onChange={handleChange}
              />
            </div>
            <div className="divider my-0"></div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-base-content">Payment Notifications</p>
                <p className="text-sm text-base-content/60">Receive payment confirmations</p>
              </div>
              <input
                type="checkbox"
                name="paymentNotifications"
                className="toggle toggle-primary"
                checked={settings.paymentNotifications}
                onChange={handleChange}
              />
            </div>
            <div className="divider my-0"></div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-base-content">Email Notifications</p>
                <p className="text-sm text-base-content/60">Receive email updates</p>
              </div>
              <input
                type="checkbox"
                name="emailNotifications"
                className="toggle toggle-primary"
                checked={settings.emailNotifications}
                onChange={handleChange}
              />
            </div>
          </div>
        </Card>

        <div>
          <Button
            type="submit"
            variant="primary"
            className="shadow-lg shadow-primary/20"
            isLoading={isLoading}
          >
            <Icon name="CheckCircle" size={18} />
            Save Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
