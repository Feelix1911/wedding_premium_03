import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import HeroSection from './HeroSection';
import CountdownSection from './CountdownSection';
import TimelineSection from './TimelineSection';
import LocationSection from './LocationSection';
import FooterSection from './FooterSection';

const App = () => {
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (hasEntered) {
      document.documentElement.classList.add('unlocked');
      document.body.classList.add('unlocked');
    } else {
      document.documentElement.classList.remove('unlocked');
      document.body.classList.remove('unlocked');
      window.scrollTo(0, 0);
    }
  }, [hasEntered]);

  const handleEnter = () => {
    setHasEntered(true);
  };

  return (
    <div className="w-full min-h-screen flex flex-col font-montserrat select-none">
      {/* ══ HERO SECTION ══ */}
      <div className="w-full h-screen relative flex-shrink-0">
        <HeroSection hasEntered={hasEntered} onEnter={handleEnter} />
      </div>

      {/* ══ REVEALED INVITATION SECTIONS ══ */}
      {hasEntered && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="w-full flex flex-col z-10 relative"
        >
          <CountdownSection />
          <TimelineSection />
          <LocationSection />
          <FooterSection />
        </motion.div>
      )}
    </div>
  );
};

export default App;
