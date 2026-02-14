"use client";

import React, { useState, useEffect } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Icon from "@/components/Icon";

const PetFormModal = ({ isOpen, onClose, onSave, initialData, petTypes = [] }) => {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    breed: "",
    age: "",
    gender: "Male",
    weight: "",
    notes: ""
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          name: initialData.name || "",
          type: initialData.type || "",
          breed: initialData.breed || "",
          age: initialData.age || "",
          gender: initialData.gender || "Male",
          weight: initialData.weight || "",
          notes: initialData.notes || ""
        });
      } else {
        // Reset for new entry
        setFormData({
          name: "",
          type: petTypes[0] || "Dog",
          breed: "",
          age: "",
          gender: "Male",
          weight: "",
          notes: ""
        });
      }
      setErrors({});
    }
  }, [isOpen, initialData, petTypes]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Pet name is required";
    if (!formData.type) newErrors.type = "Pet type is required";
    if (!formData.breed.trim()) newErrors.breed = "Breed is required";
    if (!formData.age) newErrors.age = "Age is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSave({ ...formData, id: initialData?.id });
    }
  };

  if (!isOpen) return null;

  return (
    <dialog className="modal modal-open modal-bottom sm:modal-middle bg-black/50 backdrop-blur-sm z-50">
      <div className="modal-box w-11/12 max-w-2xl bg-base-100 p-0 overflow-hidden shadow-2xl rounded-2xl">
        {/* Header */}
        <div className="bg-primary/10 p-6 border-b border-primary/10 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-lg text-primary">
              <Icon name={initialData ? "Edit3" : "PlusCircle"} size={24} />
            </div>
            <h3 className="font-bold text-2xl text-base-content">
              {initialData ? "Edit Pet Profile" : "Add New Pet"}
            </h3>
          </div>
          <button onClick={onClose} className="btn btn-ghost btn-sm btn-circle">
            <Icon name="X" size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Pet Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Buddy"
                error={errors.name}
              />
              
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-medium">Pet Type</span>
                </label>
                <select 
                  className={`select select-bordered w-full focus:outline-offset-2 ${errors.type ? "select-error" : ""}`}
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="" disabled>Select Type</option>
                  {petTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                  {!petTypes.length && (
                    <>
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Bird">Bird</option>
                      <option value="Other">Other</option>
                    </>
                  )}
                </select>
                {errors.type && <span className="label-text-alt text-error mt-1">{errors.type}</span>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Breed"
                name="breed"
                value={formData.breed}
                onChange={handleChange}
                placeholder="e.g. Golden Retriever"
                error={errors.breed}
              />
              
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-medium">Gender</span>
                </label>
                <div className="flex gap-4 p-1">
                  <label className="flex items-center gap-2 cursor-pointer label-text">
                    <input 
                      type="radio" 
                      name="gender" 
                      value="Male" 
                      className="radio radio-primary radio-sm"
                      checked={formData.gender === "Male"}
                      onChange={handleChange}
                    />
                    Male
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer label-text">
                    <input 
                      type="radio" 
                      name="gender" 
                      value="Female" 
                      className="radio radio-secondary radio-sm"
                      checked={formData.gender === "Female"}
                      onChange={handleChange}
                    />
                    Female
                  </label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Age (Years)"
                name="age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                placeholder="e.g. 5"
                error={errors.age}
                min="0"
                step="0.1"
              />
              
              <Input
                label="Weight (kg)"
                name="weight"
                type="number"
                value={formData.weight}
                onChange={handleChange}
                placeholder="e.g. 25"
                min="0"
                step="0.1"
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Additional Notes</span>
              </label>
              <textarea
                className="textarea textarea-bordered h-24 focus:outline-offset-2"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Allergies, behavior notes, medical history..."
              ></textarea>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-base-200 bg-base-50 flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSubmit}>
            {initialData ? "Update Pet" : "Add Pet"}
          </Button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  );
};

export default PetFormModal;