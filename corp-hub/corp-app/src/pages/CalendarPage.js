import React, { useState } from 'react';
import Calendar from 'react-calendar';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Clock, Users, MapPin, Plus, X } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

// Sample meeting data keyed by date string "YYYY-MM-DD"
const initialMeetings = {
  [toKey(new Date())]: [
    { id: 1, title: 'Daily Standup', time: '09:00', duration: '30 min', attendees: 'Dev Team', location: 'Zoom', color: '#4f6ef7' },
    { id: 2, title: 'Product Review', time: '11:30', duration: '1 hour', attendees: 'PMs, Design', location: 'Conference Room A', color: '#f97316' },
  ],
  [toKey(addDays(new Date(), 1))]: [
    { id: 3, title: 'Sprint Planning', time: '10:00', duration: '2 hours', attendees: 'Entire Team', location: 'Zoom', color: '#10b981' },
  ],
  [toKey(addDays(new Date(), 3))]: [
    { id: 4, title: '1:1 with Manager', time: '14:00', duration: '45 min', attendees: 'Sarah K.', location: "Manager's Office", color: '#8b5cf6' },
    { id: 5, title: 'Client Demo', time: '16:00', duration: '1 hour', attendees: 'Sales, Dev', location: 'Google Meet', color: '#f43f5e' },
  ],
};

function toKey(date) {
  return date.toISOString().split('T')[0];
}
function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

