// ============================================================
//  StudyNavigator AI — script.js (Complete Clean Version)
// ============================================================

const API = 'https://studynavigator-backend.onrender.com/api';
let selectedStyles = new Set();
let selectedLevel  = '';
let examMode       = false;

// ── THEME ─────────────────────────────────────────────────
function toggleTheme() {
  const html   = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('themeIcon').textContent  = isDark ? '🌙' : '☀️';
  document.getElementById('themeLabel').textContent = isDark ? 'Dark Mode' : 'Light Mode';
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
}
(function () {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  const icon  = document.getElementById('themeIcon');
  const label = document.getElementById('themeLabel');
  if (icon  && saved === 'light') icon.textContent  = '🌙';
  if (label && saved === 'light') label.textContent = 'Dark Mode';
})();

// ── AUTH NAVBAR ───────────────────────────────────────────
(function checkAuth() {
  const user   = JSON.parse(localStorage.getItem('user') || 'null');
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  if (user) {
    navbar.innerHTML = `
      <div class="nav-user">
        <div class="nav-avatar">${user.name.charAt(0).toUpperCase()}</div>
        <span class="nav-name">${user.name.split(' ')[0]}</span>
        <button class="nav-btn" onclick="viewMyPlans()">📚 My Plans</button>
        <button class="nav-btn logout" onclick="logout()">Logout</button>
      </div>`;
  } else {
    navbar.innerHTML = `
      <div class="nav-user">
        <button class="nav-btn login-btn" onclick="window.location.href='login.html'">🔑 Login / Sign Up</button>
      </div>`;
  }
})();

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

// ── CUSTOM TIME ───────────────────────────────────────────
function handleTimeChange(sel) {
  const wrap = document.getElementById('customTimeWrap');
  if (sel.value === 'custom') {
    wrap.classList.add('show');
    document.getElementById('customTime').focus();
  } else {
    wrap.classList.remove('show');
  }
}

function getTime() {
  const sel = document.getElementById('time');
  if (sel.value === 'custom') {
    return document.getElementById('customTime').value.trim() || '2 hours';
  }
  return sel.value;
}

// ── LEARNING STYLE MULTI-SELECT ───────────────────────────
function toggleStyle(val) {
  const btn = document.getElementById('style-' + val);
  if (selectedStyles.has(val)) {
    selectedStyles.delete(val);
    btn.classList.remove('active');
  } else {
    selectedStyles.add(val);
    btn.classList.add('active');
  }
  const hint = document.getElementById('styleHint');
  if (selectedStyles.size === 0) {
    hint.textContent = 'Select your preferred style — resources will match your choice!';
    hint.style.color = '';
  } else {
    hint.textContent = '✓ Showing: ' + [...selectedStyles].join(' + ') + ' resources';
    hint.style.color = 'var(--accent)';
  }
}

// ── LEVEL ─────────────────────────────────────────────────
function selectLevel(el, val) {
  document.querySelectorAll('.level-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  selectedLevel = val;
}

// ── EXAM MODE ─────────────────────────────────────────────
function toggleExam() {
  examMode = !examMode;
  document.getElementById('examToggle').classList.toggle('on', examMode);
  document.getElementById('examText').textContent = examMode ? 'Exam Mode — ON! 🚨' : 'Exam Mode';
}

// ── GROQ API ──────────────────────────────────────────────
async function callGroq(prompt) {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${CONFIG.GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: 'You are a friendly senior CS student helping a junior. Always respond with valid JSON only. No markdown, no backticks, no extra text.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.75,
      max_tokens: 2500,
    })
  });
  const data = await response.json();
  if (!data.choices?.[0]) throw new Error('Bad API response');
  return data.choices[0].message.content;
}

