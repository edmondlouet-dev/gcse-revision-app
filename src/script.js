'use strict';

// ─── Storage Keys ────────────────────────────────────────────────────────────
const STORAGE_LAYOUT = 'rsched_layout_v3';
const STORAGE_LOGS   = 'rsched_logs_v3';

// ─── Season Bounds ───────────────────────────────────────────────────────────
const SEASON_START = '2026-03-23'; // Monday of the week containing 26 Mar
const SEASON_END   = '2026-06-15';

// ─── Subjects ────────────────────────────────────────────────────────────────
const SUBJECTS = [
  { id: 'english-lit',  label: 'English Lit',    short: 'Eng Lit',  color: '#818cf8', examDate: '2026-05-19' },
  { id: 'english-lang', label: 'English Language',short: 'Eng Lang', color: '#a78bfa', examDate: '2026-05-21' },
  { id: 'maths',        label: 'Mathematics',     short: 'Maths',    color: '#34d399', examDate: '2026-05-26' },
  { id: 'biology',      label: 'Biology',         short: 'Biology',  color: '#22d3ee', examDate: '2026-06-02' },
  { id: 'chemistry',    label: 'Chemistry',       short: 'Chem',     color: '#fbbf24', examDate: '2026-06-04' },
  { id: 'physics',      label: 'Physics',         short: 'Physics',  color: '#f87171', examDate: '2026-06-09' },
  { id: 'history',      label: 'History',         short: 'History',  color: '#fb923c', examDate: '2026-06-11' },
  { id: 'german',       label: 'German',          short: 'German',   color: '#f472b6', examDate: '2026-06-15' },
];

// ─── Phases ───────────────────────────────────────────────────────────────────
// null subjects = show all
const PHASES = [
  { id: 'all',     label: 'All Subjects', subjects: null },
  { id: 'english', label: 'Phase 1 · English',  subjects: ['english-lit', 'english-lang'] },
  { id: 'stem',    label: 'Phase 2 · STEM',     subjects: ['maths', 'biology', 'chemistry'] },
  { id: 'options', label: 'Phase 3 · Options',  subjects: ['physics', 'history', 'german'] },
];

