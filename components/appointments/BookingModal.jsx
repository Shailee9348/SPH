"use client";

import React, { useState, useEffect } from "react";
import { getPetsByOwner } from "@/utils/storage";
import Button from "@/components/ui/Button";
import Icon from "@/components/Icon";

const BookingModal = ({ isOpen, onClose, onConfirm, doctor, ownerId }) => {
  const [pets, setPets] = useState([]);
  const [formData, setFormData] = useState({
    petId: "",
    date: "",
    time: "",
    reason: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && ownerId) {
      const ownerPets = getPetsByOwner(ownerId);
      setPets(ownerPets);
      // Reset form when opening
      setFormData({
        petId: ownerPets.length > 0 ? ownerPets[0].id : "",
        date: "",
        time: "",
        reason: ""
      });
      setError("");
    }
  }, [isOpen, ownerId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.petId || !formData.date || !formData.time || !formData.reason) {
      setError("Please fill in all fields.");
      return;
    }

    // Simple validation for past dates
    const selectedDate = new Date(`${formData.date}T${formData.time}`);
    if (selectedDate < new Date()) {
      setError("Please select a future date and time.");
      return;
    }

    setLoading(true);
    
    // Simulate slight delay for UX
    setTimeout(() => {
      const selectedPet = pets.find(p => p.id === formData.petId);
      
      onConfirm({
        ...formData,
        petName: selectedPet?.name || "Unknown Pet",
        doctorName: doctor.name,
        doctorId: doctor.id
      });
      setLoading(false);
    }, 500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-base-100 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-up">
        {/* Header */}
        <div className="bg-primary/5 p-6 border-b border-base-200 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-xl text-base-content">Book Appointment</h3>
            <p className="text-sm text-base-content/60">with {doctor?.name}</p>
          </div>
          <button onClick={onClose} className="btn btn-circle btn-ghost btn-sm">
            <Icon name="X" size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {pets.length === 0 ? (
            <div className="text-center py-6">
              <div className="bg-warning/10 text-warning p-4 rounded-full inline-flex mb-3">
                <Icon name="AlertTriangle" size={32} />
              </div>
              <p className="font-semibold text-lg">No Pets Found</p>
              <p className="text-sm text-base-content/60 mb-4">Please add a pet to your profile before booking.</p>
              <Button onClick={onClose} variant="ghost">Close</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="alert alert-error text-sm py-2 rounded-lg">
                  <Icon name="AlertCircle" size={16} />
                  <span>{error}</span>
                </div>
              )}

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Select Pet</span>
                </label>
                <select 
                  name="petId" 
                  className="select select-bordered w-full focus:outline-primary"
                  value={formData.petId}
                  onChange={handleChange}
                >
                  {pets.map(pet => (
                    <option key={pet.id} value={pet.id}>{pet.name} ({pet.type})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Date</span>
                  </label>
                  <input 
                    type="date" 
                    name="date" 
                    className="input input-bordered w-full focus:outline-primary"
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Time</span>
                  </label>
                  <input 
                    type="time" 
                    name="time" 
                    className="input input-bordered w-full focus:outline-primary"
                    value={formData.time}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Reason for Visit</span>
                </label>
                <textarea 
                  name="reason" 
                  className="textarea textarea-bordered h-24 focus:outline-primary"
                  placeholder="e.g. Annual vaccination checkup..."
                  value={formData.reason}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="pt-4 grid grid-cols-2 gap-3">
                <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
                <Button variant="primary" type="submit" isLoading={loading}>Confirm Booking</Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;