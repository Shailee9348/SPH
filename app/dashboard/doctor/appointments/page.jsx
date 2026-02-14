"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { getAppointments, saveAppointment } from "@/utils/storage";
import AppointmentList from "@/components/appointments/AppointmentList";
import Icon from "@/components/Icon";

export default function DoctorAppointmentsPage() {
  const { currentUser } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, pending, confirmed

  const loadAppointments = () => {
    if (!currentUser) return;
    setLoading(true);
    try {
      const allAppointments = getAppointments();
      // Filter for current doctor
      const myAppointments = allAppointments.filter(apt => apt.doctorId === currentUser.id);
      
      // Sort by date (newest first for ease of viewing or nearest future date)
      // Let's sort by date descending to see newest requests at top
      myAppointments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      setAppointments(myAppointments);
    } catch (error) {
      console.error("Failed to load appointments:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, [currentUser]);

  const handleStatusUpdate = (appointmentId, newStatus) => {
    try {
      const appointmentToUpdate = appointments.find(a => a.id === appointmentId);
      if (appointmentToUpdate) {
        const updatedAppointment = { ...appointmentToUpdate, status: newStatus };
        saveAppointment(updatedAppointment);
        loadAppointments(); // Refresh list
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const filteredAppointments = appointments.filter(apt => {
    if (filter === "all") return true;
    return apt.status === filter;
  });

  const stats = {
    pending: appointments.filter(a => a.status === 'pending').length,
    confirmed: appointments.filter(a => a.status === 'confirmed').length,
    today: appointments.filter(a => new Date(a.date).toDateString() === new Date().toDateString()).length
  };

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* Header with Stats */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-base-content">Patient Appointments</h1>
          <p className="text-base-content/60 mt-1">Manage your schedule and incoming requests</p>
        </div>
        
        {/* Quick Stats */}
        <div className="flex gap-3">
          <div className="stats shadow bg-base-100 border border-base-200 p-0 overflow-hidden rounded-xl">
            <div className="stat place-items-center py-2 px-4">
              <div className="stat-title text-xs font-semibold text-warning">Pending</div>
              <div className="stat-value text-xl text-warning">{stats.pending}</div>
            </div>
          </div>
          <div className="stats shadow bg-base-100 border border-base-200 p-0 overflow-hidden rounded-xl">
            <div className="stat place-items-center py-2 px-4">
              <div className="stat-title text-xs font-semibold text-success">Confirmed</div>
              <div className="stat-value text-xl text-success">{stats.confirmed}</div>
            </div>
          </div>
          <div className="stats shadow bg-base-100 border border-base-200 p-0 overflow-hidden rounded-xl">
            <div className="stat place-items-center py-2 px-4">
              <div className="stat-title text-xs font-semibold text-info">Today</div>
              <div className="stat-value text-xl text-info">{stats.today}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="border-b border-base-200">
        <div className="tabs tabs-bordered">
          <button 
            className={`tab tab-lg ${filter === 'all' ? 'tab-active font-bold !border-primary text-primary' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Appointments
          </button>
          <button 
            className={`tab tab-lg ${filter === 'pending' ? 'tab-active font-bold !border-warning text-warning' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pending Requests
          </button>
          <button 
            className={`tab tab-lg ${filter === 'confirmed' ? 'tab-active font-bold !border-success text-success' : ''}`}
            onClick={() => setFilter('confirmed')}
          >
            Confirmed
          </button>
        </div>
      </div>

      {/* Appointment List */}
      {loading ? (
        <div className="min-h-[300px] flex flex-col items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary mb-4"></span>
          <p className="text-base-content/50">Fetching appointments...</p>
        </div>
      ) : (
        <AppointmentList 
          appointments={filteredAppointments} 
          role="doctor" 
          onUpdateStatus={handleStatusUpdate} 
        />
      )}
    </div>
  );
}