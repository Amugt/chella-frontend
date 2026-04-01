import React from "react";
import Navbar from "../../component/layout/Navbar";
import { ArrowRight, Coins, Users, Zap } from "lucide-react";

import { Link } from "react-router-dom";
export default function LandingPage() {
  return (
    <div className="bg-gray-900 min-h-screen">
      <Navbar />
      <section className="px-8 py-20 text-center max-w-4xl mx-auto fade-in">
        <h1 className="text-6xl font-bold font-montserrat mb-6 leading-tight">
          Turn Every Action Into <span className="text-[#FFD700]">Reward</span>
        </h1>
        <p className="text-xl text-gray-400 mb-12 font-poppins">
          Earn bonuses, complete tasks, and grow your network with Chella. The
          exclusive financial membership for the rewards generation.
        </p>

        <div className="flex gap-4 justify-center mb-16">
          <Link to="/register">
            <button className="btn-gold flex items-center gap-2">
              Get Started <ArrowRight size={20} />
            </button>
          </Link>
          <Link to="/login">
            <button className="btn-dark">Login to Account</button>
          </Link>
        </div>
      </section>

      <section className="px-8 py-16 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold font-montserrat text-center mb-16">
          Why Choose Chella?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#1A1A1A] border border-gray-800 rounded-xl p-8 hover:border-[#FFD700] transition-colors duration-300">
            <div className="bg-[#2A2A2A] w-14 h-14 rounded-lg flex items-center justify-center mb-6">
              <Coins className="text-[#FFD700]" size={28} />
            </div>
            <h3 className="text-2xl font-bold font-montserrat mb-3">
              100 ETB Signup Bonus
            </h3>
            <p className="text-gray-400">
              Get credited instantly when you register and start earning
              immediately.
            </p>
          </div>

          <div className="bg-[#1A1A1A] border border-gray-800 rounded-xl p-8 hover:border-[#FFD700] transition-colors duration-300">
            <div className="bg-[#2A2A2A] w-14 h-14 rounded-lg flex items-center justify-center mb-6">
              <Users className="text-[#FFD700]" size={28} />
            </div>
            <h3 className="text-2xl font-bold font-montserrat mb-3">
              20 ETB per Referral
            </h3>
            <p className="text-gray-400">
              Share your code and earn rewards for every friend who joins
              Chella.
            </p>
          </div>

          <div className="bg-[#1A1A1A] border border-gray-800 rounded-xl p-8 hover:border-[#FFD700] transition-colors duration-300">
            <div className="bg-[#2A2A2A] w-14 h-14 rounded-lg flex items-center justify-center mb-6">
              <Zap className="text-[#FFD700]" size={28} />
            </div>
            <h3 className="text-2xl font-bold font-montserrat mb-3">
              Daily Reward Tasks
            </h3>
            <p className="text-gray-400">
              Complete simple tasks daily and watch your balance grow
              effortlessly.
            </p>
          </div>
        </div>
      </section>
        <section className="px-8 py-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="bg-[#1A1A1A] rounded-xl p-8 text-center border border-gray-800">
            <div className="text-4xl font-bold text-[#FFD700] mb-2">50K+</div>
            <p className="text-gray-400">Active Users</p>
          </div>
          <div className="bg-[#1A1A1A] rounded-xl p-8 text-center border border-gray-800">
            <div className="text-4xl font-bold text-[#FFD700] mb-2">500K+</div>
            <p className="text-gray-400">ETB Distributed</p>
          </div>
          <div className="bg-[#1A1A1A] rounded-xl p-8 text-center border border-gray-800">
            <div className="text-4xl font-bold text-[#FFD700] mb-2">3</div>
            <p className="text-gray-400">Currencies Supported</p>
          </div>
          <div className="bg-[#1A1A1A] rounded-xl p-8 text-center border border-gray-800">
            <div className="text-4xl font-bold text-[#FFD700] mb-2">99%</div>
            <p className="text-gray-400">User Satisfaction</p>
          </div>
        </div>
      </section>
        <section className="px-8 py-20 text-center bg-gradient-to-r from-transparent via-[#FFD700]/10 to-transparent rounded-2xl mx-8 mb-20">
        <h2 className="text-4xl font-bold font-montserrat mb-6">Ready to Start Earning?</h2>
        <p className="text-xl text-gray-400 mb-8">Join thousands of users already rewarded by Chella.</p>
        <Link to="/register">
          <button className="btn-gold">Create Your Account Now</button>
        </Link>
      </section>
       <footer className="border-t border-gray-800 py-8 px-8 text-center text-gray-600">
        <p className="font-poppins">Chella © 2026 | Yai Software Technlogies</p>
      </footer>
    </div>
  );
}
