import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Icon component for features
const Icon = ({ d }) => (
  <svg className="w-8 h-8 mb-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d} />
  </svg>
);

const LandingPage = () => {
  return (
    <div className="text-center py-20 px-6">
      {/* --- UPDATED: Text colors changed to use 'text-text' --- */}
      <motion.h1 
        className="text-5xl md:text-7xl font-extrabold mb-4 text-text"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Welcome to Mind Quest
      </motion.h1>
      <motion.p 
        className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        The smarter way to create, share, and analyze quizzes. Leverage the power of AI to build engaging learning experiences in seconds.
      </motion.p>

      {/* --- UPDATED: Button styles changed to match the new theme --- */}
      <motion.div 
        className="flex justify-center gap-4 mb-20"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Link to="/register" className="btn bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-transform hover:scale-105">
          Get Started for Free
        </Link>
        <Link to="/login" className="btn bg-card text-text border border-border hover:bg-border transition-colors py-3 px-8 rounded-lg">
          Login
        </Link>
      </motion.div>
      
      {/* --- UPDATED: Feature cards now use 'bg-card' and 'border-border' --- */}
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        <motion.div 
          className="bg-card p-6 rounded-xl border border-border shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Icon d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          <h3 className="text-xl font-bold text-text mb-2">AI-Powered Creation</h3>
          <p className="text-text-secondary">Generate complete quizzes instantly from a single, descriptive prompt.</p>
        </motion.div>

        <motion.div 
          className="bg-card p-6 rounded-xl border border-border shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Icon d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          <h3 className="text-xl font-bold text-text mb-2">Instant Analytics</h3>
          <p className="text-text-secondary">Get immediate insights into student performance and identify knowledge gaps.</p>
        </motion.div>

        <motion.div 
          className="bg-card p-6 rounded-xl border border-border shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <Icon d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          <h3 className="text-xl font-bold text-text mb-2">Role-Based Access</h3>
          <p className="text-text-secondary">Separate, dedicated dashboards and permissions for Teachers and Students.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;