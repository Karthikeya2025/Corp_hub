# CorpHub – Corporate Employee Portal

A simple corporate internal web application built with **React.js** and **Framer Motion**

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start
```

The app will open at `http://localhost:3000`.

--- 

## Features

### 1. Landing Page
- Animated hero section with Framer Motion
- Feature cards with hover animations
- "Enter Portal" button with spring animation

### 2. Dashboard
- Live clock using `useEffect` + `setInterval`
- Stats cards (meetings, tasks, hours logged)
- Today's meetings and pending tasks quick view

### 3. Calendar (Meeting Tracker)
- Interactive calendar using `react-calendar`
- Dots on dates that have meetings
- Add / Delete meetings per day
- Color-coded meeting cards with time, attendees, location

### 4. Tasks / To-Do List (Full CRUD)
- **Create** – Add tasks with priority (High / Medium / Low)
- **Read** – View all tasks, filter by status
- **Update** – Inline edit with Enter to save, Escape to cancel
- **Delete** – Remove tasks with animated exit
- Task completion toggle with checkmark animation

### 5. Announcements
- Company-wide announcements with categories
- Pinned announcements section
- Expand / Collapse individual announcements

### 6. 404 Not Found Page
- Animated 404 number (spring bounce)
- Floating emoji loop animation
- Back to Dashboard button

---

## 🛠 Tech Stack

- **React.js** – UI library
- **React Router DOM** – Page navigation
- **Framer Motion** – Animations
- **React Calendar** – Calendar component
- **Lucide React** – Icons

---