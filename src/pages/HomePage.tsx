import React from 'react';
import { motion, type Variants, type TargetAndTransition } from 'framer-motion';
import './homepage.styles.css';

const HomePage: React.FC = () => {
  // Animation variants
  const fadeIn: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const floatAnimation: TargetAndTransition = {
    y: [0, -15, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <div className="homepage-container">
      {/* Hero Section */}
      <motion.section 
        className="hero-section"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <motion.h1 className="hero-title">
          Gauriamma
        </motion.h1>
        
        <motion.div 
          className="deity-image-wrapper"
          animate={floatAnimation}
        >
          {/* Note: Sourcing image from public/images/gauriamma.jpeg as per project structure */}
          <img 
            src="/images/gauriamma.jpeg" 
            alt="Gauriamma, The Deity" 
            className="deity-image"
          />
        </motion.div>
      </motion.section>

      {/* Content Sections */}
      <motion.div 
        className="content-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          visible: { transition: { staggerChildren: 0.2 } }
        }}
      >
        <div id="about">
          <ContentCard title="Who is Gauriamma?">
            Known across the realms as the <strong>Cosmic Weaver</strong>. 
            She who knits the fabric of reality with threads of irony and wisdom.
          </ContentCard>
        </div>

        <ContentCard title="Her Powers">
          <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>
            <li>Summoning coffee from the void.</li>
            <li>The Gaze of Judgment (Critical Hit +50).</li>
            <li>Bending deadlines to her will.</li>
          </ul>
        </ContentCard>

        <ContentCard title="History">
          Ancient texts (circa 1999) speak of her origins. 
          She descended from the Celestial Plane of "The 90s" to grace us 
          with millennial aesthetic and divine playlists.
        </ContentCard>

        <div id="vision">
          <ContentCard title="Main Vision">
            Her divine plan involves world domination through impeccable vibes, 
            mandatory brunch hours, and the eradication of bad WiFi signals.
          </ContentCard>
        </div>

        <div id="contact">
          <ContentCard title="Contact">
             Reach out to the divine one via telepathy or slide into the DMs. 
             (Response time may vary based on mercury retrograde).
          </ContentCard>
        </div>
      </motion.div>
    </div>
  );
};

// Helper Component for consistent animation
const ContentCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const itemVariant: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <motion.article className="content-card" variants={itemVariant}>
      <h2 className="section-title">{title}</h2>
      <div className="section-text">{children}</div>
    </motion.article>
  );
};

export default HomePage;
