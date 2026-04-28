import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#fffbeb] text-fuchsia-900 overflow-x-hidden flex flex-col font-sans">
      {/* Playful background shapes persistent across routes */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none z-0"></div>
      <div className="fixed top-[20%] right-[10%] w-[20%] h-[20%] bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none z-0"></div>

      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
          transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
          className="flex-grow pt-32 relative z-10"
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
};

export default Layout;
