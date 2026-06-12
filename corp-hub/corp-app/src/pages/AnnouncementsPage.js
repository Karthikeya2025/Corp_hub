import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Megaphone, ChevronDown, ChevronUp, Pin } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const announcements = [
  {
    id: 1,
    title: '🎉 Company Offsite – Save the Date!',
    category: 'Event',
    date: 'June 10, 2025',
    pinned: true,
    preview: 'This year\'s company offsite is scheduled for August 14–16 in Goa.',
    full: 'This year\'s company offsite is scheduled for August 14–16 in Goa. All employees are expected to attend. HR will share the travel and accommodation details by end of this week. Please ensure your manager has approved your leave for those days. It\'s going to be a fun-filled 3 days of team building, strategy sessions, and relaxation!',
    color: '#4f6ef7',
  },
  {
    id: 2,
    title: '📋 New WFH Policy Update',
    category: 'Policy',
    date: 'June 8, 2025',
    pinned: true,
    preview: 'The updated Work-From-Home policy is effective from July 1st.',
    full: 'The updated Work-From-Home policy is effective from July 1st. Employees can now work remotely up to 3 days a week, up from the current 2 days. Please read the full policy document shared on the company Confluence page. Any questions should be directed to your HR business partner.',
    color: '#f97316',
  },
  {
    id: 3,
    title: '🏆 Q2 Top Performer Awards',
    category: 'Recognition',
    date: 'June 5, 2025',
    pinned: false,
    preview: 'Congratulations to the Q2 top performers across all departments!',
    full: 'Congratulations to the Q2 top performers across all departments! Engineering: Priya S. | Design: Rahul K. | Sales: Meena R. | Operations: Arjun P. The awards ceremony will be held on June 20th at 4 PM in the main conference hall. All are welcome to attend and celebrate together!',
    color: '#10b981',
  },
  {
    id: 4,
    title: '🔧 Planned IT Maintenance – June 22',
    category: 'IT',
    date: 'June 3, 2025',
    pinned: false,
    preview: 'Internal systems will be down for maintenance on June 22 from 2 AM to 6 AM.',
    full: 'Internal systems will be down for maintenance on June 22 from 2 AM to 6 AM IST. This includes email, Slack, the HR portal, and the project tracker. Please plan your work accordingly. Emergency support will still be available via the IT helpline. We apologize for any inconvenience.',
    color: '#8b5cf6',
  },
];

const CATEGORIES = ['All', 'Event', 'Policy', 'Recognition', 'IT'];

const styles = {
  pageTitle: { fontSize: '1.6rem', fontWeight: '800', color: '#1a202c', marginBottom: '6px' },
  pageSubtitle: { color: '#718096', fontSize: '0.92rem', marginBottom: '28px' },
  filters: { display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' },
  filterBtn: {
    padding: '6px 16px', borderRadius: '20px', border: '1.5px solid #e2e8f0',
    fontSize: '0.82rem', fontWeight: '600', cursor: 'pointer', background: 'white', color: '#718096',
  },
  filterActive: { background: '#4f6ef7', color: 'white', borderColor: '#4f6ef7' },
  card: {
    background: 'white', borderRadius: '16px', padding: '20px 22px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)', marginBottom: '14px',
    borderLeft: '4px solid',
  },
  cardTop: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '8px' },
  cardTitle: { fontWeight: '700', fontSize: '1rem', color: '#1a202c', flex: 1 },
  badge: { padding: '3px 10px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: '700', marginLeft: '10px', flexShrink: 0 },
  cardDate: { fontSize: '0.78rem', color: '#94a3b8', marginBottom: '10px' },
  cardPreview: { fontSize: '0.88rem', color: '#4a5568', lineHeight: 1.5 },
  cardFull: { fontSize: '0.88rem', color: '#4a5568', lineHeight: 1.6, marginTop: '8px', paddingTop: '8px', borderTop: '1px solid #f0f4f8' },
  toggleBtn: {
    background: 'none', border: 'none', cursor: 'pointer',
    display: 'flex', alignItems: 'center', gap: '4px',
    color: '#4f6ef7', fontSize: '0.82rem', fontWeight: '600', marginTop: '10px', padding: 0,
  },
  pinnedBadge: {
    display: 'flex', alignItems: 'center', gap: '4px',
    fontSize: '0.72rem', fontWeight: '700', color: '#f97316',
    background: '#fff7ed', padding: '3px 10px', borderRadius: '20px',
  },
};

export default function AnnouncementsPage() {
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState({});

  const filtered = announcements.filter(a => filter === 'All' || a.category === filter);
  const pinned = filtered.filter(a => a.pinned);
  const rest = filtered.filter(a => !a.pinned);

  function toggle(id) {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function renderCard(a, i) {
    const isOpen = expanded[a.id];
    return (
      <motion.div
        key={a.id}
        style={{ ...styles.card, borderLeftColor: a.color }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.07 }}
        layout
      >
        <div style={styles.cardTop}>
          <div style={styles.cardTitle}>{a.title}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {a.pinned && (
              <div style={styles.pinnedBadge}><Pin size={11} /> Pinned</div>
            )}
            <div style={{ ...styles.badge, background: a.color + '22', color: a.color }}>{a.category}</div>
          </div>
        </div>
        <div style={styles.cardDate}>{a.date}</div>
        <div style={styles.cardPreview}>{a.preview}</div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              style={styles.cardFull}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
            >
              {a.full}
            </motion.div>
          )}
        </AnimatePresence>

        <button style={styles.toggleBtn} onClick={() => toggle(a.id)}>
          {isOpen ? <><ChevronUp size={15} /> Read less</> : <><ChevronDown size={15} /> Read more</>}
        </button>
      </motion.div>
    );
  }

  return (
    <PageWrapper>
      <div style={styles.pageTitle}>Announcements</div>
      <div style={styles.pageSubtitle}>Company-wide updates and important notices</div>

      <div style={styles.filters}>
        {CATEGORIES.map(c => (
          <button
            key={c}
            style={{ ...styles.filterBtn, ...(filter === c ? styles.filterActive : {}) }}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {pinned.length > 0 && (
        <>
          <div style={{ fontWeight: '700', fontSize: '0.82rem', color: '#94a3b8', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '12px' }}>
            📌 Pinned
          </div>
          {pinned.map((a, i) => renderCard(a, i))}
          <div style={{ fontWeight: '700', fontSize: '0.82rem', color: '#94a3b8', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '12px', marginTop: '8px' }}>
            Recent
          </div>
        </>
      )}

      {rest.map((a, i) => renderCard(a, i + pinned.length))}

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', color: '#94a3b8', padding: '40px', fontSize: '0.95rem' }}>
          <Megaphone size={40} color="#cbd5e0" style={{ marginBottom: '12px' }} />
          <div>No announcements in this category.</div>
        </div>
      )}
    </PageWrapper>
  );
}
