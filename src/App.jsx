import React from 'react';
import Navbar from './components/Navbar';
import Editor from './components/Editor';
import Preview from './components/Preview';
import ControlPanel from './components/ControlPanel';
import { ThemeProvider } from './context/ThemeContext';
import { PortfolioProvider } from './context/PortfolioContext';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  return (
    <ThemeProvider>
      <PortfolioProvider>
        <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 flex flex-col transition-all duration-500 overflow-hidden">
          {/* Animated Background Blobs */}
          <div className="fixed inset-0 pointer-events-none -z-10 blur-[150px] opacity-20 sm:opacity-30">
            <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary rounded-full" />
            <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-secondary rounded-full" />
            <div className="absolute top-[40%] right-[30%] w-[25%] h-[25%] bg-accent rounded-full animate-pulse" />
          </div>

          <Navbar />

          <main className="flex-1 flex flex-col md:flex-row gap-6 p-6 h-[calc(100vh-64px)] overflow-hidden">
            {/* Left Side: Editor */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex-1 h-full min-w-0"
            >
              <Editor />
            </motion.div>

            {/* Right Side: Preview */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="flex-1 h-full min-w-0"
            >
              <Preview />
            </motion.div>
          </main>

          <ControlPanel />

          {/* Toast Notification (Optional, maybe later) */}
          <div className="fixed top-20 right-6 z-50 pointer-events-none flex flex-col gap-2">
            {/* Logic for notifications can go here */}
          </div>
        </div>
      </PortfolioProvider>
    </ThemeProvider>
  );
};

export default App;
