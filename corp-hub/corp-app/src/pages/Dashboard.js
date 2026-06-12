import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, CalendarDays, Megaphone, Clock } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const styles = {
  header: {
    marginBottom: '32px',
  },
  greeting: {
    fontSize: '1.8rem',
    fontWeight: '800',
    color: '#1a202c',
    marginBottom: '6px',
  },
  subtext: {
    color: '#718096',
    fontSize: '0.95rem',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '32px',
  },
  statCard: {
    background: 'white',
    borderRadius: '16px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  },
  statIcon: {
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabel: {
    color: '#718096',
    fontSize: '0.85rem',
    fontWeight: '500',
  },
  statValue: {
    fontSize: '2rem',
    fontWeight: '800',
    color: '#1a202c',
    lineHeight: 1,
  },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  },
  card: {
    background: 'white',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  },
  cardTitle: {
    fontWeight: '700',
    fontSize: '1rem',
    color: '#1a202c',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  meetingItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 0',
    borderBottom: '1px solid #f0f4f8',
  },
  meetingDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  meetingName: {
    fontWeight: '600',
    fontSize: '0.88rem',
    color: '#1a202c',
  },
  meetingTime: {
    fontSize: '0.78rem',
    color: '#718096',
  },
  taskItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '8px 0',
    fontSize: '0.88rem',
    color: '#1a202c',
    borderBottom: '1px solid #f0f4f8',
  },
  taskDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#4f6ef7',
    flexShrink: 0,
  },
  quickTipCard: {
    background: 'linear-gradient(135deg, #4f6ef7, #6b8fff)',
    borderRadius: '16px',
    padding: '24px',
    color: 'white',
    marginTop: '20px',
  },
  tipTitle: {
    fontWeight: '700',
    fontSize: '1rem',
    marginBottom: '8px',
  },
  tipText: {
    fontSize: '0.88rem',
    opacity: 0.85,
    lineHeight: 1.5,
  },
};

const upcomingMeetings = [
  { name: 'Daily Standup', time: '9:00 AM', color: '#4f6ef7' },
  { name: 'Product Review', time: '11:30 AM', color: '#f97316' },
  { name: 'Sprint Planning', time: '2:00 PM', color: '#10b981' },
  { name: '1:1 with Manager', time: '4:00 PM', color: '#8b5cf6' },
];

const pendingTasks = [
  'Update Q3 report slides',
  'Review pull request #42',
  'Send meeting notes to team',
  'Schedule client call',
];

const stats = [
  { label: 'Meetings Today', value: '4', icon: <CalendarDays size={22} color="#4f6ef7" />, bg: '#e0e7ff' },
  { label: 'Tasks Pending', value: '7', icon: <CheckSquare size={22} color="#10b981" />, bg: '#d1fae5' },
  { label: 'Announcements', value: '3', icon: <Megaphone size={22} color="#f97316" />, bg: '#ffedd5' },
  { label: 'Hours Logged', value: '5.5', icon: <Clock size={22} color="#8b5cf6" />, bg: '#ede9fe' },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function Dashboard() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <PageWrapper>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.greeting}>{getGreeting()}, Krishna 👋</div>
        <div style={styles.subtext}>
          {time.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          {' · '}
          {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </div>
      </div>

      {/* Stats */}
      <div style={styles.statsGrid}>
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            style={styles.statCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}
          >
            <div style={{ ...styles.statIcon, background: s.bg }}>{s.icon}</div>
            <div style={styles.statLabel}>{s.label}</div>
            <div style={styles.statValue}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Two-col content */}
      <div style={styles.twoCol}>
        {/* Meetings */}
        <motion.div
          style={styles.card}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35 }}
        >
          <div style={styles.cardTitle}>
            <CalendarDays size={18} color="#4f6ef7" /> Today's Meetings
          </div>
          {upcomingMeetings.map((m) => (
            <div key={m.name} style={styles.meetingItem}>
              <div style={{ ...styles.meetingDot, background: m.color }} />
              <div>
                <div style={styles.meetingName}>{m.name}</div>
                <div style={styles.meetingTime}>{m.time}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Tasks */}
        <motion.div
          style={styles.card}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div style={styles.cardTitle}>
            <CheckSquare size={18} color="#10b981" /> Pending Tasks
          </div>
          {pendingTasks.map((t) => (
            <div key={t} style={styles.taskItem}>
              <div style={styles.taskDot} />
              {t}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Quick tip card */}
      <motion.div
        style={styles.quickTipCard}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div style={styles.tipTitle}>💡 Tip of the Day</div>
        <div style={styles.tipText}>
          Use keyboard shortcuts to navigate faster! Press <strong>Ctrl+K</strong> in most tools to open a quick search panel. Small habits save big time over a year.
        </div>
      </motion.div>
    </PageWrapper>
  );
}