// ── BUILD PROMPT ──────────────────────────────────────────
function buildPrompt(subject, topic, time, styles, level, isExamMode) {
  const wantsVideo    = styles.size === 0 || styles.has('Videos');
  const wantsReading  = styles.size === 0 || styles.has('Reading');
  const wantsPractice = styles.size === 0 || styles.has('Practice');

  const resFields = [];
  if (wantsVideo)    resFields.push('"youtube": "specific YouTube search query with channel name if known"');
  if (wantsReading)  resFields.push('"read": "specific article with source (GFG/LeetCode/Official Docs/GeeksforGeeks)"');
  if (wantsPractice) resFields.push('"practices": [{"question":"specific practice question","answer":"clear 2-3 line answer"},{"question":"second practice question","answer":"answer"}]');
  resFields.push('"concepts": ["key concept 1","key concept 2","key concept 3"]');
  resFields.push('"diagram": "Valid Mermaid syntax starting with flowchart TD, flowchart LR, or sequenceDiagram. Example: flowchart TD\\n  A[Start] --> B[Process]\\n  B --> C[End]\\n  style A fill:#ff6b6b\\n  style B fill:#4ecdc4\\n  style C fill:#95e1d3. Use proper node syntax: A[Text] for boxes, A((Text)) for circles. If no diagram needed, use null"');
  resFields.push('"code": "relevant code snippet (if programming topic) or null"');

  const resBlock = resFields.join(',\n    ');

  if (isExamMode) {
    return `You are a friendly senior CS student helping a junior cram for an exam.
Write in warm encouraging tone like texting a friend.
Subject: ${subject || 'CS'}, Topic: ${topic}, Time: ${time}
Return ONLY valid JSON:
{"intro":"short warm motivational message","steps":[{"step":1,"text":"friendly step text","why":"why this matters","time":"15 min","tag":"High Priority",${resBlock}}]}
Rules: max 5 steps, high-yield only, last step = exam questions, practices must have 2 questions. For diagrams: use valid Mermaid syntax starting with "flowchart TD", "flowchart LR", or "sequenceDiagram". Use proper node syntax: A[Text] for boxes, A((Text)) for circles. Use --> for arrows, not :. Example: flowchart TD\\n  A[Start] --> B[Process]\\n  B --> C[End]. Return ONLY JSON.`;
  }

  return `You are a friendly senior CS student helping a junior study.
Write in warm encouraging tone like giving advice to a friend.
Subject: ${subject || 'CS'}, Topic: ${topic}, Time: ${time}, Style: ${[...styles].join('+') || 'mixed'}, Level: ${level || 'beginner'}
Return ONLY valid JSON:
{"intro":"short warm motivational message","steps":[{"step":1,"text":"friendly step text","why":"why this matters","time":"30 min","tag":"Foundation",${resBlock}}]}
Rules: 5-7 steps, step 1=prerequisites, last=revision, tags: Foundation/Core Concept/Algorithm/Practice/Revision/Exam Prep, practices must have 2-3 questions. For diagrams: use valid Mermaid syntax starting with "flowchart TD", "flowchart LR", or "sequenceDiagram". Use proper node syntax: A[Text] for boxes, A((Text)) for circles. Use --> for arrows, not :. Example: flowchart TD\\n  A[Start] --> B[Process]\\n  B --> C[End]. All specific to topic: ${topic}. Return ONLY JSON.`;
}

// ── PARSE RESPONSE ────────────────────────────────────────
function parseResponse(rawText) {
  let clean = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
  const start = clean.indexOf('{');
  const end   = clean.lastIndexOf('}');
  if (start === -1 || end === -1) throw new Error('No valid JSON found');
  return JSON.parse(clean.substring(start, end + 1));
}

// ── LOADING MESSAGES ──────────────────────────────────────
const loadingMessages = [
  'Analyzing your inputs...',
  'Building your personalized roadmap...',
  'Finding the best resources...',
  'Writing practice questions...',
  'Almost ready!',
];

// ── MAIN GENERATE FUNCTION ────────────────────────────────
async function generatePlan() {
  const subject = document.getElementById('subject').value;
  const topic   = document.getElementById('topic').value.trim();
  const time    = getTime();

  if (!topic) {
    document.getElementById('topic').style.borderColor = 'rgba(255,107,107,0.6)';
    document.getElementById('topic').focus();
    setTimeout(() => document.getElementById('topic').style.borderColor = '', 2000);
    return;
  }

  // Show loading
  document.getElementById('errorBox').style.display = 'none';
  document.getElementById('generateBtn').disabled = true;
  showLoading(true);

  let msgIdx = 0;
  const msgInterval = setInterval(() => {
    document.getElementById('loadingText').textContent = loadingMessages[msgIdx++ % loadingMessages.length];
  }, 800);

  try {
    const prompt   = buildPrompt(subject, topic, time, selectedStyles, selectedLevel, examMode);
    const raw      = await callGroq(prompt);
    const result   = parseResponse(raw);

    // Save to sessionStorage and redirect to plan page
    sessionStorage.setItem('currentPlan', JSON.stringify(result));
    sessionStorage.setItem('planMeta', JSON.stringify({
      subject,
      topic,
      time,
      level:    selectedLevel,
      styles:   [...selectedStyles],
      examMode,
    }));

    window.location.href = 'plan.html';

  } catch (err) {
    console.error(err);
    showError('Something went wrong: ' + err.message);
    clearInterval(msgInterval);
    showLoading(false);
    document.getElementById('generateBtn').disabled = false;
  }
}

