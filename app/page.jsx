"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { initializeData } from "@/utils/storage";
import Icon from "@/components/Icon";
import Button from "@/components/ui/Button";

export default function LandingPage() {
  // Initialize application data on mount (seeds localStorage if empty)
  useEffect(() => {
    initializeData();
  }, []);

  return (
    <div className="min-h-screen bg-base-100 flex flex-col font-sans">
      {/* Navbar */}
      <nav className="navbar bg-base-100/80 backdrop-blur-md sticky top-0 z-50 border-b border-base-200 px-4 lg:px-8 py-3">
        <div className="flex-1">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-content transition-colors duration-300">
              <Icon name="PawPrint" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-base-content">PetHealth<span className="text-primary">.io</span></span>
          </Link>
        </div>
        <div className="flex-none gap-3 hidden md:flex">
          <Link href="/login" className="text-sm font-medium text-base-content/70 hover:text-primary transition-colors">
            Log In
          </Link>
          <Link href="/register/owner">
            <Button variant="primary" size="sm" className="rounded-full px-6">
              Get Started
            </Button>
          </Link>
        </div>
        {/* Mobile Menu Button (Visible on small screens) */}
        <div className="flex-none md:hidden">
            <Link href="/login">
                <Button variant="ghost" size="sm">
                    <Icon name="LogIn" size={20} />
                </Button>
            </Link>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-base-100 via-primary/5 to-secondary/10 py-20 lg:py-32">
          {/* Decorative Elements */}
          <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl -z-10"></div>

          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              <div className="flex-1 text-center lg:text-left space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-base-100 border border-base-200 shadow-sm text-sm font-medium text-base-content/70 animate-fade-in-up">
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
                  #1 Pet Health Management Platform
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-base-content leading-tight">
                  Care for your <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                    Furry Friends
                  </span>
                </h1>
                
                <p className="text-lg md:text-xl text-base-content/60 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Connect with top veterinarians, manage appointments, track medical history, and shop for essentials all in one place.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <Link href="/register/owner" className="w-full sm:w-auto">
                    <Button variant="primary" size="lg" className="w-full rounded-xl gap-2 shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-1">
                      Find a Veterinarian
                      <Icon name="ArrowRight" size={20} />
                    </Button>
                  </Link>
                  <Link href="/register/vet" className="w-full sm:w-auto">
                    <Button variant="outline" size="lg" className="w-full rounded-xl gap-2 hover:bg-base-200 border-base-300">
                      I'm a Doctor
                    </Button>
                  </Link>
                </div>

                <div className="flex items-center justify-center lg:justify-start gap-8 pt-4">
                  <div className="flex -space-x-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-base-100 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-base-content/60">
                    <span className="font-bold text-base-content">2,000+</span> happy pet owners
                  </div>
                </div>
              </div>

              <div className="flex-1 relative w-full max-w-lg lg:max-w-xl perspective-1000">
                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-base-100 transform rotate-y-12 hover:rotate-y-0 transition-transform duration-500">
                   <img 
                    src="https://picsum.photos/600/500?grayscale" 
                    alt="Happy Dog with Vet" 
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-6 text-white">
                    <div className="flex items-center gap-4">
                       <div className="p-3 bg-green-500/20 rounded-xl">
                          <Icon name="Activity" size={24} className="text-green-400" />
                       </div>
                       <div>
                          <p className="font-bold text-lg">Health Status: Excellent</p>
                          <p className="text-white/70 text-sm">Last checkup: 2 days ago</p>
                       </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-10 -right-10 bg-base-100 p-4 rounded-2xl shadow-xl animate-bounce delay-100 hidden md:block">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                      <Icon name="Calendar" size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-sm">Next Visit</p>
                      <p className="text-xs text-base-content/50">Tomorrow, 10:00 AM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 lg:py-32 bg-base-50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">Why Choose Us</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-base-content mb-6">Everything your pet needs for a happy life</h3>
              <p className="text-base-content/60 text-lg">We bring together veterinary care, health tracking, and essential supplies in one seamless platform.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-base-100 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border border-base-200">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <Icon name="LayoutDashboard" size={32} />
                </div>
                <h4 className="text-xl font-bold text-base-content mb-3">Smart Dashboard</h4>
                <p className="text-base-content/60 leading-relaxed">
                  Track your pet's vitals, medical history, and upcoming vaccinations in one intuitive interface tailored for owners.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-base-100 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border border-base-200">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-6 group-hover:scale-110 transition-transform">
                  <Icon name="CalendarCheck" size={32} />
                </div>
                <h4 className="text-xl font-bold text-base-content mb-3">Easy Appointments</h4>
                <p className="text-base-content/60 leading-relaxed">
                  Book appointments with top-rated veterinarians instantly. Get reminders and manage reschedules effortlessly.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-base-100 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border border-base-200">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
                  <Icon name="ShoppingBag" size={32} />
                </div>
                <h4 className="text-xl font-bold text-base-content mb-3">Pet Marketplace</h4>
                <p className="text-base-content/60 leading-relaxed">
                  Browse and purchase prescribed medicines, premium food, and toys directly from trusted suppliers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action - Role Selection */}
        <section className="py-20 container mx-auto px-4 lg:px-8">
          <div className="bg-base-content text-base-100 rounded-[3rem] overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-800 opacity-90"></div>
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-10" style={{backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "30px 30px"}}></div>
            
            <div className="relative z-10 px-8 py-20 md:py-24 text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Join our community today</h2>
              <p className="text-xl text-base-100/70 max-w-2xl mx-auto mb-12">
                Whether you're a pet parent looking for care or a veterinarian wanting to expand your practice, we have a place for you.
              </p>
              
              <div className="flex flex-col md:flex-row justify-center gap-6">
                <div className="bg-base-100/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:bg-base-100/20 transition-colors w-full md:w-80">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary flex items-center justify-center text-primary-content mb-6 shadow-lg shadow-primary/50">
                    <Icon name="User" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Pet Owner</h3>
                  <p className="text-sm text-base-100/60 mb-6">Manage your pet's health journey</p>
                  <Link href="/register/owner">
                    <Button variant="primary" fullWidth>Register as Owner</Button>
                  </Link>
                </div>

                <div className="bg-base-100/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:bg-base-100/20 transition-colors w-full md:w-80">
                  <div className="w-16 h-16 mx-auto rounded-full bg-accent flex items-center justify-center text-accent-content mb-6 shadow-lg shadow-accent/50">
                    <Icon name="Stethoscope" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Veterinarian</h3>
                  <p className="text-sm text-base-100/60 mb-6">Grow your practice & manage patients</p>
                  <Link href="/register/vet">
                    <Button variant="accent" fullWidth>Register as Vet</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-base-200 text-base-content py-12 border-t border-base-300">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-content">
                   <Icon name="PawPrint" size={16} />
                </div>
                <span className="text-lg font-bold">PetHealth.io</span>
              </div>
              <p className="text-sm text-base-content/60">
                Making pet healthcare accessible, transparent, and easy for everyone.
              </p>
            </div>
            
            <div>
              <h5 className="font-bold mb-4">Platform</h5>
              <ul className="space-y-2 text-sm text-base-content/70">
                <li><Link href="#" className="hover:text-primary">Dashboard</Link></li>
                <li><Link href="#" className="hover:text-primary">Appointments</Link></li>
                <li><Link href="#" className="hover:text-primary">Marketplace</Link></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-4">Company</h5>
              <ul className="space-y-2 text-sm text-base-content/70">
                <li><Link href="#" className="hover:text-primary">About Us</Link></li>
                <li><Link href="#" className="hover:text-primary">Careers</Link></li>
                <li><Link href="#" className="hover:text-primary">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-4">Legal</h5>
              <ul className="space-y-2 text-sm text-base-content/70">
                <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-base-300 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-base-content/50">
              © {new Date().getFullYear()} Pet Health SaaS. All rights reserved.
            </p>
            <div className="flex gap-4">
              <button className="btn btn-ghost btn-sm btn-square text-base-content/60 hover:text-primary">
                <Icon name="Twitter" size={18} />
              </button>
              <button className="btn btn-ghost btn-sm btn-square text-base-content/60 hover:text-primary">
                <Icon name="Github" size={18} />
              </button>
              <button className="btn btn-ghost btn-sm btn-square text-base-content/60 hover:text-primary">
                <Icon name="Linkedin" size={18} />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}