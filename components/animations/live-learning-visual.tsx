"use client";

import { motion } from "framer-motion";

export default function LiveLearningVisual() {
  return (
    <motion.div
      className="live-session-card"
      initial={{
        opacity: 0,
        x: 60,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.9,
      }}
    >
      {/* Background Effects */}
      <div className="live-session-grid" />
      <div className="live-session-glow" />

      {/* Live Badge */}
      <div className="live-badge">
        <span className="live-dot" />
        LIVE SESSION
      </div>

      {/* Session UI */}
      <div className="session-layout">
        
        {/* Main Mentor Window */}
        <motion.div
          className="session-video-large"
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="mentor-overlay">
            <div className="mentor-avatar">AI</div>

            <div className="mentor-meta">
              <h4>AI Engineering</h4>
              <p>Live Mentor Session</p>
            </div>
          </div>
        </motion.div>

        {/* Students */}
        <div className="session-video-row">
          {[0, 1, 2].map((item) => (
            <motion.div
              key={item}
              className="session-video-small"
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 4,
                delay: item * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="participant-avatar" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Text */}
      <div className="session-info">
        <div className="session-tag">
          Interactive Learning Experience
        </div>

        <div className="session-sub">
          Real mentors. Live interaction. Career-focused training.
        </div>
      </div>
    </motion.div>
  );
}