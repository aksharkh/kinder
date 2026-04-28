import React from 'react';
import { NavLink } from 'react-router-dom';
import { Smile } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed w-full z-50 pt-6 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between bg-white/80 backdrop-blur-md px-8 py-4 rounded-[2rem] border-4 border-white shadow-xl shadow-pink-100/50">
        <NavLink to="/" className="flex items-center gap-3 group">
          <motion.div 
            whileHover={{ rotate: 180 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="bg-pink-500 text-white p-2 rounded-full transform -rotate-12 group-hover:bg-yellow-400 transition-colors"
          >
            <Smile className="w-8 h-8" />
          </motion.div>
          <span className="text-2xl font-black text-pink-500 tracking-tight">Little<span className="text-yellow-500">Stars</span></span>
        </NavLink>
        
        <div className="hidden md:flex gap-8 text-lg font-bold text-fuchsia-600">
          <NavLink to="/" className={({ isActive }) => isActive ? 'text-pink-500 underline decoration-4 underline-offset-4' : 'hover:text-pink-400 hover:-translate-y-1 transition-transform'}>
            Home
          </NavLink>
          <NavLink to="/story" className={({ isActive }) => isActive ? 'text-cyan-500 underline decoration-4 underline-offset-4' : 'hover:text-cyan-400 hover:-translate-y-1 transition-transform'}>
            Our Story
          </NavLink>
          <NavLink to="/activities" className={({ isActive }) => isActive ? 'text-yellow-500 underline decoration-4 underline-offset-4' : 'hover:text-yellow-400 hover:-translate-y-1 transition-transform'}>
            Activities
          </NavLink>
        </div>

        <NavLink to="/enroll" className="px-8 py-3 bg-yellow-400 hover:bg-yellow-300 text-yellow-900 font-bold text-lg rounded-full transition-transform hover:scale-105 shadow-lg border-b-4 border-yellow-500 active:translate-y-1 active:border-b-0">
          Join the Fun!
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