// ─── Default Sessions ────────────────────────────────────────────────────────
const DEFAULT_SESSIONS = [
  // English Lit (exam 19 May)
  { id: 'el-1', subject: 'english-lit', topic: 'An Inspector Calls — themes',     duration: 45, defaultDate: '2026-05-04' },
  { id: 'el-2', subject: 'english-lit', topic: 'Macbeth — key quotes',            duration: 60, defaultDate: '2026-05-06' },
  { id: 'el-3', subject: 'english-lit', topic: 'Power & Conflict poetry',         duration: 45, defaultDate: '2026-05-08' },
  { id: 'el-4', subject: 'english-lit', topic: 'A Christmas Carol analysis',      duration: 45, defaultDate: '2026-05-11' },
  { id: 'el-5', subject: 'english-lit', topic: 'Macbeth essay practice',          duration: 60, defaultDate: '2026-05-13' },
  { id: 'el-6', subject: 'english-lit', topic: 'An Inspector Calls essay',        duration: 60, defaultDate: '2026-05-15' },
  { id: 'el-7', subject: 'english-lit', topic: 'Poetry comparison technique',     duration: 45, defaultDate: '2026-05-18' },

  // English Lang (exam 21 May)
  { id: 'elg-1', subject: 'english-lang', topic: 'Reading skills — inference',    duration: 45, defaultDate: '2026-05-05' },
  { id: 'elg-2', subject: 'english-lang', topic: 'Descriptive writing',           duration: 60, defaultDate: '2026-05-07' },
  { id: 'elg-3', subject: 'english-lang', topic: 'Language analysis techniques',  duration: 45, defaultDate: '2026-05-09' },
  { id: 'elg-4', subject: 'english-lang', topic: 'Exam technique — Paper 1',      duration: 60, defaultDate: '2026-05-12' },
  { id: 'elg-5', subject: 'english-lang', topic: 'Exam technique — Paper 2',      duration: 60, defaultDate: '2026-05-14' },
  { id: 'elg-6', subject: 'english-lang', topic: 'Mock paper practice',           duration: 90, defaultDate: '2026-05-18' },

  // Maths (first paper 26 May)
  { id: 'm-1', subject: 'maths', topic: 'Algebra — quadratics',                  duration: 60, defaultDate: '2026-04-27' },
  { id: 'm-2', subject: 'maths', topic: 'Number — fractions & decimals',         duration: 45, defaultDate: '2026-04-29' },
  { id: 'm-3', subject: 'maths', topic: 'Geometry — circle theorems',            duration: 60, defaultDate: '2026-05-04' },
  { id: 'm-4', subject: 'maths', topic: 'Statistics & probability',              duration: 45, defaultDate: '2026-05-07' },
  { id: 'm-5', subject: 'maths', topic: 'Trigonometry',                          duration: 60, defaultDate: '2026-05-11' },
  { id: 'm-6', subject: 'maths', topic: 'Non-calculator practice',               duration: 60, defaultDate: '2026-05-18' },
  { id: 'm-7', subject: 'maths', topic: 'Calculator paper practice',             duration: 60, defaultDate: '2026-05-21' },

  // Biology (exam 2 Jun)
  { id: 'bio-1', subject: 'biology', topic: 'Cell biology',                      duration: 45, defaultDate: '2026-05-07' },
  { id: 'bio-2', subject: 'biology', topic: 'Organisation & enzymes',            duration: 45, defaultDate: '2026-05-11' },
  { id: 'bio-3', subject: 'biology', topic: 'Infection & response',              duration: 45, defaultDate: '2026-05-14' },
  { id: 'bio-4', subject: 'biology', topic: 'Bioenergetics',                     duration: 45, defaultDate: '2026-05-18' },
  { id: 'bio-5', subject: 'biology', topic: 'Homeostasis & response',            duration: 60, defaultDate: '2026-05-22' },
  { id: 'bio-6', subject: 'biology', topic: 'Inheritance & evolution',           duration: 60, defaultDate: '2026-05-26' },
  { id: 'bio-7', subject: 'biology', topic: 'Mock paper',                        duration: 60, defaultDate: '2026-05-29' },

  // Chemistry (exam 4 Jun)
  { id: 'ch-1', subject: 'chemistry', topic: 'Atomic structure',                 duration: 45, defaultDate: '2026-05-08' },
  { id: 'ch-2', subject: 'chemistry', topic: 'Bonding & structure',              duration: 45, defaultDate: '2026-05-12' },
  { id: 'ch-3', subject: 'chemistry', topic: 'Quantitative chemistry',           duration: 60, defaultDate: '2026-05-15' },
  { id: 'ch-4', subject: 'chemistry', topic: 'Chemical changes',                 duration: 45, defaultDate: '2026-05-19' },
  { id: 'ch-5', subject: 'chemistry', topic: 'Energy changes',                   duration: 45, defaultDate: '2026-05-22' },
  { id: 'ch-6', subject: 'chemistry', topic: 'Rates & equilibrium',              duration: 60, defaultDate: '2026-05-27' },
  { id: 'ch-7', subject: 'chemistry', topic: 'Mock paper',                       duration: 60, defaultDate: '2026-06-01' },

  // Physics (exam 9 Jun)
  { id: 'ph-1', subject: 'physics', topic: 'Forces',                             duration: 45, defaultDate: '2026-05-11' },
  { id: 'ph-2', subject: 'physics', topic: 'Energy',                             duration: 45, defaultDate: '2026-05-14' },
  { id: 'ph-3', subject: 'physics', topic: 'Waves & optics',                     duration: 60, defaultDate: '2026-05-18' },
  { id: 'ph-4', subject: 'physics', topic: 'Electricity',                        duration: 60, defaultDate: '2026-05-21' },
  { id: 'ph-5', subject: 'physics', topic: 'Magnetism',                          duration: 45, defaultDate: '2026-05-27' },
  { id: 'ph-6', subject: 'physics', topic: 'Particle model & nuclear',           duration: 45, defaultDate: '2026-06-01' },
  { id: 'ph-7', subject: 'physics', topic: 'Mock paper',                         duration: 60, defaultDate: '2026-06-05' },

  // History (exam 11 Jun)
  { id: 'hi-1', subject: 'history', topic: 'Medicine through time',              duration: 45, defaultDate: '2026-05-12' },
  { id: 'hi-2', subject: 'history', topic: 'Weimar Republic & Nazi Germany',     duration: 60, defaultDate: '2026-05-19' },
  { id: 'hi-3', subject: 'history', topic: 'Elizabethan England',                duration: 45, defaultDate: '2026-05-26' },
  { id: 'hi-4', subject: 'history', topic: 'Cold War',                           duration: 45, defaultDate: '2026-06-01' },
  { id: 'hi-5', subject: 'history', topic: 'Source analysis practice',           duration: 60, defaultDate: '2026-06-04' },
  { id: 'hi-6', subject: 'history', topic: 'Essay practice',                     duration: 60, defaultDate: '2026-06-08' },

  // German (exam 15 Jun)
  { id: 'de-1', subject: 'german', topic: 'Vocabulary — family & relationships', duration: 30, defaultDate: '2026-05-13' },
  { id: 'de-2', subject: 'german', topic: 'Vocabulary — school & work',          duration: 30, defaultDate: '2026-05-18' },
  { id: 'de-3', subject: 'german', topic: 'Grammar — tenses',                    duration: 45, defaultDate: '2026-05-21' },
  { id: 'de-4', subject: 'german', topic: 'Reading comprehension',               duration: 45, defaultDate: '2026-05-27' },
  { id: 'de-5', subject: 'german', topic: 'Writing practice',                    duration: 60, defaultDate: '2026-06-03' },
  { id: 'de-6', subject: 'german', topic: 'Speaking preparation',                duration: 45, defaultDate: '2026-06-08' },
  { id: 'de-7', subject: 'german', topic: 'Listening skills',                    duration: 45, defaultDate: '2026-06-11' },
];

