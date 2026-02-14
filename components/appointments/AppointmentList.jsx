"use client";

import React from "react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Icon from "@/components/Icon";

const AppointmentList = ({ appointments, role, onUpdateStatus }) => {
  if (!appointments || appointments.length === 0) {
    return (
      <div className="text-center py-12 bg-base-100 rounded-3xl border border-dashed border-base-300">
        <div className="bg-base-200/50 p-6 rounded-full inline-flex mb-4">
          <Icon name="Calendar" size={48} className="text-base-content/30" />
        </div>
        <h3 className="text-lg font-bold text-base-content/70">No Appointments Found</h3>
        <p className="text-base-content/50 max-w-xs mx-auto mt-1">
          {role === 'doctor' 
            ? "You don't have any scheduled appointments yet." 
            : "You haven't booked any appointments yet."}
        </p>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case "confirmed": return <Badge variant="success" size="sm" className="gap-1"><Icon name="Check" size={12} /> Confirmed</Badge>;
      case "cancelled": return <Badge variant="error" size="sm" className="gap-1"><Icon name="X" size={12} /> Cancelled</Badge>;
      case "rejected": return <Badge variant="error" size="sm" className="gap-1"><Icon name="XCircle" size={12} /> Rejected</Badge>;
      case "completed": return <Badge variant="neutral" size="sm" className="gap-1"><Icon name="CheckCircle" size={12} /> Completed</Badge>;
      default: return <Badge variant="warning" size="sm" className="gap-1"><Icon name="Clock" size={12} /> Pending</Badge>;
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4">
      {appointments.map((apt) => (
        <div 
          key={apt.id} 
          className="bg-base-100 rounded-2xl shadow-sm border border-base-200 p-5 transition-all hover:shadow-md flex flex-col md:flex-row gap-5 items-start md:items-center justify-between"
        >
          {/* Info Section */}
          <div className="flex items-start gap-4 flex-1">
            <div className={`p-3 rounded-2xl ${apt.status === 'confirmed' ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'}`}>
              <Icon name="Calendar" size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-bold text-lg text-base-content">
                  {new Date(apt.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                </h4>
                <span className="text-base-content/40 text-sm">•</span>
                <span className="text-base-content font-medium">{apt.time}</span>
                <span className="ml-2">{getStatusBadge(apt.status)}</span>
              </div>
              
              <div className="space-y-1">
                <p className="text-sm text-base-content/70 flex items-center gap-2">
                  <Icon name="User" size={14} className="text-base-content/40" />
                  <span className="font-semibold">
                    {role === 'doctor' ? `Owner: ${apt.ownerName}` : `Dr. ${apt.doctorName}`}
                  </span>
                </p>
                <p className="text-sm text-base-content/70 flex items-center gap-2">
                  <Icon name="PawPrint" size={14} className="text-base-content/40" />
                  <span>Pet: <span className="font-medium text-base-content">{apt.petName}</span></span>
                </p>
                <p className="text-sm text-base-content/60 italic mt-2 bg-base-200/50 p-2 rounded-lg inline-block">
                  "{apt.reason}"
                </p>
              </div>
            </div>
          </div>

          {/* Actions Section */}
          <div className="flex flex-row md:flex-col gap-2 w-full md:w-auto mt-2 md:mt-0">
            {/* Owner Actions */}
            {role === 'owner' && apt.status === 'pending' && (
              <Button 
                size="sm" 
                variant="outline" 
                className="text-error border-error/20 hover:bg-error/10 hover:border-error"
                onClick={() => onUpdateStatus(apt.id, 'cancelled')}
              >
                Cancel Booking
              </Button>
            )}

            {/* Doctor Actions */}
            {role === 'doctor' && apt.status === 'pending' && (
              <div className="flex gap-2">
                 <Button 
                  size="sm" 
                  className="bg-success text-white hover:bg-success/90 border-0"
                  onClick={() => onUpdateStatus(apt.id, 'confirmed')}
                >
                  <Icon name="Check" size={16} /> Confirm
                </Button>
                <Button 
                  size="sm" 
                  className="bg-error text-white hover:bg-error/90 border-0"
                  onClick={() => onUpdateStatus(apt.id, 'rejected')}
                >
                  <Icon name="X" size={16} /> Reject
                </Button>
              </div>
            )}
            
            {role === 'doctor' && apt.status === 'confirmed' && (
               <Button 
               size="sm" 
               variant="neutral"
               onClick={() => onUpdateStatus(apt.id, 'completed')}
             >
               Mark Complete
             </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AppointmentList;