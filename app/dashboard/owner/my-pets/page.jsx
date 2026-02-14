"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { getPetsByOwner, savePet, getPetTypes } from "@/utils/storage";
import PetCard from "@/components/owner/PetCard";
import PetFormModal from "@/components/owner/PetFormModal";
import Button from "@/components/ui/Button";
import Icon from "@/components/Icon";

export default function MyPetsPage() {
  const { currentUser } = useAuth();
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPet, setEditingPet] = useState(null);
  const [petTypes, setPetTypes] = useState([]);

  // Fetch pets and types on mount
  useEffect(() => {
    if (currentUser?.id) {
      loadData();
    }
  }, [currentUser]);

  const loadData = () => {
    setLoading(true);
    try {
      const userPets = getPetsByOwner(currentUser.id);
      const types = getPetTypes();
      setPets(userPets);
      setPetTypes(types);
    } catch (error) {
      console.error("Failed to load pets:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPet = () => {
    setEditingPet(null);
    setIsModalOpen(true);
  };

  const handleEditPet = (pet) => {
    setEditingPet(pet);
    setIsModalOpen(true);
  };

  const handleSavePet = (petData) => {
    try {
      // If it's a new pet, we need to generate an ID
      const petToSave = {
        ...petData,
        id: petData.id || `p_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        ownerId: currentUser.id,
        createdAt: petData.createdAt || new Date().toISOString()
      };

      savePet(petToSave);
      
      // Refresh list
      loadData();
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to save pet:", error);
      // In a real app, you'd show a toast here
    }
  };

  if (!currentUser) return null;

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content">My Pets</h1>
          <p className="text-base-content/60 mt-1">
            Manage your furry friends' profiles and details
          </p>
        </div>
        <Button 
          variant="primary" 
          className="gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30"
          onClick={handleAddPet}
        >
          <Icon name="Plus" size={20} />
          Add New Pet
        </Button>
      </div>

      {/* Content Section */}
      {loading ? (
        <div className="min-h-[400px] flex flex-col items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary mb-4"></span>
          <p className="text-base-content/50 animate-pulse">Fetching your pets...</p>
        </div>
      ) : pets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pets.map((pet) => (
            <PetCard 
              key={pet.id} 
              pet={pet} 
              onEdit={handleEditPet} 
            />
          ))}
          
          {/* Add New Placeholder Card */}
          <button 
            onClick={handleAddPet}
            className="group relative flex flex-col items-center justify-center min-h-[300px] rounded-2xl border-2 border-dashed border-base-300 hover:border-primary/50 bg-base-50 hover:bg-base-100 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-base-200 group-hover:bg-primary/10 flex items-center justify-center mb-4 transition-colors">
              <Icon name="Plus" size={32} className="text-base-content/30 group-hover:text-primary transition-colors" />
            </div>
            <h3 className="text-lg font-semibold text-base-content/50 group-hover:text-primary transition-colors">Add Another Pet</h3>
          </button>
        </div>
      ) : (
        /* Empty State */
        <div className="bg-base-100 rounded-3xl p-12 text-center border border-base-200 shadow-sm flex flex-col items-center max-w-2xl mx-auto mt-10">
          <div className="bg-secondary/10 p-6 rounded-full mb-6">
            <Icon name="PawPrint" size={48} className="text-secondary" />
          </div>
          <h2 className="text-2xl font-bold text-base-content mb-2">No pets added yet</h2>
          <p className="text-base-content/60 mb-8 max-w-md mx-auto">
            Start by adding your first pet to track their health, book appointments, and more.
          </p>
          <Button variant="primary" size="lg" className="gap-2" onClick={handleAddPet}>
            <Icon name="PlusCircle" size={20} />
            Add Your First Pet
          </Button>
        </div>
      )}

      {/* Modal */}
      <PetFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSavePet}
        initialData={editingPet}
        petTypes={petTypes}
      />
    </div>
  );
}