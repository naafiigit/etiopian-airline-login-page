"use client";
import React, { useState } from 'react';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ user: '', pass: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate a 2-second login check
    setTimeout(() => {
      setIsLoading(false);
      alert(`Welcome to Ethiopian Airlines, ${formData.user}!`);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      
      {/* 1. Background Image Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          // This uses a high-quality airplane image from the web
          backgroundImage: "url('https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=2070&auto=format&fit=crop')" 
        }}
      >
        {/* Dark Overlay to make the form readable */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
      </div>

      {/* 2. The Login Card (Note the 'relative z-10' to stay on top) */}
      <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-md rounded-lg shadow-2xl border-t-8 border-[#BF1E2E] overflow-hidden m-4">
        
        {/* Branding Header */}
        <div className="p-8 text-center bg-white">
          <h1 className="text-3xl font-extrabold text-[#008543] tracking-tight italic">
            ETHIOPIAN <span className="text-[#BF1E2E]">AIRLINES</span>
          </h1>
          <div className="h-1.5 w-24 bg-[#F9B233] mx-auto mt-2 rounded-full"></div>
          <p className="mt-4 text-gray-500 font-medium italic text-sm">"The New Spirit of Africa"</p>
        </div>

        {/* The Actual Form */}
        <form onSubmit={handleSubmit} className="px-10 pb-10 space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">ShebaMiles # or Email</label>
            <input 
              name="user"
              type="text" 
              className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#008543] outline-none transition-all text-black"
              placeholder="Enter your ID"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">PIN / Password</label>
            <input 
              name="pass"
              type="password" 
              className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#008543] outline-none transition-all text-black"
              placeholder="••••••••"
              required
            />
          </div>

          {/* Login Button with Loading Spinner */}
          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#008543] hover:bg-[#BF1E2E] text-white font-bold py-4 rounded shadow-lg transition-all duration-300 uppercase tracking-widest disabled:opacity-50 flex items-center justify-center"
          >
            {isLoading ? (
               <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : "Sign In"}
          </button>

          <div className="text-center pt-2">
            <a href="#" className="text-sm text-[#008543] hover:text-[#BF1E2E] font-semibold transition-colors">Forgot your password?</a>
          </div>
        </form>

        <div className="bg-gray-100 p-5 text-center border-t border-gray-200">
          <p className="text-xs text-gray-600 font-bold">
            Not a member? <span className="text-[#BF1E2E] cursor-pointer hover:underline">Join ShebaMiles</span>
          </p>
        </div>
      </div>
    </div>
  );
}