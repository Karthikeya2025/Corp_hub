import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Pencil, Check, X, CheckSquare } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const PRIORITY_COLORS = {
  High: { bg: '#fee2e2', text: '#dc2626' },
  Medium: { bg: '#fef3c7', text: '#d97706' },
  Low: { bg: '#dcfce7', text: '#16a34a' },
};

const initialTodos = [
  { id: 1, text: 'Update Q3 report slides', priority: 'High', done: false },
  { id: 2, text: 'Review pull request #42', priority: 'High', done: false },
  { id: 3, text: 'Send meeting notes to team', priority: 'Medium', done: true },
  { id: 4, text: 'Schedule client call for Friday', priority: 'Medium', done: false },
  { id: 5, text: 'Update personal OKRs', priority: 'Low', done: false },
];

const styles = {
  pageTitle: { fontSize: '1.6rem', fontWeight: '800', color: '#1a202c', marginBottom: '6px' },
  pageSubtitle: { color: '#718096', fontSize: '0.92rem', marginBottom: '28px' },
  topBar: { display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' },
  input: {
    flex: 1, padding: '12px 16px', borderRadius: '12px',
    border: '1.5px solid #e2e8f0', fontSize: '0.92rem',
    fontFamily: 'Inter, sans-serif', outline: 'none', minWidth: '200px',
  },
  select: {
    padding: '12px 14px', borderRadius: '12px',
    border: '1.5px solid #e2e8f0', fontSize: '0.88rem',
    fontFamily: 'Inter, sans-serif', outline: 'none', color: '#1a202c', background: 'white',
  },
  addBtn: {
    display: 'flex', alignItems: 'center', gap: '8px',
    background: '#4f6ef7', color: 'white', border: 'none',
    padding: '12px 20px', borderRadius: '12px', fontSize: '0.9rem',
    fontWeight: '600', cursor: 'pointer',
  },
  filters: { display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' },
  filterBtn: {
    padding: '6px 16px', borderRadius: '20px', border: '1.5px solid #e2e8f0',
    fontSize: '0.82rem', fontWeight: '600', cursor: 'pointer', background: 'white', color: '#718096',
  },
  filterActive: { background: '#4f6ef7', color: 'white', borderColor: '#4f6ef7' },
  todoCard: {
    background: 'white', borderRadius: '14px', padding: '16px 20px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)', display: 'flex',
    alignItems: 'center', gap: '14px', marginBottom: '12px',
  },
  checkBtn: {
    width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #cbd5e0',
    background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0, transition: 'all 0.2s',
  },
  todoText: { flex: 1, fontSize: '0.92rem', color: '#1a202c', fontWeight: '500' },
  doneTodoText: { flex: 1, fontSize: '0.92rem', color: '#94a3b8', fontWeight: '500', textDecoration: 'line-through' },
  badge: { padding: '3px 10px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: '700', flexShrink: 0 },
  iconBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: '4px', borderRadius: '8px', color: '#94a3b8' },
  editInput: {
    flex: 1, padding: '6px 10px', borderRadius: '8px',
    border: '1.5px solid #4f6ef7', fontSize: '0.92rem',
    fontFamily: 'Inter, sans-serif', outline: 'none',
  },
  statsRow: {
    display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap',
  },
  statPill: {
    background: 'white', borderRadius: '10px', padding: '10px 18px',
    fontSize: '0.82rem', fontWeight: '600', color: '#4a5568',
    boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
  },
};

const FILTER_OPTIONS = ['All', 'Active', 'Completed'];

export default function TodoPage() {
  const [todos, setTodos] = useState(initialTodos);
  const [newText, setNewText] = useState('');
  const [newPriority, setNewPriority] = useState('Medium');
  const [filter, setFilter] = useState('All');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const filtered = todos.filter(t => {
    if (filter === 'Active') return !t.done;
    if (filter === 'Completed') return t.done;
    return true;
  });

  function addTodo() {
    if (!newText.trim()) return;
    setTodos([{ id: Date.now(), text: newText.trim(), priority: newPriority, done: false }, ...todos]);
    setNewText('');
  }

  function toggleTodo(id) {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function deleteTodo(id) {
    setTodos(todos.filter(t => t.id !== id));
  }

  function startEdit(todo) {
    setEditId(todo.id);
    setEditText(todo.text);
  }

  function saveEdit(id) {
    if (!editText.trim()) return;
    setTodos(todos.map(t => t.id === id ? { ...t, text: editText.trim() } : t));
    setEditId(null);
  }

  const done = todos.filter(t => t.done).length;

  return (
    <PageWrapper>
      <div style={styles.pageTitle}>My Tasks</div>
      <div style={styles.pageSubtitle}>Stay organised. Knock them out one by one.</div>

      {/* Stats */}
      <div style={styles.statsRow}>
        <div style={styles.statPill}>📋 Total: {todos.length}</div>
        <div style={styles.statPill}>✅ Done: {done}</div>
        <div style={styles.statPill}>⏳ Remaining: {todos.length - done}</div>
      </div>

      {/* Add todo */}
      <div style={styles.topBar}>
        <input
          style={styles.input}
          placeholder="Add a new task..."
          value={newText}
          onChange={e => setNewText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTodo()}
        />
        <select style={styles.select} value={newPriority} onChange={e => setNewPriority(e.target.value)}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <motion.button style={styles.addBtn} onClick={addTodo}
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
          <Plus size={17} /> Add Task
        </motion.button>
      </div>

      {/* Filters */}
      <div style={styles.filters}>
        {FILTER_OPTIONS.map(f => (
          <button
            key={f}
            style={{ ...styles.filterBtn, ...(filter === f ? styles.filterActive : {}) }}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Todo list */}
      <AnimatePresence>
        {filtered.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ textAlign: 'center', color: '#94a3b8', padding: '40px', fontSize: '0.95rem' }}>
            <CheckSquare size={40} color="#cbd5e0" style={{ marginBottom: '12px' }} />
            <div>No tasks here. {filter === 'All' ? 'Add one above!' : `No ${filter.toLowerCase()} tasks.`}</div>
          </motion.div>
        )}

        {filtered.map((todo, i) => {
          const pc = PRIORITY_COLORS[todo.priority];
          return (
            <motion.div
              key={todo.id}
              style={styles.todoCard}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0, padding: 0 }}
              transition={{ delay: i * 0.05, duration: 0.25 }}
              layout
            >
              {/* Check button */}
              <button
                style={{ ...styles.checkBtn, background: todo.done ? '#4f6ef7' : 'none', borderColor: todo.done ? '#4f6ef7' : '#cbd5e0' }}
                onClick={() => toggleTodo(todo.id)}
              >
                {todo.done && <Check size={13} color="white" />}
              </button>

              {/* Text / edit */}
              {editId === todo.id ? (
                <input
                  style={styles.editInput}
                  value={editText}
                  autoFocus
                  onChange={e => setEditText(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') saveEdit(todo.id); if (e.key === 'Escape') setEditId(null); }}
                />
              ) : (
                <span style={todo.done ? styles.doneTodoText : styles.todoText}>{todo.text}</span>
              )}

              {/* Priority badge */}
              <span style={{ ...styles.badge, background: pc.bg, color: pc.text }}>{todo.priority}</span>

              {/* Action buttons */}
              {editId === todo.id ? (
                <>
                  <button style={styles.iconBtn} onClick={() => saveEdit(todo.id)}>
                    <Check size={17} color="#10b981" />
                  </button>
                  <button style={styles.iconBtn} onClick={() => setEditId(null)}>
                    <X size={17} color="#ef4444" />
                  </button>
                </>
              ) : (
                <>
                  <button style={styles.iconBtn} onClick={() => startEdit(todo)}>
                    <Pencil size={16} />
                  </button>
                  <button style={styles.iconBtn} onClick={() => deleteTodo(todo.id)}>
                    <Trash2 size={16} color="#f87171" />
                  </button>
                </>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </PageWrapper>
  );
}
