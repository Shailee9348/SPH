"use client";

const DATA_FILE_PATH = "/data.json";
const STORAGE_KEYS = {
  USERS: "pet_health_users",
  PRODUCTS: "pet_health_products",
  PETS: "pet_health_pets",
  APPOINTMENTS: "pet_health_appointments",
  PET_TYPES: "pet_health_types",
  INITIALIZED: "pet_health_initialized",
};

// Generic Helpers
const getStorageItem = (key, defaultValue = []) => {
  if (typeof window === "undefined") return defaultValue;
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading ${key} from localStorage`, error);
    return defaultValue;
  }
};

const setStorageItem = (key, value) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage`, error);
  }
};

// Initialization Logic
export const initializeData = async () => {
  if (typeof window === "undefined") return;

  const isInitialized = window.localStorage.getItem(STORAGE_KEYS.INITIALIZED);
  
  if (!isInitialized) {
    try {
      const response = await fetch(DATA_FILE_PATH);
      if (!response.ok) throw new Error("Failed to fetch seed data");
      
      const data = await response.json();
      
      setStorageItem(STORAGE_KEYS.USERS, data.users);
      setStorageItem(STORAGE_KEYS.PRODUCTS, data.products);
      setStorageItem(STORAGE_KEYS.PETS, data.pets);
      setStorageItem(STORAGE_KEYS.APPOINTMENTS, data.appointments || []);
      setStorageItem(STORAGE_KEYS.PET_TYPES, data.petTypes);
      
      window.localStorage.setItem(STORAGE_KEYS.INITIALIZED, "true");
      console.log("Application data initialized successfully.");
    } catch (error) {
      console.error("Initialization failed:", error);
    }
  }
};

// User Helpers
export const getUsers = () => getStorageItem(STORAGE_KEYS.USERS);
export const saveUser = (user) => {
  const users = getUsers();
  const existingIndex = users.findIndex((u) => u.id === user.id);
  
  if (existingIndex >= 0) {
    users[existingIndex] = { ...users[existingIndex], ...user };
  } else {
    users.push(user);
  }
  setStorageItem(STORAGE_KEYS.USERS, users);
  return user;
};
export const findUserByEmail = (email) => {
  const users = getUsers();
  return users.find(u => u.email === email);
};

// Product Helpers
export const getProducts = () => getStorageItem(STORAGE_KEYS.PRODUCTS);

// Pet Helpers
export const getPets = () => getStorageItem(STORAGE_KEYS.PETS);
export const getPetsByOwner = (ownerId) => {
  const pets = getPets();
  return pets.filter(p => p.ownerId === ownerId);
};
export const savePet = (pet) => {
  const pets = getPets();
  const existingIndex = pets.findIndex((p) => p.id === pet.id);
  
  if (existingIndex >= 0) {
    pets[existingIndex] = { ...pets[existingIndex], ...pet };
  } else {
    pets.push(pet);
  }
  setStorageItem(STORAGE_KEYS.PETS, pets);
  return pet;
};

// Appointment Helpers
export const getAppointments = () => getStorageItem(STORAGE_KEYS.APPOINTMENTS);
export const saveAppointment = (appointment) => {
  const appointments = getAppointments();
  const existingIndex = appointments.findIndex((a) => a.id === appointment.id);
  
  if (existingIndex >= 0) {
    appointments[existingIndex] = { ...appointments[existingIndex], ...appointment };
  } else {
    appointments.push(appointment);
  }
  setStorageItem(STORAGE_KEYS.APPOINTMENTS, appointments);
  return appointment;
};

// Pet Types Helper
export const getPetTypes = () => getStorageItem(STORAGE_KEYS.PET_TYPES);