const styles = {
  pageTitle: { fontSize: '1.6rem', fontWeight: '800', color: '#1a202c', marginBottom: '6px' },
  pageSubtitle: { color: '#718096', fontSize: '0.92rem', marginBottom: '28px' },
  layout: { display: 'grid', gridTemplateColumns: '380px 1fr', gap: '24px' },
  calCard: { background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  rightPanel: { display: 'flex', flexDirection: 'column', gap: '16px' },
  sectionTitle: { fontWeight: '700', fontSize: '1rem', color: '#1a202c', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' },
  meetingCard: { background: 'white', borderRadius: '14px', padding: '18px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderLeft: '4px solid' },
  meetingTitle: { fontWeight: '700', fontSize: '0.95rem', color: '#1a202c', marginBottom: '10px' },
  meetingMeta: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#718096', marginBottom: '6px' },
  noMeetings: { color: '#94a3b8', fontSize: '0.9rem', padding: '20px 0', textAlign: 'center' },
  addBtn: {
    display: 'flex', alignItems: 'center', gap: '8px',
    background: '#4f6ef7', color: 'white', border: 'none',
    padding: '10px 18px', borderRadius: '10px', fontSize: '0.88rem',
    fontWeight: '600', cursor: 'pointer', marginBottom: '8px', width: '100%',
    justifyContent: 'center',
  },
  modal: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
  },
  modalCard: {
    background: 'white', borderRadius: '18px', padding: '28px',
    width: '420px', boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
  },
  modalTitle: { fontWeight: '700', fontSize: '1.1rem', color: '#1a202c', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  input: {
    width: '100%', padding: '10px 14px', borderRadius: '10px',
    border: '1.5px solid #e2e8f0', fontSize: '0.9rem', marginBottom: '12px',
    outline: 'none', fontFamily: 'Inter, sans-serif',
  },
  label: { fontSize: '0.8rem', fontWeight: '600', color: '#4a5568', marginBottom: '4px', display: 'block' },
  saveBtn: {
    width: '100%', background: '#4f6ef7', color: 'white', border: 'none',
    padding: '12px', borderRadius: '10px', fontWeight: '700', fontSize: '0.95rem',
    cursor: 'pointer', marginTop: '8px',
  },
};

const colorOptions = ['#4f6ef7', '#10b981', '#f97316', '#f43f5e', '#8b5cf6'];

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [meetings, setMeetings] = useState(initialMeetings);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', time: '', duration: '', attendees: '', location: '', color: '#4f6ef7' });

  const key = toKey(selectedDate);
  const dayMeetings = meetings[key] || [];

  function hasMeeting(date) {
    return !!meetings[toKey(date)]?.length;
  }

  function addMeeting() {
    if (!form.title.trim()) return;
    const newMeeting = { ...form, id: Date.now() };
    setMeetings(prev => ({
      ...prev,
      [key]: [...(prev[key] || []), newMeeting],
    }));
    setForm({ title: '', time: '', duration: '', attendees: '', location: '', color: '#4f6ef7' });
    setShowModal(false);
  }

  function deleteMeeting(id) {
    setMeetings(prev => ({
      ...prev,
      [key]: prev[key].filter(m => m.id !== id),
    }));
  }

  return (
    <PageWrapper>
      <div style={styles.pageTitle}>Meeting Calendar</div>
      <div style={styles.pageSubtitle}>Click a date to view or add meetings</div>

      <div style={styles.layout}>
        {/* Calendar */}
        <motion.div style={styles.calCard} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            tileContent={({ date, view }) =>
              view === 'month' && hasMeeting(date) ? (
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4f6ef7' }} />
                </div>
              ) : null
            }
          />
        </motion.div>

        {/* Right panel */}
        <div style={styles.rightPanel}>
          <motion.div
            style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div style={styles.sectionTitle}>
              <CalendarDays size={18} color="#4f6ef7" />
              {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </div>

            <button style={styles.addBtn} onClick={() => setShowModal(true)}>
              <Plus size={16} /> Add Meeting
            </button>

            <AnimatePresence>
              {dayMeetings.length === 0 ? (
                <div style={styles.noMeetings}>No meetings scheduled for this day.</div>
              ) : (
                dayMeetings.map((m, i) => (
                  <motion.div
                    key={m.id}
                    style={{ ...styles.meetingCard, borderLeftColor: m.color, marginBottom: '12px' }}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={styles.meetingTitle}>{m.title}</div>
                      <button
                        onClick={() => deleteMeeting(m.id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#cbd5e0' }}
                      >
                        <X size={16} />
                      </button>
                    </div>
                    {m.time && <div style={styles.meetingMeta}><Clock size={13} /> {m.time} {m.duration && `· ${m.duration}`}</div>}
                    {m.attendees && <div style={styles.meetingMeta}><Users size={13} /> {m.attendees}</div>}
                    {m.location && <div style={styles.meetingMeta}><MapPin size={13} /> {m.location}</div>}
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Add Meeting Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            style={styles.modal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              style={styles.modalCard}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <div style={styles.modalTitle}>
                Add Meeting
                <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#718096' }}>
                  <X size={20} />
                </button>
              </div>

              <label style={styles.label}>Meeting Title *</label>
              <input style={styles.input} placeholder="e.g. Team Sync" value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })} />

              <label style={styles.label}>Time</label>
              <input style={styles.input} type="time" value={form.time}
                onChange={e => setForm({ ...form, time: e.target.value })} />

              <label style={styles.label}>Duration</label>
              <input style={styles.input} placeholder="e.g. 1 hour" value={form.duration}
                onChange={e => setForm({ ...form, duration: e.target.value })} />

              <label style={styles.label}>Attendees</label>
              <input style={styles.input} placeholder="e.g. Dev Team" value={form.attendees}
                onChange={e => setForm({ ...form, attendees: e.target.value })} />

              <label style={styles.label}>Location / Link</label>
              <input style={styles.input} placeholder="e.g. Zoom" value={form.location}
                onChange={e => setForm({ ...form, location: e.target.value })} />

              <label style={styles.label}>Color</label>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                {colorOptions.map(c => (
                  <div key={c} onClick={() => setForm({ ...form, color: c })}
                    style={{ width: '26px', height: '26px', borderRadius: '50%', background: c, cursor: 'pointer',
                      border: form.color === c ? '3px solid #1a202c' : '3px solid transparent' }} />
                ))}
              </div>

              <button style={styles.saveBtn} onClick={addMeeting}>Save Meeting</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
