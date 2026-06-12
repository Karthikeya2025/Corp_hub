import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, ArrowRight, Users, Calendar, CheckSquare } from 'lucide-react';

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1e2a4a 0%, #2d3f6b 50%, #1e2a4a 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 20px',
    textAlign: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  navBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 40px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: 'white',
    fontWeight: '800',
    fontSize: '1.3rem',
  },
  badge: {
    background: 'rgba(79,110,247,0.2)',
    border: '1px solid rgba(79,110,247,0.4)',
    color: '#a5b4fc',
    padding: '6px 16px',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: '600',
  },
  heading: {
    fontSize: '3.5rem',
    fontWeight: '800',
    color: 'white',
    lineHeight: 1.15,
    maxWidth: '680px',
    marginBottom: '20px',
  },
  highlight: {
    color: '#6b8fff',
  },
  subtext: {
    color: '#94a3b8',
    fontSize: '1.1rem',
    maxWidth: '500px',
    lineHeight: 1.6,
    marginBottom: '40px',
  },
  btn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    background: '#4f6ef7',
    color: 'white',
    border: 'none',
    padding: '14px 32px',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 8px 24px rgba(79,110,247,0.4)',
  },
  featuresRow: {
    display: 'flex',
    gap: '20px',
    marginTop: '64px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  featureCard: {
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '16px',
    padding: '24px',
    width: '180px',
    color: 'white',
  },
  featureIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    background: 'rgba(79,110,247,0.25)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '12px',
  },
  featureTitle: {
    fontWeight: '600',
    fontSize: '0.9rem',
    marginBottom: '6px',
  },
  featureDesc: {
    color: '#94a3b8',
    fontSize: '0.78rem',
    lineHeight: 1.5,
  },
  circle1: {
    position: 'absolute',
    width: '400px',
    height: '400px',
    borderRadius: '50%',
    background: 'rgba(79,110,247,0.08)',
    top: '-100px',
    right: '-100px',
    pointerEvents: 'none',
  },
  circle2: {
    position: 'absolute',
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    background: 'rgba(79,110,247,0.06)',
    bottom: '-80px',
    left: '-80px',
    pointerEvents: 'none',
  },
};

const features = [
  { icon: <LayoutDashboard size={20} color="#6b8fff" />, title: 'Dashboard', desc: 'See your day at a glance' },
  { icon: <Calendar size={20} color="#6b8fff" />, title: 'Meetings', desc: 'Track all your meetings' },
  { icon: <CheckSquare size={20} color="#6b8fff" />, title: 'Tasks', desc: 'Manage your to-do list' },
  { icon: <Users size={20} color="#6b8fff" />, title: 'Team', desc: 'Stay connected with peers' },
];

// quick import fix
function LayoutDashboard({ size, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="9"></rect>
      <rect x="14" y="3" width="7" height="5"></rect>
      <rect x="14" y="12" width="7" height="9"></rect>
      <rect x="3" y="16" width="7" height="5"></rect>
    </svg>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      {/* decorative circles */}
      <div style={styles.circle1} />
      <div style={styles.circle2} />

      {/* Navbar */}
      <motion.nav
        style={styles.navBar}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div style={styles.logo}>
          <Briefcase size={22} color="#4f6ef7" />
          CorpHub
        </div>
        <div style={styles.badge}>Employee Portal v1.0</div>
      </motion.nav>

      {/* Hero */}
      <motion.h1
        style={styles.heading}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        Your work,{' '}
        <span style={styles.highlight}>all in one place</span>
      </motion.h1>

      <motion.p
        style={styles.subtext}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.6 }}
      >
        CorpHub is your company's internal employee portal - manage tasks, track meetings, and stay updated with team announcements.
      </motion.p>

      <motion.button
        style={styles.btn}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        whileHover={{ scale: 1.05, boxShadow: '0 12px 32px rgba(79,110,247,0.5)' }}
        whileTap={{ scale: 0.97 }}
        onClick={() => navigate('/dashboard')}
      >
        Enter Portal <ArrowRight size={18} />
      </motion.button>

      {/* Feature cards */}
      <div style={styles.featuresRow}>
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            style={styles.featureCard}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.1 }}
            whileHover={{ y: -6, background: 'rgba(255,255,255,0.1)' }}
          >
            <div style={styles.featureIcon}>{f.icon}</div>
            <div style={styles.featureTitle}>{f.title}</div>
            <div style={styles.featureDesc}>{f.desc}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
