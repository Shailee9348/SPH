"use client";

import React from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/Icon";

const DoctorCard = ({ doctor, onBook }) => {
  return (
    <Card 
      className="bg-base-100 hover:shadow-2xl transition-all duration-300 border border-base-200"
      bodyClassName="p-6"
    >
      <div className="flex flex-col items-center text-center">
        <div className="avatar mb-4">
          <div className="w-24 h-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2 overflow-hidden">
            <img 
              src={doctor.avatar || `https://i.pravatar.cc/150?u=${doctor.email}`} 
              alt={doctor.name}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-base-content mb-1">{doctor.name}</h3>
        <Badge variant="accent" size="sm" className="mb-3">
          {doctor.specialization || "General Veterinarian"}
        </Badge>
        
        <p className="text-sm text-base-content/70 mb-6 line-clamp-2 min-h-[40px]">
          {doctor.bio || "Dedicated to providing the best care for your pets."}
        </p>

        <div className="w-full mt-auto">
          <Button 
            variant="primary" 
            fullWidth 
            onClick={() => onBook(doctor)}
            className="gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 rounded-xl"
          >
            <Icon name="Calendar" size={18} />
            Book Appointment
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default DoctorCard;