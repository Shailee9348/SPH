"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  getUsers, 
  saveUser, 
  findUserByEmail, 
  initializeData 
} from "@/utils/storage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Initialize data and check for existing session on mount
  useEffect(() => {
    const initAuth = async () => {
      // Ensure local storage is seeded with initial data
      await initializeData();
      
      try {
        const storedUser = localStorage.getItem("pet_health_current_user");
        if (storedUser) {
          setCurrentUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error("Failed to parse stored user session", error);
        localStorage.removeItem("pet_health_current_user");
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    // Simulate network delay for realistic feel
    await new Promise((resolve) => setTimeout(resolve, 800));

    const user = findUserByEmail(email);

    if (!user) {
      throw new Error("No account found with this email.");
    }

    // In a real app, password should be hashed. Here we compare plain text as per requirements.
    if (user.password !== password) {
      throw new Error("Invalid password.");
    }

    // Persist session
    localStorage.setItem("pet_health_current_user", JSON.stringify(user));
    setCurrentUser(user);
    
    return user;
  };

  const register = async (userData) => {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const existingUser = findUserByEmail(userData.email);
    if (existingUser) {
      throw new Error("This email is already registered.");
    }

    // Create new user object with ID and default avatar
    const newUser = {
      id: `u_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      avatar: `https://i.pravatar.cc/150?u=${userData.email}`,
      createdAt: new Date().toISOString(),
      ...userData,
    };

    saveUser(newUser);
    
    // Automatically log in after register
    localStorage.setItem("pet_health_current_user", JSON.stringify(newUser));
    setCurrentUser(newUser);

    return newUser;
  };

  const logout = () => {
    localStorage.removeItem("pet_health_current_user");
    setCurrentUser(null);
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;