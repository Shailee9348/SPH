"use client";

import React, { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/Icon";

// Dummy doctors - only Verified will be displayed
const DUMMY_DOCTORS = [
  {
    id: "doc_1",
    name: "Dr. Sarah Mitchell",
    specialization: "Small Animal Medicine",
    experience: 12,
    fees: 1500,
    clinicAddress: "123 Pet Care Lane, Downtown",
    verificationStatus: "Verified",
  },
  {
    id: "doc_2",
    name: "Dr. James Wilson",
    specialization: "Exotic Pets & Birds",
    experience: 8,
    fees: 2000,
    clinicAddress: "456 Animal Ave, Midtown",
    verificationStatus: "Verified",
  },
  {
    id: "doc_3",
    name: "Dr. Emily Chen",
    specialization: "Surgery & Emergency Care",
    experience: 15,
    fees: 2500,
    clinicAddress: "789 Veterinary Blvd, West End",
    verificationStatus: "Verified",
  },
  {
    id: "doc_4",
    name: "Dr. Mark Johnson",
    specialization: "Dental & Oral Care",
    experience: 6,
    fees: 1200,
    clinicAddress: "321 Pet Dental St, East Side",
    verificationStatus: "Pending",
  },
];

// Dummy pets for booking dropdown
const DUMMY_PETS = [
  { id: "pet_1", name: "Max", type: "Dog" },
  { id: "pet_2", name: "Whiskers", type: "Cat" },
  { id: "pet_3", name: "Buddy", type: "Dog" },
];

// Time slots for dropdown
const TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

const verifiedDoctors = DUMMY_DOCTORS.filter((d) => d.verificationStatus === "Verified");

export default function OwnerAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [formData, setFormData] = useState({
    petId: "",
    date: "",
    timeSlot: "",
    reason: "",
  });
  const [errors, setErrors] = useState({});

  const handleOpenBooking = (doctor) => {
    setSelectedDoctor(doctor);
    setFormData({
      petId: DUMMY_PETS[0]?.id || "",
      date: "",
      timeSlot: "",
      reason: "",
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDoctor(null);
    setFormData({ petId: "", date: "", timeSlot: "", reason: "" });
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.petId) newErrors.petId = "Please select a pet";
    if (!formData.date) newErrors.date = "Please select a date";
    if (!formData.timeSlot) newErrors.timeSlot = "Please select a time slot";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const selectedPet = DUMMY_PETS.find((p) => p.id === formData.petId);
    const newAppointment = {
      id: `apt_${Date.now()}`,
      doctorName: selectedDoctor.name,
      doctorId: selectedDoctor.id,
      petName: selectedPet?.name || "Unknown",
      petId: formData.petId,
      date: formData.date,
      time: formData.timeSlot,
      reason: formData.reason,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    setAppointments((prev) => [newAppointment, ...prev]);
    handleCloseModal();
  };

  const handleCancelAppointment = (id) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status: "Cancelled" } : apt))
    );
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* 1. Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-base-content">Book Appointment</h1>
        <p className="text-base-content/60 mt-1">
          Schedule a consultation with verified veterinarians
        </p>
      </div>

      {/* 2. Doctor Listing Section */}
      <div>
        <h2 className="text-xl font-semibold text-base-content mb-4">Available Veterinarians</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {verifiedDoctors.map((doctor) => (
            <Card
              key={doctor.id}
              className="bg-base-100 hover:shadow-2xl transition-all duration-300 border border-base-200"
              bodyClassName="p-6"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="text-lg font-bold text-base-content">{doctor.name}</h3>
                  <Badge variant="success" size="sm" className="shrink-0">
                    <Icon name="BadgeCheck" size={12} className="mr-1" />
                    {doctor.verificationStatus}
                  </Badge>
                </div>
                <Badge variant="accent" size="sm" className="w-fit mb-2">
                  {doctor.specialization}
                </Badge>
                <p className="text-sm text-base-content/70 mb-1">
                  <span className="font-medium">{doctor.experience} years</span> of experience
                </p>
                <p className="text-sm text-base-content/70 mb-1">
                  <span className="font-medium">₹{doctor.fees}</span> consultation fee
                </p>
                <p className="text-sm text-base-content/60 mb-4 flex items-start gap-1">
                  <Icon name="MapPin" size={14} className="shrink-0 mt-0.5" />
                  {doctor.clinicAddress}
                </p>
                <div className="mt-auto">
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={() => handleOpenBooking(doctor)}
                    className="gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 rounded-xl"
                  >
                    <Icon name="Calendar" size={18} />
                    Book Appointment
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* 3. Booking Modal */}
      {isModalOpen && selectedDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-base-100 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-up">
            <div className="bg-primary/5 p-6 border-b border-base-200 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-xl text-base-content">Book Appointment</h3>
                <p className="text-sm text-base-content/60">with {selectedDoctor.name}</p>
              </div>
              <button
                onClick={handleCloseModal}
                className="btn btn-circle btn-ghost btn-sm"
                aria-label="Close"
              >
                <Icon name="X" size={20} />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="p-6 space-y-4">
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-medium">Select Pet *</span>
                </label>
                <select
                  name="petId"
                  className={`select select-bordered w-full focus:outline-primary ${errors.petId ? "select-error" : ""}`}
                  value={formData.petId}
                  onChange={handleChange}
                >
                  <option value="">Choose your pet</option>
                  {DUMMY_PETS.map((pet) => (
                    <option key={pet.id} value={pet.id}>
                      {pet.name} ({pet.type})
                    </option>
                  ))}
                </select>
                {errors.petId && (
                  <p className="text-error text-sm mt-1">{errors.petId}</p>
                )}
              </div>

              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-medium">Select Date *</span>
                </label>
                <input
                  type="date"
                  name="date"
                  min={today}
                  className={`input input-bordered w-full focus:outline-primary ${errors.date ? "input-error" : ""}`}
                  value={formData.date}
                  onChange={handleChange}
                />
                {errors.date && (
                  <p className="text-error text-sm mt-1">{errors.date}</p>
                )}
              </div>

              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-medium">Select Time Slot *</span>
                </label>
                <select
                  name="timeSlot"
                  className={`select select-bordered w-full focus:outline-primary ${errors.timeSlot ? "select-error" : ""}`}
                  value={formData.timeSlot}
                  onChange={handleChange}
                >
                  <option value="">Choose a time</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.timeSlot && (
                  <p className="text-error text-sm mt-1">{errors.timeSlot}</p>
                )}
              </div>

              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-medium">Reason for Visit (optional)</span>
                </label>
                <textarea
                  name="reason"
                  className="textarea textarea-bordered h-24 focus:outline-primary"
                  placeholder="e.g. Annual vaccination checkup..."
                  value={formData.reason}
                  onChange={handleChange}
                />
              </div>

              <div className="pt-4 grid grid-cols-2 gap-3">
                <Button variant="ghost" onClick={handleCloseModal} type="button">
                  Cancel
                </Button>
                <Button variant="primary" type="submit">
                  Confirm Booking
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. My Appointments Section */}
      <div>
        <h2 className="text-xl font-semibold text-base-content mb-4">
          My Upcoming Appointments
        </h2>
        {appointments.length === 0 ? (
          <Card className="bg-base-100 border border-base-200" bodyClassName="p-8">
            <div className="text-center py-4">
              <div className="bg-base-200 p-4 rounded-full inline-flex mb-4">
                <Icon name="Calendar" size={32} className="text-base-content/40" />
              </div>
              <p className="text-base-content/60">No appointments yet. Book one above!</p>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {appointments.map((apt) => (
              <Card
                key={apt.id}
                className="bg-base-100 border border-base-200"
                bodyClassName="p-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-semibold text-base-content">{apt.doctorName}</span>
                      <Badge
                        variant={apt.status === "Pending" ? "warning" : "neutral"}
                        size="sm"
                      >
                        {apt.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-base-content/70">
                      Pet: {apt.petName} • {apt.date} • {apt.time}
                    </p>
                  </div>
                  <div className="shrink-0">
                    {apt.status === "Pending" && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-error hover:bg-error hover:text-error-content"
                        onClick={() => handleCancelAppointment(apt.id)}
                      >
                        <Icon name="X" size={16} />
                        Cancel
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
