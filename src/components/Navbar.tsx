'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Table2, LogOut, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2">
            <Table2 className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
            <span className="text-xl font-bold text-slate-900 dark:text-white">TanSheet</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/explore" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 font-medium">Explore</Link>
            <Link href="/dashboard" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 font-medium flex items-center gap-1"><LayoutDashboard className="w-4 h-4" /> Dashboard</Link>
          </div>
          <button className="md:hidden p-2 text-slate-600" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="md:hidden border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="px-4 py-4 space-y-4">
              <Link href="/explore" onClick={() => setMobileOpen(false)} className="block text-slate-600 font-medium">Explore</Link>
              <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="block text-slate-600 font-medium">Dashboard</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}