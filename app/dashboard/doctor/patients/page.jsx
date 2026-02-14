"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { getAppointments, getPets } from "@/utils/storage";
import Icon from "@/components/Icon";
import Badge from "@/components/ui/Badge";

export default function DoctorPatientsPage() {
  const { currentUser } = useAuth();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (currentUser?.id) {
      loadPatients();
    }
  }, [currentUser]);

  const loadPatients = () => {
    setLoading(true);
    try {
      // 1. Get all appointments for this doctor that are completed
      const allAppointments = getAppointments();
      const doctorCompletedAppointments = allAppointments.filter(
        (apt) => apt.doctorId === currentUser.id && apt.status === "completed"
      );

      // 2. Extract unique pet IDs from these appointments
      const uniquePetIds = [...new Set(doctorCompletedAppointments.map((apt) => apt.petId))];

      // 3. Fetch full pet details based on these IDs
      // Note: In a real backend, we might do a join or specific query. 
      // Here we fetch all pets and filter, which works for localStorage scale.
      const allPets = getPets();
      const patientList = allPets
        .filter((pet) => uniquePetIds.includes(pet.id))
        .map((pet) => {
          // Calculate stats for this patient relative to this doctor
          const petAppointments = doctorCompletedAppointments.filter((apt) => apt.petId === pet.id);
          const lastVisit = petAppointments.sort((a, b) => new Date(b.date) - new Date(a.date))[0];
          
          return {
            ...pet,
            totalVisits: petAppointments.length,
            lastVisitDate: lastVisit?.date || null,
            lastVisitReason: lastVisit?.reason || "N/A",
            ownerName: lastVisit?.ownerName || "Unknown" // Assuming owner name is on appointment or could be fetched from users
          };
        });

      setPatients(patientList);
    } catch (error) {
      console.error("Failed to load patients:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (patient.breed && patient.breed.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-base-content">My Patients</h1>
          <p className="text-base-content/60 mt-1">
            History of pets you have treated and completed appointments with.
          </p>
        </div>

        {/* Search Bar */}
        <div className="form-control w-full md:w-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search patients..."
              className="input input-bordered w-full md:w-64 pl-10 focus:outline-primary rounded-xl"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40">
              <Icon name="Search" size={18} />
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      {loading ? (
        <div className="min-h-[400px] flex flex-col items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary mb-4"></span>
          <p className="text-base-content/50 animate-pulse">Loading patient history...</p>
        </div>
      ) : filteredPatients.length > 0 ? (
        <div className="overflow-x-auto bg-base-100 rounded-2xl shadow-sm border border-base-200">
          <table className="table table-lg w-full">
            {/* Table Head */}
            <thead className="bg-base-200/50 text-base-content/70">
              <tr>
                <th>Patient</th>
                <th>Breed & Type</th>
                <th>Owner</th>
                <th>History</th>
                <th>Last Visit</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-base-50 transition-colors group">
                  {/* Patient Info */}
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle w-12 h-12 bg-base-200">
                          <img
                            src={`https://picsum.photos/seed/${patient.id}/150/150`}
                            alt={patient.name}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold text-base-content">{patient.name}</div>
                        <div className="text-sm opacity-50 flex items-center gap-1">
                          {patient.gender === "Female" ? (
                            <Icon name="Venus" size={12} className="text-pink-400" />
                          ) : (
                            <Icon name="Mars" size={12} className="text-blue-400" />
                          )}
                          {patient.age} {patient.age === "1" ? "Year" : "Years"}
                        </div>
                      </div>
                    </div>
                  </td>
                  
                  {/* Breed/Type */}
                  <td>
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">{patient.breed || "Unknown"}</span>
                      <span className="badge badge-ghost badge-sm mt-1 text-xs font-normal">
                        {patient.type || "Pet"}
                      </span>
                    </div>
                  </td>

                  {/* Owner */}
                  <td>
                    <div className="flex items-center gap-2 text-sm text-base-content/80">
                      <Icon name="User" size={14} className="text-base-content/40" />
                      {patient.ownerName}
                    </div>
                  </td>

                  {/* History Stats */}
                  <td>
                    <div className="badge badge-primary badge-outline gap-1 font-medium">
                      <Icon name="Activity" size={12} />
                      {patient.totalVisits} {patient.totalVisits === 1 ? "Visit" : "Visits"}
                    </div>
                  </td>

                  {/* Last Visit */}
                  <td>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1 text-sm font-medium">
                        <Icon name="Calendar" size={14} className="text-base-content/40" />
                        {patient.lastVisitDate ? new Date(patient.lastVisitDate).toLocaleDateString() : "N/A"}
                      </div>
                      <span className="text-xs text-base-content/50 max-w-[150px] truncate" title={patient.lastVisitReason}>
                        {patient.lastVisitReason}
                      </span>
                    </div>
                  </td>

                  {/* Actions */}
                  <td>
                    <button className="btn btn-ghost btn-sm btn-square text-primary hover:bg-primary/10 tooltip" data-tip="View Details">
                      <Icon name="FileText" size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* Empty State */
        <div className="bg-base-100 rounded-3xl p-12 text-center border border-base-200 shadow-sm flex flex-col items-center max-w-2xl mx-auto mt-10">
          <div className="bg-base-200 p-6 rounded-full mb-6">
            <Icon name="Users" size={48} className="text-base-content/30" />
          </div>
          <h2 className="text-2xl font-bold text-base-content mb-2">No Patients Yet</h2>
          <p className="text-base-content/60 mb-8 max-w-md mx-auto">
            Patients will appear here once you have completed at least one appointment with them.
          </p>
        </div>
      )}
    </div>
  );
}