"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { getUsers, saveAppointment } from "@/utils/storage";
import DoctorCard from "@/components/appointments/DoctorCard";
import BookingModal from "@/components/appointments/BookingModal";
import Icon from "@/components/Icon";

export default function BookAppointmentPage() {
  const { currentUser } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Success Message
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    // Load doctors
    try {
      const allUsers = getUsers();
      // Filter users who are doctors or veterinarians (handling potential role name inconsistencies)
      const vetUsers = allUsers.filter(u => 
        (u.role === 'doctor' || u.role === 'veterinarian') && u.id !== currentUser?.id
      );
      setDoctors(vetUsers);
    } catch (err) {
      console.error("Failed to load doctors", err);
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  const handleOpenBookModal = (doctor) => {
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
  };

  const handleConfirmBooking = (bookingData) => {
    try {
      const newAppointment = {
        id: `apt_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        ownerId: currentUser.id,
        ownerName: currentUser.name,
        status: "pending",
        createdAt: new Date().toISOString(),
        ...bookingData
      };

      saveAppointment(newAppointment);
      
      setIsModalOpen(false);
      setSuccessMsg("Appointment request sent successfully!");
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMsg(""), 3000);
      
    } catch (error) {
      console.error("Failed to book appointment", error);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-10 relative">
      {/* Success Toast */}
      {successMsg && (
        <div className="toast toast-top toast-center z-50">
          <div className="alert alert-success shadow-lg">
            <Icon name="CheckCircle" size={20} />
            <span>{successMsg}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-base-content">Find a Veterinarian</h1>
        <p className="text-base-content/60 mt-1">
          Browse our list of qualified professionals and book an appointment for your pet.
        </p>
      </div>

      {/* Content */}
      {loading ? (
        <div className="min-h-[400px] flex flex-col items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary mb-4"></span>
          <p className="text-base-content/50 animate-pulse">Loading available doctors...</p>
        </div>
      ) : doctors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {doctors.map(doctor => (
            <DoctorCard 
              key={doctor.id} 
              doctor={doctor} 
              onBook={handleOpenBookModal} 
            />
          ))}
        </div>
      ) : (
        <div className="bg-base-100 rounded-3xl p-12 text-center border border-base-200 shadow-sm flex flex-col items-center max-w-2xl mx-auto mt-10">
          <div className="bg-base-200 p-6 rounded-full mb-6">
            <Icon name="Search" size={48} className="text-base-content/30" />
          </div>
          <h2 className="text-2xl font-bold text-base-content mb-2">No Veterinarians Found</h2>
          <p className="text-base-content/60 mb-8 max-w-md mx-auto">
            It seems there are no doctors registered on the platform yet. 
          </p>
        </div>
      )}

      {/* Booking Modal */}
      <BookingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmBooking}
        doctor={selectedDoctor}
        ownerId={currentUser?.id}
      />
    </div>
  );
}