function showLoading(v) {
  document.getElementById('loadingSection').classList.toggle('visible', v);
}

function showError(msg) {
  const box = document.getElementById('errorBox');
  box.innerHTML = `<p>❌ ${msg}</p>
    <button onclick="generatePlan()" style="margin-top:10px;padding:8px 16px;cursor:pointer;border-radius:8px;border:none;background:var(--accent);color:white;font-size:13px;font-family:inherit;">↺ Try Again</button>`;
  box.style.display = 'block';
}

// ── MY PLANS ──────────────────────────────────────────────
async function viewMyPlans() {
  const token = localStorage.getItem('token');
  if (!token) { window.location.href = 'login.html'; return; }
  try {
    const res  = await fetch(`${API}/plans`, { headers: { 'Authorization': `Bearer ${token}` } });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    showMyPlansModal(data.plans);
  } catch (err) {
    alert('Error: ' + err.message);
  }
}

function showMyPlansModal(plans) {
  const existing = document.getElementById('plansModal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'plansModal';
  modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.7);z-index:1000;display:flex;align-items:center;justify-content:center;padding:1rem;';

  const box = document.createElement('div');
  box.style.cssText = 'background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:1.5rem;width:100%;max-width:560px;max-height:80vh;overflow-y:auto;';

  const closeBtn = `<button onclick="document.getElementById('plansModal').remove()" style="background:none;border:none;color:var(--muted);font-size:20px;cursor:pointer;">✕</button>`;

  if (plans.length === 0) {
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;"><h2 style="font-family:'Syne',sans-serif;font-size:18px;">📚 My Saved Plans</h2>${closeBtn}</div><p style="color:var(--muted);text-align:center;padding:2rem;">No saved plans yet! Generate one 🚀</p>`;
  } else {
    const cards = plans.map(p => `
      <div style="background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:1rem;margin-bottom:10px;cursor:pointer;" onclick="loadSavedPlan('${p._id}')">
        <div style="display:flex;justify-content:space-between;">
          <div>
            <div style="font-weight:600;color:var(--text);margin-bottom:4px;">${p.subject ? p.subject + ' — ' : ''}${p.topic}</div>
            <div style="font-size:12px;color:var(--muted);">${p.level || 'Custom'} · ${p.time} · ${p.steps.length} steps</div>
          </div>
          <div style="font-size:11px;color:var(--muted);">${new Date(p.createdAt).toLocaleDateString('en-IN')}</div>
        </div>
      </div>`).join('');
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;"><h2 style="font-family:'Syne',sans-serif;font-size:18px;">📚 My Saved Plans (${plans.length})</h2>${closeBtn}</div>${cards}`;
  }

  modal.appendChild(box);
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
  document.body.appendChild(modal);
}

async function loadSavedPlan(planId) {
  const token = localStorage.getItem('token');
  try {
    const res  = await fetch(`${API}/plans/${planId}`, { headers: { 'Authorization': `Bearer ${token}` } });
    const plan = await res.json();
    document.getElementById('plansModal').remove();
    sessionStorage.setItem('currentPlan', JSON.stringify({ intro: plan.intro, steps: plan.steps }));
    sessionStorage.setItem('planMeta', JSON.stringify({ subject: plan.subject, topic: plan.topic, time: plan.time, level: plan.level, styles: plan.styles, examMode: plan.examMode }));
    window.location.href = 'plan.html';
  } catch (err) {
    alert('Error: ' + err.message);
  }
}
