"use client";

import React from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Icon from "@/components/Icon";

const PetCard = ({ pet, onEdit }) => {
  // Generate a consistent placeholder based on pet ID or name to keep it static
  // Using picsum seed for consistency
  const imageUrl = `https://picsum.photos/seed/${pet.id}/400/300`;

  return (
    <Card
      image={imageUrl}
      imageAlt={`${pet.name} photo`}
      className="bg-base-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
      bodyClassName="p-5"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-base-content group-hover:text-primary transition-colors">
            {pet.name}
          </h3>
          <p className="text-sm text-base-content/60 font-medium uppercase tracking-wider mt-1">
            {pet.breed || "Unknown Breed"}
          </p>
        </div>
        <div className="badge badge-secondary badge-outline gap-1 p-3">
          <Icon name={pet.gender === "Female" ? "Venus" : "Mars"} size={14} />
          {pet.gender || "Pet"}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-base-content/70">
        <div className="flex items-center gap-2 bg-base-200/50 p-2 rounded-lg">
          <Icon name="Calendar" size={16} className="text-primary" />
          <span>{pet.age} {pet.age === "1" ? "Year" : "Years"}</span>
        </div>
        <div className="flex items-center gap-2 bg-base-200/50 p-2 rounded-lg">
          <Icon name="Weight" size={16} className="text-primary" />
          <span>{pet.weight || "?"} kg</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-base-200 flex justify-end gap-2">
        <Button 
          variant="ghost" 
          size="sm" 
          className="text-primary hover:bg-primary/10 gap-2"
          onClick={() => onEdit(pet)}
        >
          <Icon name="Edit2" size={16} />
          Edit Profile
        </Button>
      </div>
    </Card>
  );
};

export default PetCard;