// ─── State ────────────────────────────────────────────────────────────────────
const state = {
  activePhase: 0,        // index into PHASES
  weekViewOnly: false,
  searchQuery: '',
  activeSubjectFilter: null, // subject id or null
  layout: {},            // sessionId → dateString
  logs: [],              // [{id,date,subject,topic,duration,notes,ts}]
  undoStack: [],         // max 10 entries [{sessionId,fromDate,toDate}]
  dragSessionId: null,
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function addDays(dateStr, n) {
  const d = new Date(dateStr + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function getMondayOf(dateStr) {
  const d = new Date(dateStr + 'T12:00:00Z');
  const dow = d.getUTCDay(); // 0=Sun
  const diff = dow === 0 ? -6 : 1 - dow;
  d.setUTCDate(d.getUTCDate() + diff);
  return d.toISOString().slice(0, 10);
}

function daysBetween(a, b) {
  const da = new Date(a + 'T12:00:00Z');
  const db = new Date(b + 'T12:00:00Z');
  return Math.round((db - da) / 86400000);
}

function fmtShort(dateStr) {
  const d = new Date(dateStr + 'T12:00:00Z');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
}

function fmtDay(dateStr) {
  const d = new Date(dateStr + 'T12:00:00Z');
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

function subjectById(id) {
  return SUBJECTS.find(s => s.id === id) || null;
}

function sessionDate(s) {
  return state.layout[s.id] || s.defaultDate;
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// ─── Storage ─────────────────────────────────────────────────────────────────
function loadStorage() {
  try { state.layout = JSON.parse(localStorage.getItem(STORAGE_LAYOUT) || '{}'); } catch { state.layout = {}; }
  try { state.logs   = JSON.parse(localStorage.getItem(STORAGE_LOGS)   || '[]'); } catch { state.logs   = []; }
}

function saveLayout() { localStorage.setItem(STORAGE_LAYOUT, JSON.stringify(state.layout)); }
function saveLogs()   { localStorage.setItem(STORAGE_LOGS,   JSON.stringify(state.logs));   }

// ─── Calendar weeks ──────────────────────────────────────────────────────────
function getWeeks() {
  const start = getMondayOf(SEASON_START);
  const weeks = [];
  let cur = start;
  while (cur <= addDays(SEASON_END, 6)) {
    const days = Array.from({ length: 7 }, (_, i) => addDays(cur, i));
    weeks.push({ monday: cur, days });
    cur = addDays(cur, 7);
    if (cur > addDays(SEASON_END, 6)) break;
  }
  return weeks;
}

// ─── Visibility helpers ───────────────────────────────────────────────────────
function isSessionVisible(session) {
  const phase = PHASES[state.activePhase];
  const sub = subjectById(session.subject);

  // Subject filter
  if (state.activeSubjectFilter && session.subject !== state.activeSubjectFilter) return false;

  // Phase filter (dim, not hide — handled separately via dimmed class)
  // Search
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    const label = sub ? sub.label.toLowerCase() : '';
    const short = sub ? sub.short.toLowerCase() : '';
    if (!label.includes(q) && !short.includes(q) && !session.topic.toLowerCase().includes(q)) return false;
  }

  return true;
}

function isSessionDimmed(session) {
  const phase = PHASES[state.activePhase];
  if (!phase.subjects) return false;
  return !phase.subjects.includes(session.subject);
}

// ─── Render: Calendar ────────────────────────────────────────────────────────
function renderCalendar() {
  const body = document.getElementById('calendar-body');
  const today = todayStr();
  const currentMonday = getMondayOf(today);
  const weeks = getWeeks();

  // Build a map: date → [sessions]
  const dateMap = {};
  for (const s of DEFAULT_SESSIONS) {
    const d = sessionDate(s);
    if (!dateMap[d]) dateMap[d] = [];
    dateMap[d].push(s);
  }

  // Exam dates set for quick lookup
  const examDates = {};
  for (const sub of SUBJECTS) {
    if (!examDates[sub.examDate]) examDates[sub.examDate] = [];
    examDates[sub.examDate].push(sub);
  }

  body.innerHTML = '';

  weeks.forEach((week, wi) => {
    const row = document.createElement('div');
    row.className = 'week-row';
    row.dataset.monday = week.monday;

    // Current week highlight
    if (week.monday === currentMonday) row.classList.add('current-week');

    // Week view collapse
    if (state.weekViewOnly && week.monday !== currentMonday) row.classList.add('collapsed');

    // Week label
    const lbl = document.createElement('div');
    lbl.className = 'week-label';
    const startD = new Date(week.monday + 'T12:00:00Z');
    lbl.innerHTML = `
      <span class="week-label-mon">${startD.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' })}</span>
      <span class="week-label-day">${startD.getUTCDate()}</span>
    `;
    row.appendChild(lbl);

    // Day cells
    week.days.forEach(date => {
      const cell = document.createElement('div');
      cell.className = 'day-cell';
      cell.dataset.date = date;

      if (date === today) cell.classList.add('today-cell');
      if (examDates[date]) cell.classList.add('exam-cell');

      // Day number
      const dn = document.createElement('div');
      dn.className = 'day-num' + (date === today ? ' is-today' : '');
      dn.textContent = new Date(date + 'T12:00:00Z').getUTCDate();
      cell.appendChild(dn);

      // Exam marker
      if (examDates[date]) {
        examDates[date].forEach(sub => {
          const em = document.createElement('div');
          em.className = 'exam-marker';
          em.textContent = `✦ ${sub.short} exam`;
          cell.appendChild(em);
        });
      }

      // Session blocks
      const sessionsForDay = dateMap[date] || [];
      sessionsForDay.forEach((s, si) => {
        const sub = subjectById(s.subject);
        if (!sub) return;

        const block = document.createElement('div');
        block.className = 'session-block';
        block.dataset.sessionId = s.id;
        block.dataset.subject = s.subject;
        block.draggable = true;

        // Colour
        const rgb = hexToRgb(sub.color);
        block.style.backgroundColor = `rgba(${rgb},0.14)`;
        block.style.color = sub.color;
        block.style.borderLeftColor = sub.color;

        // Visibility
        if (!isSessionVisible(s)) block.classList.add('hidden-block');
        else if (isSessionDimmed(s)) block.classList.add('dimmed');

        // Staggered entrance animation (delay based on column+row)
        block.style.animationDelay = `${(wi * 7 + week.days.indexOf(date)) * 18 + si * 30}ms`;
        block.classList.add('entering');

        block.innerHTML = `
          <div class="block-label">${sub.short}</div>
          <div class="block-topic">${s.topic}</div>
          <div class="block-dur">${s.duration}m</div>
        `;

        // Drag events
        block.addEventListener('dragstart', onDragStart);
        block.addEventListener('dragend', onDragEnd);

        cell.appendChild(block);
      });

      // Drop events
      cell.addEventListener('dragover', onDragOver);
      cell.addEventListener('dragleave', onDragLeave);
      cell.addEventListener('drop', onDrop);

      row.appendChild(cell);
    });

    body.appendChild(row);
  });
}

// ─── Drag & Drop ─────────────────────────────────────────────────────────────
function onDragStart(e) {
  const block = e.currentTarget;
  state.dragSessionId = block.dataset.sessionId;
  block.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', state.dragSessionId);
}

function onDragEnd(e) {
  e.currentTarget.classList.remove('dragging');
  state.dragSessionId = null;
  document.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
}

function onDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  e.currentTarget.classList.add('drag-over');
}

function onDragLeave(e) {
  e.currentTarget.classList.remove('drag-over');
}

function onDrop(e) {
  e.preventDefault();
  const cell = e.currentTarget;
  cell.classList.remove('drag-over');

  const sessionId = e.dataTransfer.getData('text/plain') || state.dragSessionId;
  if (!sessionId) return;

  const session = DEFAULT_SESSIONS.find(s => s.id === sessionId);
  if (!session) return;

  const newDate = cell.dataset.date;
  const oldDate = sessionDate(session);

  if (newDate === oldDate) return;

  // Push undo
  state.undoStack.push({ sessionId, fromDate: oldDate, toDate: newDate });
  if (state.undoStack.length > 10) state.undoStack.shift();

  // Update layout
  state.layout[sessionId] = newDate;
  saveLayout();

  renderCalendar();
  applyFilters();
}

// ─── Undo ────────────────────────────────────────────────────────────────────
function undoLastDrag() {
  if (state.undoStack.length === 0) return;
  const { sessionId, fromDate } = state.undoStack.pop();
  state.layout[sessionId] = fromDate;
  saveLayout();
  renderCalendar();
  applyFilters();
}

// ─── Search & Filter ─────────────────────────────────────────────────────────
function applyFilters() {
  document.querySelectorAll('.session-block').forEach(block => {
    const session = DEFAULT_SESSIONS.find(s => s.id === block.dataset.sessionId);
    if (!session) return;

    block.classList.remove('hidden-block', 'dimmed', 'entering');

    if (!isSessionVisible(session)) {
      block.classList.add('hidden-block');
    } else if (isSessionDimmed(session)) {
      block.classList.add('dimmed');
    }
  });

  renderSubjectLegend();
}

// ─── Phase Tabs ───────────────────────────────────────────────────────────────
function renderPhaseTabs() {
  const nav = document.getElementById('phase-tabs');
  nav.innerHTML = '';
  PHASES.forEach((phase, i) => {
    const btn = document.createElement('button');
    btn.className = 'phase-tab' + (i === state.activePhase ? ' active' : '');
    btn.textContent = phase.label;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', i === state.activePhase);
    btn.addEventListener('click', () => {
      state.activePhase = i;
      renderPhaseTabs();
      triggerEntranceAnimation();
      applyFilters();
    });
    nav.appendChild(btn);
  });
}

function triggerEntranceAnimation() {
  document.querySelectorAll('.session-block').forEach(block => {
    block.classList.remove('entering');
    // Force reflow
    void block.offsetWidth;
    block.classList.add('entering');
  });
}

// ─── Subject Legend ───────────────────────────────────────────────────────────
function renderSubjectLegend() {
  const ul = document.getElementById('subject-legend');
  ul.innerHTML = '';
  SUBJECTS.forEach(sub => {
    const li = document.createElement('li');
    li.className = 'subject-legend-item';
    if (state.activeSubjectFilter === sub.id) li.classList.add('active');
    else if (state.activeSubjectFilter && state.activeSubjectFilter !== sub.id) li.classList.add('dimmed');

    const dot = document.createElement('span');
    dot.className = 'subject-dot';
    dot.style.background = sub.color;

    const name = document.createElement('span');
    name.className = 'subject-legend-name';
    name.textContent = sub.label;

    const exam = document.createElement('span');
    exam.className = 'subject-legend-exam';
    exam.textContent = fmtShort(sub.examDate);

    li.appendChild(dot);
    li.appendChild(name);
    li.appendChild(exam);

    li.addEventListener('click', () => {
      state.activeSubjectFilter = (state.activeSubjectFilter === sub.id) ? null : sub.id;
      applyFilters();
    });

    ul.appendChild(li);
  });
}

// ─── Subject Select in log form ───────────────────────────────────────────────
function populateSubjectSelect() {
  const sel = document.getElementById('log-subject');
  SUBJECTS.forEach(sub => {
    const opt = document.createElement('option');
    opt.value = sub.id;
    opt.textContent = sub.label;
    sel.appendChild(opt);
  });
}

// ─── Session Logging ──────────────────────────────────────────────────────────
function renderLogs() {
  const ul = document.getElementById('log-list');
  ul.innerHTML = '';

  if (state.logs.length === 0) {
    ul.innerHTML = '<li class="log-empty">No sessions logged yet.</li>';
    return;
  }

  // Show newest first
  const sorted = [...state.logs].reverse();
  sorted.forEach(entry => {
    const sub = subjectById(entry.subject);
    const li = document.createElement('li');
    li.className = 'log-entry';
    li.dataset.id = entry.id;

    li.innerHTML = `
      <div class="log-entry-row">
        <span class="log-entry-dot" style="background:${sub ? sub.color : '#888'}"></span>
        <div class="log-entry-body">
          <div class="log-entry-topic">${entry.topic}</div>
          <div class="log-entry-meta">
            <span>${sub ? sub.short : entry.subject}</span>
            <span>·</span>
            <span>${entry.duration}m</span>
            <span>·</span>
            <span>${fmtShort(entry.date)}</span>
          </div>
        </div>
      </div>
      ${entry.notes ? `<div class="log-entry-notes">${entry.notes}</div>` : ''}
    `;

    if (entry.notes) {
      li.addEventListener('click', () => li.classList.toggle('expanded'));
    }

    ul.appendChild(li);
  });
}

document.getElementById('log-form').addEventListener('submit', e => {
  e.preventDefault();
  const subject  = document.getElementById('log-subject').value;
  const topic    = document.getElementById('log-topic').value.trim();
  const duration = parseInt(document.getElementById('log-duration').value, 10);
  const notes    = document.getElementById('log-notes').value.trim();

  if (!subject || !topic || !duration) return;

  const entry = { id: uid(), date: todayStr(), subject, topic, duration, notes, ts: Date.now() };
  state.logs.push(entry);
  saveLogs();
  renderLogs();

  e.target.reset();
  document.getElementById('log-subject').value = '';
});

// ─── Exam Countdown ────────────────────────────────────────────────────────────
function renderExamList() {
  const ul = document.getElementById('exam-list');
  ul.innerHTML = '';
  const today = todayStr();

  SUBJECTS.forEach(sub => {
    const days = daysBetween(today, sub.examDate);
    const li = document.createElement('li');
    li.className = 'exam-item';

    let badgeClass = '';
    let badgeText = '';
    if (days < 0) {
      badgeText = 'done';
      badgeClass = 'done';
    } else if (days === 0) {
      badgeText = 'today!';
      badgeClass = 'today';
    } else if (days <= 3) {
      badgeText = `${days}d`;
      badgeClass = 'very-soon';
    } else if (days <= 14) {
      badgeText = `${days}d`;
      badgeClass = 'soon';
    } else {
      badgeText = `${days}d`;
    }

    li.innerHTML = `
      <span class="exam-item-dot" style="background:${sub.color}"></span>
      <span class="exam-item-name">${sub.label}</span>
      <span class="exam-item-date">${fmtShort(sub.examDate)}</span>
      <span class="exam-item-badge ${badgeClass}">${badgeText}</span>
    `;
    ul.appendChild(li);
  });
}

// ─── Countdown Banner ─────────────────────────────────────────────────────────
function checkCountdownBanner() {
  const banner = document.getElementById('countdown-banner');
  const tomorrow = addDays(todayStr(), 1);
  const matches = SUBJECTS.filter(s => s.examDate === tomorrow);

  if (matches.length === 0) {
    banner.classList.add('hidden');
    return;
  }

  const names = matches.map(s => s.label).join(' & ');
  banner.textContent = `${names} exam${matches.length > 1 ? 's' : ''} tomorrow — final prep only`;
  banner.classList.remove('hidden');
}

// ─── Progress Ring ────────────────────────────────────────────────────────────
function updateProgressRing() {
  const today = todayStr();
  const total = daysBetween(SEASON_START, SEASON_END);
  const elapsed = Math.max(0, Math.min(total, daysBetween(SEASON_START, today)));
  const pct = Math.round((elapsed / total) * 100);

  const circ = 113.097; // 2π × 18
  const offset = circ * (1 - elapsed / total);

  document.getElementById('ring-fill').style.strokeDashoffset = offset;
  document.getElementById('ring-label').textContent = `${pct}%`;

  // Days to first upcoming exam
  const upcoming = SUBJECTS.filter(s => s.examDate >= today).sort((a, b) => a.examDate.localeCompare(b.examDate));
  const stat = document.getElementById('days-to-first-exam');
  if (upcoming.length > 0) {
    const d = daysBetween(today, upcoming[0].examDate);
    stat.textContent = d === 0 ? `${upcoming[0].short} today` : `${upcoming[0].short} in ${d}d`;
  } else {
    stat.textContent = 'Season complete';
  }
}

// ─── Week View Toggle ─────────────────────────────────────────────────────────
document.getElementById('week-view-toggle').addEventListener('change', e => {
  state.weekViewOnly = e.target.checked;
  document.querySelectorAll('.week-row').forEach(row => {
    const isCurrentWeek = row.classList.contains('current-week');
    if (state.weekViewOnly && !isCurrentWeek) row.classList.add('collapsed');
    else row.classList.remove('collapsed');
  });
});

// ─── Search ───────────────────────────────────────────────────────────────────
document.getElementById('search-input').addEventListener('input', e => {
  state.searchQuery = e.target.value.trim();
  applyFilters();
});

// ─── Export CSV ───────────────────────────────────────────────────────────────
document.getElementById('export-csv-btn').addEventListener('click', () => {
  if (state.logs.length === 0) { alert('No sessions logged yet.'); return; }

  const header = 'date,subject,topic,duration_minutes,notes';
  const rows = state.logs.map(e => {
    const sub = subjectById(e.subject);
    const label = sub ? sub.label : e.subject;
    const notes = (e.notes || '').replace(/"/g, '""');
    const topic = e.topic.replace(/"/g, '""');
    return `${e.date},"${label}","${topic}",${e.duration},"${notes}"`;
  });

  const csv = [header, ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `revision-logs-${todayStr()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
});

// ─── Keyboard Shortcuts ───────────────────────────────────────────────────────
function openShortcuts()  {
  document.getElementById('shortcuts-overlay').classList.remove('hidden');
}
function closeShortcuts() {
  document.getElementById('shortcuts-overlay').classList.add('hidden');
}

document.getElementById('shortcuts-btn').addEventListener('click', openShortcuts);
document.getElementById('shortcuts-close').addEventListener('click', closeShortcuts);
document.getElementById('shortcuts-overlay').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeShortcuts();
});

document.addEventListener('keydown', e => {
  const tag = document.activeElement.tagName.toLowerCase();
  const inInput = ['input', 'textarea', 'select'].includes(tag);

  // Ctrl/Cmd+Z — always active
  if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
    e.preventDefault();
    undoLastDrag();
    return;
  }

  if (inInput) return; // don't fire shortcuts while typing

  switch (e.key) {
    case '?':
      document.getElementById('shortcuts-overlay').classList.contains('hidden')
        ? openShortcuts() : closeShortcuts();
      break;
    case 'Escape':
      closeShortcuts();
      if (state.activeSubjectFilter) {
        state.activeSubjectFilter = null;
        applyFilters();
      }
      break;
    case 'p': case 'P':
      state.activePhase = Math.max(0, state.activePhase - 1);
      renderPhaseTabs();
      triggerEntranceAnimation();
      applyFilters();
      break;
    case 'n': case 'N':
      state.activePhase = Math.min(PHASES.length - 1, state.activePhase + 1);
      renderPhaseTabs();
      triggerEntranceAnimation();
      applyFilters();
      break;
    case 'l': case 'L':
      document.getElementById('log-topic').focus();
      closeMobileSidebar(); // open sidebar on mobile
      openMobileSidebar();
      break;
    case 'w': case 'W': {
      const tog = document.getElementById('week-view-toggle');
      tog.checked = !tog.checked;
      tog.dispatchEvent(new Event('change'));
      break;
    }
  }
});

// ─── Mobile Bottom Sheet ──────────────────────────────────────────────────────
function openMobileSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebar-backdrop').classList.remove('hidden');
  document.getElementById('mobile-fab').setAttribute('aria-expanded', 'true');
}
function closeMobileSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-backdrop').classList.add('hidden');
  document.getElementById('mobile-fab').setAttribute('aria-expanded', 'false');
}

document.getElementById('mobile-fab').addEventListener('click', () => {
  const isOpen = document.getElementById('sidebar').classList.contains('open');
  isOpen ? closeMobileSidebar() : openMobileSidebar();
});

document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);

// Handle: tap handle to close
document.getElementById('sidebar-handle').addEventListener('click', closeMobileSidebar);
document.getElementById('sidebar-handle').addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') closeMobileSidebar();
});

// Touch swipe-down to close
(function initSwipeClose() {
  const sidebar = document.getElementById('sidebar');
  let startY = 0;
  sidebar.addEventListener('touchstart', e => { startY = e.touches[0].clientY; }, { passive: true });
  sidebar.addEventListener('touchend', e => {
    const dy = e.changedTouches[0].clientY - startY;
    if (dy > 60) closeMobileSidebar();
  }, { passive: true });
})();

// ─── Init ────────────────────────────────────────────────────────────────────
function init() {
  loadStorage();
  populateSubjectSelect();
  renderPhaseTabs();
  renderCalendar();
  renderSubjectLegend();
  renderLogs();
  renderExamList();
  updateProgressRing();
  checkCountdownBanner();
}

init();
