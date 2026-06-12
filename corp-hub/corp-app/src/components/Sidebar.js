import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  CalendarDays,
  CheckSquare,
  Megaphone,
  LogOut,
  Briefcase
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
  { to: '/calendar', icon: <CalendarDays size={20} />, label: 'Calendar' },
  { to: '/todos', icon: <CheckSquare size={20} />, label: 'My Tasks' },
  { to: '/announcements', icon: <Megaphone size={20} />, label: 'Announcements' },
];

const styles = {
  sidebar: {
    width: '220px',
    minHeight: '100vh',
    background: '#1e2a4a',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px 16px',
    gap: '8px',
    position: 'sticky',
    top: 0,
    height: '100vh',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: 'white',
    fontWeight: '800',
    fontSize: '1.2rem',
    marginBottom: '32px',
    padding: '0 8px',
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 14px',
    borderRadius: '10px',
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: '500',
    transition: 'all 0.2s ease',
  },
  activeLink: {
    background: '#4f6ef7',
    color: 'white',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 14px',
    borderRadius: '10px',
    color: '#94a3b8',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '500',
    width: '100%',
    marginTop: 'auto',
    transition: 'all 0.2s ease',
  },
  userCard: {
    background: '#2d3f6b',
    borderRadius: '12px',
    padding: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '24px',
  },
  avatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    background: '#4f6ef7',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: '700',
    fontSize: '0.9rem',
    flexShrink: 0,
  },
  userName: {
    color: 'white',
    fontWeight: '600',
    fontSize: '0.85rem',
  },
  userRole: {
    color: '#94a3b8',
    fontSize: '0.72rem',
  }
};

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <motion.div
      style={styles.sidebar}
      initial={{ x: -220 }}
      animate={{ x: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 25 }}
    >
      {/* Logo */}
      <div style={styles.logo}>
        <Briefcase size={22} color="#4f6ef7" />
        CorpHub
      </div>

      {/* User card */}
      <div style={styles.userCard}>
        <div style={styles.avatar}>KR</div>
        <div>
          <div style={styles.userName}>Krishna Rao</div>
          <div style={styles.userRole}>Software Engineer</div>
        </div>
      </div>

      {/* Nav links */}
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          style={({ isActive }) => ({
            ...styles.navLink,
            ...(isActive ? styles.activeLink : {}),
          })}
        >
          {item.icon}
          {item.label}
        </NavLink>
      ))}

      {/* Logout */}
      <button
        style={styles.logoutBtn}
        onClick={() => navigate('/')}
        onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.background = '#2d3f6b'; }}
        onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'transparent'; }}
      >
        <LogOut size={20} />
        Logout
      </button>
    </motion.div>
  );
}
