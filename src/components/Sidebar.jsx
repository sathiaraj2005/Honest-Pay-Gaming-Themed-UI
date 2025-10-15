import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Home, Calendar, Wallet, Headphones, LogOut } from "lucide-react";
import { Link } from "react-router-dom";

export default function Sidebar({ open = false, onClose = () => {} }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.45 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-30"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 220, damping: 28 }}
            className="fixed left-0 top-0 bottom-0 w-72 z-40 p-6 
                       bg-white/15 backdrop-blur-xl border-r border-white/20
                       shadow-[4px_0_20px_rgba(0,0,0,0.25)] 
                       flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-xl text-white/90">Menu</h3>
              <button
                className="px-3 py-1 rounded-md text-white/80 hover:text-white hover:bg-white/10 active:scale-95 transition"
                onClick={onClose}
              >
                ✕
              </button>
            </div>

            {/* Nav (mobile only) */}
            <nav className="flex flex-col gap-3 text-white/90 font-medium">
              <Link to="/dashboard" className="sidebar-btn" onClick={onClose}>
                <Home size={18} /> Browse
              </Link>
              <Link to="/myevents" className="sidebar-btn" onClick={onClose}>
                <Calendar size={18} /> My Events
              </Link>
              <Link to="/wallet" className="sidebar-btn" onClick={onClose}>
                <Wallet size={18} /> Wallet
              </Link>
              <Link to="/support" className="sidebar-btn" onClick={onClose}>
                <Headphones size={18} /> Support
              </Link>
              <button className="sidebar-btn" onClick={onClose}>
                <User size={18} /> Profile
              </button>
              <div className="h-[1px] bg-white/20 my-3" />
              <button className="sidebar-btn logout">
                <LogOut size={18} /> Logout
              </button>
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
