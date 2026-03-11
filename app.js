/* =====================================================
   app.js — Yash.OS Portfolio Desktop
   Personalized for: Yash Patel
   ===================================================== */

'use strict';

// ── Window Manager ──────────────────────────────────
const WindowManager = (() => {
  let zCounter = 600;
  const openWindows = new Map();
  const windowStates = new Map();
  function getNextZ() { return ++zCounter; }
  return { getNextZ, openWindows, windowStates };
})();

// ── Time ────────────────────────────────────────────
function updateTime() {
  const el = document.getElementById('menubar-time');
  if (!el) return;
  const now = new Date();
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const h = now.getHours().toString().padStart(2,'0');
  const m = now.getMinutes().toString().padStart(2,'0');
  const s = now.getSeconds().toString().padStart(2,'0');
  el.textContent = `${days[now.getDay()]} ${months[now.getMonth()]} ${now.getDate()}  ${h}:${m}:${s}`;
}
updateTime();
setInterval(updateTime, 1000);

// ── Toast ────────────────────────────────────────────
function showToast(msg, duration = 2400) {
  let toast = document.getElementById('toast');
  if (!toast) { toast = document.createElement('div'); toast.id = 'toast'; document.body.appendChild(toast); }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ══════════════════════════════════════════════════════
// APP CONTENT — Personalized for Yash Patel
// ══════════════════════════════════════════════════════

const AppContent = {

  // ── ABOUT ──────────────────────────────────────────
  about: () => `
    <div class="about-window">
      <div class="about-hero">
        <div class="about-avatar">
          <img src="Profile Pic.jpg" alt="Yash Patel" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />
          <div class="about-avatar-ring"></div>
        </div>
        <div class="about-text">
          <h1>Yash Patel</h1>
          <div class="title">AI / ML Software Engineer Intern @ UserEx Consulting</div>
          <p class="bio">Building intelligent systems at the intersection of AI and product. Currently developing privacy-focused RAG chatbots, AI-powered field force automation tools, and full-stack BI platforms. Based in Ahmedabad, India 🇮🇳</p>
        </div>
      </div>

      <div class="about-section-label">AI / ML</div>
      <div class="skill-tags">
        ${['RAG','LLM Integration (Ollama)','Recommendation Systems','VectorDB','NumPy','Pandas','Scikit-learn','XGBoost','Machine Learning','Digital Image Processing'].map(s=>`<span class="skill-tag">${s}</span>`).join('')}
      </div>

      <div class="about-section-label" style="margin-top:10px">Web & Backend</div>
      <div class="skill-tags">
        ${['React.js','Streamlit','FastAPI','Vercel','Tailwind CSS','Bootstrap','HTML5','CSS3'].map(s=>`<span class="skill-tag">${s}</span>`).join('')}
      </div>

      <div class="about-section-label" style="margin-top:10px">Database & Tools</div>
      <div class="skill-tags">
        ${['PostgreSQL','MongoDB','ChromaDB','Supabase','Git','GitHub','Flutter'].map(s=>`<span class="skill-tag">${s}</span>`).join('')}
      </div>

      <div class="about-stats">
        <div class="stat-card"><div class="number">10+</div><div class="label">Projects</div></div>
        <div class="stat-card"><div class="number">AI/ML</div><div class="label">Specialization</div></div>
        <div class="stat-card"><div class="number">3</div><div class="label">Certifications</div></div>
      </div>

      <div class="about-links">
        <a class="btn-link btn-primary" href="https://github.com/yasshp" target="_blank">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
          GitHub
        </a>
        <a class="btn-link btn-ghost" href="https://www.linkedin.com/in/yash1463" target="_blank">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
          LinkedIn
        </a>
        <a class="btn-link btn-ghost" href="mailto:theyaashp@gmail.com">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          Email
        </a>
      </div>
    </div>
  `,

  // ── PROJECTS ───────────────────────────────────────
  projects: () => {
    const projects = [
      {
        icon: '🏥',
        title: 'MR Scheduling Platform — AI Field Force Automation',
        desc: 'ML-driven daily visit scheduler for Medical Representatives using XGBoost to prioritize 200+ doctors. OSRM route optimization cuts travel time by 20–30%. Streamlit dashboard with Kanban board & real-time tracking.',
        tags: ['Python','XGBoost','Streamlit','Supabase','Folium','OSRM'],
        ca: '#4158D0', cb: '#C850C0',
        contributions: [
          'Built XGBoost model to prioritize 200+ doctors for daily visit schedules',
          'Integrated OSRM route optimization reducing travel time by 20–30%',
          'Developed Streamlit Kanban dashboard with real-time tracking',
          'Automated 30-day scheduling via Supabase + OCR onboarding flow'
        ],
        skills: 'Python, XGBoost, Streamlit, Supabase, Folium, OSRM, Machine Learning',
        github: 'https://github.com/yasshp/Mr-System',
        live: 'https://mr-system-topaz.vercel.app'
      },
      {
        icon: '🤖',
        title: 'Entity — AI Business Intelligence & Operations Platform',
        desc: 'Full-stack AI BI platform integrating SQL analytics, financial scenario simulation, and RAG-based PDF knowledge retrieval. Two-stage SQL Agent (SQLCoder-7B, Qwen) for natural language to secure read-only PostgreSQL queries. <5ms intent routing.',
        tags: ['FastAPI','React.js','Supabase','ChromaDB','Ollama','PostgreSQL'],
        ca: '#11998e', cb: '#38ef7d',
        contributions: [
          'Built two-stage SQL Agent (SQLCoder-7B + Qwen) for natural language to PostgreSQL',
          'Implemented RAG pipeline with ChromaDB for PDF knowledge retrieval',
          'Developed React dashboard with Recharts for KPIs & financial forecasts',
          'Achieved <3s query response and <5ms intent routing'
        ],
        skills: 'FastAPI, React.js, Supabase, ChromaDB, Ollama, PostgreSQL, RAG, LLM',
        github: 'https://github.com/yasshp/Entity'
      },
      {
        icon: '💊',
        title: 'iPharm — AI-Powered Pharmaceutical Platform',
        desc: 'MERN stack platform to simplify medicine discovery, purchase, and delivery. Supports pincode-based medicine search, AI/ML personalized recommendations, seller inventory management, and Razorpay payment gateway.',
        tags: ['React.js','Express.js','MongoDB','Node.js','Python','Tailwind CSS','Razorpay'],
        ca: '#fc466b', cb: '#3f5efb',
        contributions: [
          'Designed responsive frontend with React.js and Tailwind CSS',
          'Built backend APIs with Express.js and Node.js for search, recommendations & payments',
          'Implemented AI/ML recommender systems using Python for personalized suggestions',
          'Integrated MongoDB for data management and Razorpay for secure payments'
        ],
        skills: 'React.js, Express.js, MongoDB, Node.js, Python, Tailwind CSS, Razorpay, Recommender Systems',
        github: 'https://github.com/yasshp/iPharm'
      },
      {
        icon: '⚡',
        title: 'WattsNext — Electricity Price Prediction Platform',
        desc: 'ML solution to analyze factors influencing electricity price fluctuations and support optimized energy planning. Built supervised ML models leveraging demand, weather, and historical datasets for improved forecasting accuracy.',
        tags: ['Python','Pandas','XGBoost','Scikit-learn','Matplotlib','Seaborn'],
        ca: '#f7971e', cb: '#ffd200',
        contributions: [
          'Analyzed key drivers of electricity price fluctuations for actionable insights',
          'Developed XGBoost & regression models for accurate price prediction',
          'Implemented preprocessing pipelines and feature engineering strategies',
          'Applied hyperparameter tuning and visualized outcomes with Matplotlib & Seaborn'
        ],
        skills: 'Python, Pandas, XGBoost, Scikit-learn, Matplotlib, Seaborn, Data Preprocessing, Feature Engineering'
      },
      {
        icon: '👁️',
        title: 'Facial Recognition-Based Attendance System',
        desc: 'Automated attendance management system utilizing OpenCV for facial recognition. Provides secure user authentication, efficient attendance logging, and a user-friendly interface to streamline attendance tracking processes.',
        tags: ['Python','OpenCV','Digital Image Processing'],
        ca: '#f093fb', cb: '#f5576c',
        contributions: [
          'Implemented facial recognition algorithms using OpenCV for accurate user authentication',
          'Developed Python-based system to automate attendance logging with minimal manual intervention',
          'Designed an intuitive interface to enhance user experience and operational efficiency',
          'Applied Digital Image Processing techniques for robust face detection'
        ],
        skills: 'Python, OpenCV, Digital Image Processing'
      },
      {
        icon: '🎉',
        title: 'Planora — Event Planning & Management Platform',
        desc: 'User-friendly web platform to streamline event planning and management for birthdays, corporate gatherings, and weddings. Features a real-time dashboard for venue availability, booking status, and an admin panel for efficient oversight.',
        tags: ['HTML','CSS','JavaScript','PHP','MySQL'],
        ca: '#4facfe', cb: '#00f2fe',
        contributions: [
          'Designed and developed responsive frontend interfaces using HTML, CSS, and JavaScript',
          'Built backend functionality with PHP to manage event creation and user interactions',
          'Integrated MySQL database for efficient storage and retrieval of event and user data',
          'Collaborated with a team to ensure seamless functionality and user experience'
        ],
        skills: 'HTML5, CSS3, JavaScript, PHP, MySQL, Project Management, Teamwork',
        github: 'https://github.com/yasshp/Planora'
      },
      {
        icon: '🏨',
        title: 'StayMate — Hotel Management System',
        desc: 'Hotel Management System in C++ leveraging OOP concepts. Efficiently manages hotel operations including room allocation, customer check-in/out, and real-time room availability checks based on room type and size. Integrated with MySQL.',
        tags: ['C++','MySQL','OOP'],
        ca: '#0F2027', cb: '#2C5364',
        contributions: [
          'Implemented OOP principles for modular and maintainable hotel management code',
          'Developed room allocation and real-time availability check system',
          'Built customer check-in/out management with type and size-based filtering',
          'Integrated MySQL for robust data storage and retrieval'
        ],
        skills: 'C++, MySQL, Object-Oriented Programming',
        github: 'https://github.com/yasshp/StayMate'
      },
      {
        icon: '📚',
        title: 'Tutorial Hub — Free Programming Courses Platform',
        desc: 'Dynamic web application offering free courses in C, C++, Java, and PHP. Designed with a sleek UI using HTML, CSS, and JavaScript, backed by a PHP server integrated with MySQL. Mission: make quality tech education accessible to all.',
        tags: ['HTML5','CSS3','JavaScript','PHP','MySQL'],
        ca: '#43e97b', cb: '#38f9d7',
        contributions: [
          'Built responsive and sleek UI using HTML, CSS, and JavaScript',
          'Developed PHP backend for course content management and user interactions',
          'Integrated MySQL database for storing course content and user progress',
          'Curated free courses in C, C++, Java, and PHP for accessible tech education'
        ],
        skills: 'HTML5, CSS3, JavaScript, PHP, MySQL'
      },
      {
        icon: '🗺️',
        title: 'Medical CRM & Activity Tracker',
        desc: 'Map-based locality management CRM for UserEx Consulting. Manages teams, geographic territories, doctor visits, customer segmentation, and activity analytics for healthcare field operations.',
        tags: ['Python','Maps API','FastAPI','Analytics'],
        ca: '#667eea', cb: '#764ba2',
        contributions: [
          'Built map-based locality management with geographic territory assignments',
          'Implemented doctor visit tracking and customer segmentation modules',
          'Developed activity analytics dashboard for field operations insight',
          'Integrated Maps API for real-time location and route visualization'
        ],
        skills: 'Python, FastAPI, Maps API, Analytics, Data Visualization'
      },
      {
        icon: '🔒',
        title: 'Local RAG Chatbot (Privacy-First)',
        desc: 'Privacy-focused offline RAG chatbot using Python, FastAPI, ChromaDB, and Ollama for secure querying of PDF/TXT documents with offline LLM inference and AI-driven insights — no cloud dependency.',
        tags: ['Python','FastAPI','ChromaDB','Ollama','RAG','LLM'],
        ca: '#7c6dfa', cb: '#a78bfa',
        contributions: [
          'Built fully offline RAG pipeline using ChromaDB as vector store',
          'Integrated Ollama for local LLM inference with no cloud dependency',
          'Developed FastAPI backend for document ingestion and query handling',
          'Implemented PDF/TXT parsing and embedding pipeline'
        ],
        skills: 'Python, FastAPI, ChromaDB, Ollama, RAG, LLM Integration'
      }
    ];

    return `
      <div class="projects-window">
        <div class="projects-header">
          <h2>Featured Projects</h2>
          <p>Click any card to expand details — ${projects.length} projects across AI/ML, full-stack, and systems</p>
        </div>
        <div class="projects-list">
          ${projects.map((p, i) => `
            <div class="project-card-exp" style="--card-color-a:${p.ca};--card-color-b:${p.cb}" onclick="toggleProject(this)">
              <div class="pce-header">
                <div class="pce-icon" style="background:linear-gradient(135deg,${p.ca}33,${p.cb}33)">${p.icon}</div>
                <div class="pce-title-area">
                  <h3>${p.title}</h3>
                  <div class="pce-tags">${p.tags.map(t=>`<span class="project-tag">${t}</span>`).join('')}</div>
                </div>
                <div class="pce-chevron">▾</div>
              </div>
              <div class="pce-body">
                <p class="pce-desc">${p.desc}</p>
                <div class="pce-section-label">Key Contributions</div>
                <ul class="pce-contributions">
                  ${p.contributions.map(c=>`<li>${c}</li>`).join('')}
                </ul>
                <div class="pce-skills-row">
                  <span class="pce-section-label">Skills:</span>
                  <span class="pce-skills-val">${p.skills}</span>
                </div>
                ${(p.github || p.live) ? `
                <div class="pce-links">
                  ${p.github ? `<a class="pce-link pce-github" href="${p.github}" target="_blank" onclick="event.stopPropagation()">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                    GitHub
                  </a>` : ''}
                  ${p.live ? `<a class="pce-link pce-live" href="${p.live}" target="_blank" onclick="event.stopPropagation()">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    Live Demo
                  </a>` : ''}
                </div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  // ── CHATBOT ────────────────────────────────────────
  chatbot: () => `
    <div class="chatbot-window">
      <div class="chat-messages" id="chat-messages">
        <div class="chat-msg bot">
          <div class="chat-avatar bot">🤖</div>
          <div class="chat-bubble">
            Hey! I'm Yash Patel's AI assistant. Ask me about his skills, projects, experience, or how to hire him!
          </div>
        </div>
        <div class="chat-msg bot">
          <div class="chat-avatar bot">🤖</div>
          <div class="chat-bubble">
            Try: <em>"What projects has Yash built?"</em>, <em>"What are his AI/ML skills?"</em>, or <em>"Where does he work?"</em>
          </div>
        </div>
      </div>
      <div class="chat-input-area">
        <input class="chat-input" id="chat-input" type="text" placeholder="Ask me anything about Yash..." autocomplete="off" />
        <button class="chat-send" id="chat-send" aria-label="Send message">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </div>
    </div>
  `,

  // ── TERMINAL ───────────────────────────────────────
  terminal: () => `
    <div class="terminal-window">
      <div class="terminal-output" id="terminal-output"></div>
      <div class="terminal-input-row">
        <span class="terminal-prompt-label">yash@patel:~$ </span>
        <input class="terminal-input" id="terminal-input" type="text" autocomplete="off" spellcheck="false" aria-label="Terminal input" />
      </div>
    </div>
  `,

  // ── CONTACT ────────────────────────────────────────
  contact: () => `
    <div class="contact-window">
      <div class="contact-header">
        <h2>Get In Touch</h2>
        <p>Interested in collaborating or have an opportunity? I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>
      </div>

      <div class="contact-info-cards">
        <div class="contact-info-card" onclick="copyContactDetail('theyaashp@gmail.com', 'Email', this)">
          <div class="cic-icon" style="background: linear-gradient(135deg, rgba(252,70,107,0.15), rgba(63,94,251,0.15)); color: #fc466b;">
            <svg class="cic-svg-main" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <svg class="cic-svg-copy" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="position:absolute; opacity:0; transform:scale(0.5); transition:all 0.3s;"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <div class="cic-details">
            <span class="cic-label">Email (Click to Copy)</span>
            <span class="cic-value">theyaashp@gmail.com</span>
          </div>
        </div>

        <div class="contact-info-card" onclick="copyContactDetail('+91 9054038108', 'Phone Number', this)">
          <div class="cic-icon" style="background: linear-gradient(135deg, rgba(48,209,88,0.15), rgba(48,209,88,0.05)); color: #30d158;">
            <svg class="cic-svg-main" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.07 6.07l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <svg class="cic-svg-copy" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="position:absolute; opacity:0; transform:scale(0.5); transition:all 0.3s;"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <div class="cic-details">
            <span class="cic-label">Phone (Click to Copy)</span>
            <span class="cic-value">+91 9054038108</span>
          </div>
        </div>

        <a class="contact-info-card" href="https://www.linkedin.com/in/yash1463" target="_blank">
          <div class="cic-icon" style="background: linear-gradient(135deg, rgba(10,102,194,0.15), rgba(10,102,194,0.05)); color: #0a66c2;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
          </div>
          <div class="cic-details">
            <span class="cic-label">LinkedIn</span>
            <span class="cic-value">linkedin.com/in/yash1463</span>
          </div>
        </a>

        <a class="contact-info-card" href="https://github.com/yasshp" target="_blank">
          <div class="cic-icon" style="background: rgba(255,255,255,0.1); color: #fff;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
          </div>
          <div class="cic-details">
            <span class="cic-label">GitHub</span>
            <span class="cic-value">github.com/yasshp</span>
          </div>
        </a>

        <div class="contact-info-card location-card">
          <div class="cic-icon" style="background: linear-gradient(135deg, rgba(230,126,34,0.15), rgba(230,126,34,0.05)); color: #e67e22;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          </div>
          <div class="cic-details">
            <span class="cic-label">Location</span>
            <span class="cic-value">Ahmedabad, Gujarat, India</span>
          </div>
        </div>
      </div>
    </div>
  `,

  // ── EDUCATION ─────────────────────────────────────
  education: () => `
    <div class="edu-window">
      <div class="edu-header">
        <h2>Education & Certifications</h2>
        <p>Academic background and professional credentials</p>
      </div>

      <div class="edu-section-label">Academic Background</div>

      <div class="edu-card featured">
        <div class="edu-card-icon">🎓</div>
        <div class="edu-card-body">
          <div class="edu-degree">Bachelor of Technology (B.Tech)</div>
          <div class="edu-field">Computer Science & Engineering — AI / ML Specialization</div>
          <div class="edu-meta">
            <span class="edu-school">🏛️ GLS University, Gujarat</span>
            <span class="edu-badge current">Currently Pursuing</span>
          </div>
          <div class="edu-skills-row">
            <span class="edu-skill">Machine Learning</span>
            <span class="edu-skill">Data Science</span>
            <span class="edu-skill">AI Systems</span>
            <span class="edu-skill">Deep Learning</span>
          </div>
        </div>
      </div>

      <div class="edu-card">
        <div class="edu-card-icon">📜</div>
        <div class="edu-card-body">
          <div class="edu-degree">Diploma in Computer Engineering</div>
          <div class="edu-field">Computer Engineering</div>
          <div class="edu-meta">
            <span class="edu-school">🏛️ R.C Technical Institute — Gujarat Technological University</span>
            <span class="edu-badge completed">2023</span>
          </div>
          <div class="edu-skills-row">
            <span class="edu-skill">C / C++</span>
            <span class="edu-skill">Database Systems</span>
            <span class="edu-skill">Networking</span>
          </div>
        </div>
      </div>

      <div class="edu-section-label" style="margin-top:24px">Certifications</div>

      <div class="cert-list">
        <div class="cert-card">
          <div class="cert-logo ibm">IBM</div>
          <div class="cert-body">
            <div class="cert-name">Python For Data Science, AI & Development</div>
            <div class="cert-issuer">IBM — Coursera</div>
          </div>
          <div class="cert-check">✅</div>
        </div>
        <div class="cert-card">
          <div class="cert-logo shell">Shell</div>
          <div class="cert-body">
            <div class="cert-name">Green Skills and Artificial Intelligence</div>
            <div class="cert-issuer">Shell plc</div>
          </div>
          <div class="cert-check">✅</div>
        </div>
        <div class="cert-card">
          <div class="cert-logo java">Java</div>
          <div class="cert-body">
            <div class="cert-name">Fundamentals of Java Programming</div>
            <div class="cert-issuer">Coursera</div>
          </div>
          <div class="cert-check">✅</div>
        </div>
      </div>
    </div>
  `,

  // ── FINDER ────────────────────────────────────────
  finder: () => `
    <div style="padding:24px;display:flex;flex-direction:column;gap:20px;">
      <div style="display:flex;align-items:center;gap:12px;padding:14px;background:rgba(255,255,255,0.04);border-radius:12px;border:1px solid rgba(255,255,255,0.08)">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255,200,80,0.9)" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <div>
          <div style="font-weight:600;font-size:14px;color:rgba(255,255,255,0.9)">Yash Patel — Portfolio Finder</div>
          <div style="font-size:12px;color:rgba(255,255,255,0.4);margin-top:2px">AI/ML Engineer · Ahmedabad, India</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">
        ${[
          {icon:'👤',name:'About Me',app:'about'},
          {icon:'💻',name:'Projects',app:'projects'},
          {icon:'🎓',name:'Education',app:'education'},
          {icon:'🤖',name:'AI Chat',app:'chatbot'},
          {icon:'⌨️',name:'Terminal',app:'terminal'},
          {icon:'📬',name:'Contact',app:'contact'}
        ].map(f=>`
          <div onclick="openApp('${f.app}')" style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:12px;cursor:pointer;transition:all 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.09)'" onmouseout="this.style.background='rgba(255,255,255,0.04)'">
            <span style="font-size:28px">${f.icon}</span>
            <span style="font-size:12px;font-weight:500;color:rgba(255,255,255,0.7)">${f.name}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `
};

// ══════════════════════════════════════════════════════
// WINDOW MANAGER
// ══════════════════════════════════════════════════════

const AppMeta = {
  about:     { title: 'About Me',              width: 560, height: 600 },
  projects:  { title: 'Projects',              width: 680, height: 680 },
  education: { title: 'Education & Certs',     width: 560, height: 620 },
  chatbot:   { title: 'AI Chatbot',            width: 480, height: 540 },
  terminal:  { title: 'Terminal',              width: 580, height: 420 },
  contact:   { title: 'Contact',               width: 500, height: 660 },
  finder:    { title: 'Finder',                width: 480, height: 420 }
};

function openApp(appId) {
  if (WindowManager.openWindows.has(appId)) {
    const existing = WindowManager.openWindows.get(appId);
    if (existing.style.display === 'none') { existing.style.display = ''; }
    focusWindow(existing, appId);
    existing.classList.add('opening');
    setTimeout(() => existing.classList.remove('opening'), 400);
    return;
  }

  const meta = AppMeta[appId];
  if (!meta) return;

  const template = document.getElementById('window-template');
  const win = template.content.cloneNode(true).querySelector('.os-window');

  const vw = window.innerWidth, vh = window.innerHeight;
  const x = Math.max(60, Math.random() * (vw - meta.width - 80));
  const y = Math.max(40, 40 + Math.random() * (vh - meta.height - 160));

  win.style.cssText = `left:${x}px;top:${y}px;width:${meta.width}px;height:${meta.height}px;`;
  win.dataset.appId = appId;
  win.querySelector('.window-title').textContent = meta.title;
  win.querySelector('.window-body').innerHTML = AppContent[appId]();
  win.classList.add('opening', 'is-active');

  document.getElementById('windows-container').appendChild(win);
  WindowManager.openWindows.set(appId, win);

  focusWindow(win, appId);
  setupWindowControls(win, appId);
  setupDragging(win);
  setupResizing(win);

  if (appId === 'terminal')  initTerminal(win);
  if (appId === 'chatbot')   initChatbot(win);

  setTimeout(() => win.classList.remove('opening'), 400);

  const dockItem = document.querySelector(`.dock-item[data-app="${appId}"]`);
  if (dockItem) dockItem.classList.add('is-open');
}

function closeWindow(appId) {
  const win = WindowManager.openWindows.get(appId);
  if (!win) return;
  win.classList.add('closing');
  setTimeout(() => { win.remove(); WindowManager.openWindows.delete(appId); }, 260);
  const dockItem = document.querySelector(`.dock-item[data-app="${appId}"]`);
  if (dockItem) dockItem.classList.remove('is-open');
}

function minimizeWindow(appId) {
  const win = WindowManager.openWindows.get(appId);
  if (!win) return;
  win.classList.add('minimizing');
  setTimeout(() => { win.style.display = 'none'; win.classList.remove('minimizing'); }, 420);
}

function maximizeWindow(appId) {
  const win = WindowManager.openWindows.get(appId);
  if (!win) return;
  if (win.classList.contains('is-maximized')) {
    const s = WindowManager.windowStates.get(appId) || {};
    win.style.left = `${s.x||80}px`; win.style.top = `${s.y||60}px`;
    win.style.width = `${s.w||AppMeta[appId].width}px`; win.style.height = `${s.h||AppMeta[appId].height}px`;
    win.classList.remove('is-maximized');
  } else {
    WindowManager.windowStates.set(appId, { x: parseInt(win.style.left), y: parseInt(win.style.top), w: win.offsetWidth, h: win.offsetHeight });
    win.classList.add('is-maximized');
  }
}

function focusWindow(win, appId) {
  document.querySelectorAll('.os-window').forEach(w => { w.classList.remove('is-active'); w.classList.add('is-inactive'); w.style.zIndex = 500; });
  win.style.zIndex = WindowManager.getNextZ();
  win.classList.add('is-active');
  win.classList.remove('is-inactive');
}

function setupWindowControls(win, appId) {
  win.querySelector('.win-close').addEventListener('click', () => closeWindow(appId));
  win.querySelector('.win-minimize').addEventListener('click', () => minimizeWindow(appId));
  win.querySelector('.win-maximize').addEventListener('click', () => maximizeWindow(appId));
  win.addEventListener('mousedown', () => focusWindow(win, appId));
}

// ── Dragging ──────────────────────────────────────────
function setupDragging(win) {
  const titlebar = win.querySelector('.window-titlebar');
  let isDragging = false, startX = 0, startY = 0, origX = 0, origY = 0;

  titlebar.addEventListener('mousedown', (e) => {
    if (e.target.classList.contains('win-btn')) return;
    if (win.classList.contains('is-maximized')) return;
    isDragging = true;
    startX = e.clientX; startY = e.clientY;
    origX = win.offsetLeft; origY = win.offsetTop;
    document.body.style.cursor = 'grabbing';
    e.preventDefault();
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const newX = Math.max(0, Math.min(window.innerWidth - win.offsetWidth, origX + e.clientX - startX));
    const newY = Math.max(32, origY + e.clientY - startY);
    win.style.left = `${newX}px`; win.style.top = `${newY}px`;
  });

  document.addEventListener('mouseup', () => { if (isDragging) { isDragging = false; document.body.style.cursor = ''; } });
}

// ── Resizing ──────────────────────────────────────────
function setupResizing(win) {
  const handle = win.querySelector('.window-resize-handle');
  let isResizing = false, startX = 0, startY = 0, origW = 0, origH = 0;

  handle.addEventListener('mousedown', (e) => {
    isResizing = true; startX = e.clientX; startY = e.clientY;
    origW = win.offsetWidth; origH = win.offsetHeight;
    e.preventDefault(); e.stopPropagation();
  });

  document.addEventListener('mousemove', (e) => {
    if (!isResizing) return;
    win.style.width  = `${Math.max(360, origW + e.clientX - startX)}px`;
    win.style.height = `${Math.max(240, origH + e.clientY - startY)}px`;
  });

  document.addEventListener('mouseup', () => { isResizing = false; });
}

// ══════════════════════════════════════════════════════
// TERMINAL — Yash Patel data
// ══════════════════════════════════════════════════════

const TERMINAL_HELP = `
Available commands:
  help         Show this help message
  whoami       Display portfolio owner info
  skills       List technical skills
  projects     List projects
  experience   Show work experience
  education    Show education background
  certs        Show certifications
  contact      Show contact info
  clear        Clear terminal
  ls           List directory contents
  cat resume   View resume summary
  neofetch     System info
  exit         Close terminal
`.trim();

const TERMINAL_RESPONSES = {
  whoami:     () => 'Yash Patel — AI/ML Software Engineer Intern @ UserEx Consulting\nAhmedabad, India 🇮🇳\nGitHub: yasshp | Email: theyaashp@gmail.com',
  skills: () => `
[ AI / ML    ]  RAG · LLM Integration (Ollama) · VectorDB · XGBoost · Scikit-learn
               Recommendation Systems · NumPy · Pandas · Image/Video ML
[ Backend    ]  FastAPI · Python · Node.js · REST APIs
[ Frontend   ]  React.js · Streamlit · Tailwind CSS · Bootstrap · HTML5 · CSS3
[ Database   ]  PostgreSQL · MongoDB · ChromaDB · Supabase
[ Mobile     ]  Flutter
[ DevOps     ]  Git · GitHub · Vercel`.trim(),
  projects: () => `
 1. MR Scheduling Platform        — XGBoost · Streamlit · OSRM · Supabase
 2. Entity (AI BI Platform)       — FastAPI · React · ChromaDB · Ollama · SQL Agent
 3. iPharm (Pharmacy Platform)    — MERN Stack · Razorpay · AI Recommendations
 4. WattsNext (Electricity ML)    — XGBoost · Pandas · Scikit-learn
 5. Facial Recognition Attendance — Python · OpenCV · Digital Image Processing
 6. Planora (Event Platform)      — HTML · CSS · JS · PHP · MySQL
 7. StayMate (Hotel Mgmt)        — C++ · MySQL · OOP
 8. Tutorial Hub                  — HTML · CSS · JS · PHP · MySQL
 9. Medical CRM (UserEx)          — Maps API · FastAPI · Analytics
10. Local RAG Chatbot             — Python · ChromaDB · Ollama · FastAPI`.trim(),
  experience: () => `Dec 2025 – Present  |  AI/ML Software Engineer Intern @ UserEx Consulting
• Built Medical CRM with map-based locality management
• Developed privacy-focused RAG chatbot (PDF/TXT querying via Ollama + ChromaDB)`,
  education: () => `
BTech in Computer Science & Engineering (AI/ML Specialization)
  GLS University, Gujarat  — Present

Diploma in Computer Engineering
  Gujrat Technological University, R.C Technical Institute, Gujarat — 2023`.trim(),
  certs: () => `
✅ Python For Data Science, AI and Development — IBM
✅ Green Skills and Artificial Intelligence — Shell plc
✅ Fundamentals of Java Programming — Coursera`.trim(),
  contact: () => `Email    : theyaashp@gmail.com\nPhone    : +91 9054038108\nGitHub   : github.com/yasshp\nLinkedIn : linkedin.com/in/yash1463\nLocation : Ahmedabad, India`,
  ls: () => 'about/    projects/    experience/    education/    contact/    resume.pdf',
  neofetch: () => `
   ██    ██  ──────────────────────────────────
    ██  ██   Name    : Yash Patel
   ██████    Role    : AI/ML Engineer Intern
  ██    ██   Stack   : Python · React · FastAPI
 ██      ██  AI      : RAG · LLM · XGBoost
────────────  DB      : PostgreSQL · ChromaDB
             Location: Ahmedabad 🇮🇳
             Status  : Open to Opportunities 🟢`.trim(),
  'cat resume': () => `╔══════════════════════════════════════════╗
║        YASH PATEL — RESUME SUMMARY       ║
╚══════════════════════════════════════════╝
Role       : AI/ML Software Engineer Intern
Company    : UserEx Consulting (Dec 2025–Present)
Education  : BTech CS/AI — GLS University (Current)
Skills     : RAG · LLM · XGBoost · FastAPI · React
Projects   : 10 projects (AI/ML, Full-Stack, Systems)
GitHub     : github.com/yasshp
LinkedIn   : linkedin.com/in/yash1463
Certs      : IBM · Shell plc · Coursera
Status     : Available for Internship / Full-time 🟢`,
  exit: () => null
};

function initTerminal(win) {
  const output = win.querySelector('#terminal-output');
  const input  = win.querySelector('#terminal-input');
  if (!output || !input) return;

  const printLine = (text, cls = 'output') => {
    text.trim().split('\n').forEach(line => {
      const div = document.createElement('div');
      div.className = `terminal-line ${cls}`;
      div.textContent = line;
      output.appendChild(div);
    });
    output.scrollTop = output.scrollHeight;
  };

  const boot = [
    { text: 'Yash.OS v1.0 — AI/ML Portfolio Terminal', cls: 'system' },
    { text: 'Location: Ahmedabad, India 🇮🇳', cls: 'info' },
    { text: 'Loading portfolio... ✓  AI modules... ✓', cls: 'info' },
    { text: 'Type "help" to list all commands.', cls: 'output' },
  ];
  boot.forEach((l, i) => setTimeout(() => printLine(l.text, l.cls), i * 200));
  input.focus();

  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const cmd = input.value.trim().toLowerCase();
    input.value = '';
    const promptDiv = document.createElement('div');
    promptDiv.className = 'terminal-line prompt';
    promptDiv.textContent = `yash@patel:~$ ${cmd}`;
    output.appendChild(promptDiv);
    if (cmd === '') { output.scrollTop = output.scrollHeight; return; }
    if (cmd === 'clear') { output.innerHTML = ''; return; }
    if (cmd === 'exit') { printLine('Closing terminal...', 'warn'); setTimeout(() => closeWindow(win.dataset.appId), 600); return; }
    if (cmd === 'help') { printLine(TERMINAL_HELP, 'info'); return; }
    if (TERMINAL_RESPONSES[cmd]) { const r = TERMINAL_RESPONSES[cmd](); if (r) printLine(r); return; }
    printLine(`command not found: ${cmd}. Type 'help' for available commands.`, 'error');
  });
}

// ══════════════════════════════════════════════════════
// CHATBOT — Yash Patel knowledge base
// ══════════════════════════════════════════════════════

const ChatKB = [
  {
    patterns: ['project','built','work','portfolio','app'],
    response: "Yash has built 10 real-world projects! Highlights: MR Scheduling Platform (XGBoost + OSRM), Entity AI BI Platform (FastAPI + ChromaDB + SQL Agent), iPharm (MERN + AI recommendations), Facial Recognition Attendance System (OpenCV), Planora (event management), StayMate (C++ hotel system), WattsNext (electricity price ML), and a privacy-first RAG Chatbot. Click any project card in the Projects window to see full details!"
  },
  {
    patterns: ['facial','recognition','opencv','attendance','image'],
    response: "Yash built a Facial Recognition-Based Attendance System using Python and OpenCV! It implements facial recognition algorithms for secure user authentication and automates attendance logging with minimal manual intervention. Skills: Python, OpenCV, Digital Image Processing."
  },
  {
    patterns: ['planora','event','wedding','birthday','corporate'],
    response: "Planora is Yash's event planning & management web platform for birthdays, corporate gatherings, and weddings. It features real-time venue availability, booking dashboards, and an admin panel. Built with HTML, CSS, JavaScript, PHP, and MySQL."
  },
  {
    patterns: ['staymate','hotel','room','checkin','checkout','hospitality'],
    response: "StayMate is a Hotel Management System built in C++ using OOP concepts. It manages room allocation, customer check-in/out, and real-time room availability checks based on type and size, integrated with MySQL for robust data storage."
  },
  {
    patterns: ['tutorial','hub','course','java','learning','education'],
    response: "Tutorial Hub is a dynamic web platform offering free programming courses in C, C++, Java, and PHP! Built with HTML, CSS, JavaScript, PHP backend, and MySQL database. Mission: make quality tech education accessible to all."
  },
  {
    patterns: ['skill','know','language','tech','stack','use','technology'],
    response: "Yash specializes in AI/ML: RAG, LLM integration (Ollama), XGBoost, Recommendation Systems, VectorDB, NumPy, Pandas. On the web side: React.js, FastAPI, Streamlit, Tailwind CSS. Databases: PostgreSQL, MongoDB, ChromaDB, Supabase. Also Flutter for mobile!"
  },
  {
    patterns: ['hire','job','available','freelance','collaborate','opportunity','intern'],
    response: "Yes! Yash is currently open to internship and full-time opportunities! He's an AI/ML enthusiast based in Ahmedabad. Reach him at theyaashp@gmail.com or +91 9054038108. You can also open the Contact app! 🚀"
  },
  {
    patterns: ['experience','work','company','job','userex'],
    response: "Yash is currently an AI/ML Software Engineer Intern at UserEx Consulting (Dec 2025–Present). There he built a Medical CRM with map-based locality management and a privacy-focused RAG chatbot for PDF/TXT querying using Ollama and ChromaDB."
  },
  {
    patterns: ['education','degree','university','college','gls','study'],
    response: "Yash is currently pursuing a BTech in Computer Science & Engineering with AI/ML Specialization at GLS University, Gujarat. He also holds a Diploma in Computer Engineering from R.C Technical Institute (Graduated 2023)."
  },
  {
    patterns: ['cert','certification','certificate','ibm','shell','coursera'],
    response: "Yash holds 3 certifications: ✅ Python For Data Science, AI & Development by IBM, ✅ Green Skills and Artificial Intelligence by Shell plc, and ✅ Fundamentals of Java Programming by Coursera."
  },
  {
    patterns: ['contact','email','reach','phone','linkedin','github','social'],
    response: "📧 theyaashp@gmail.com\n📞 +91 9054038108\n🐙 github.com/yasshp\n🔗 linkedin.com/in/yash1463\n📍 Ahmedabad, India\n\nYou can also open the Contact app from the dock!"
  },
  {
    patterns: ['rag','llm','ollama','chromadb','vector'],
    response: "Yash has hands-on production experience with RAG pipelines! He built a privacy-first local RAG chatbot using ChromaDB, Ollama, and FastAPI for secure offline PDF/TXT querying. He also implemented a Strategic RAG pipeline with ChromaDB in the Entity AI platform with intent routing and context gating."
  },
  {
    patterns: ['mr scheduling','medical','doctor','field force','xgboost'],
    response: "The MR Scheduling Platform is one of Yash's most complex projects — an ML-driven scheduler for Medical Representatives using XGBoost to prioritize 200+ doctors. It includes OSRM route optimization (20-30% travel time reduction), a Streamlit Kanban dashboard, OCR for doctor onboarding, and 30-day automated scheduling via Supabase."
  },
  {
    patterns: ['entity','sql','bi','business intelligence','analytics'],
    response: "Entity is Yash's full-stack AI BI platform. It features a two-stage SQL Agent (SQLCoder-7B + Qwen) that converts natural language into secure PostgreSQL queries, a RAG-based PDF assistant, React dashboard with Recharts for KPIs and forecasts, and async processing achieving <3s query response and <5ms intent routing."
  },
  {
    patterns: ['hello','hi','hey','sup','greet','who'],
    response: "Hey! 👋 I'm Yash Patel's AI assistant! Yash is an AI/ML Engineer based in Ahmedabad, India, currently interning at UserEx Consulting. Ask me anything — his skills, projects, education, or how to contact him!"
  },
];

function getBotResponse(text) {
  const lower = text.toLowerCase();
  for (const item of ChatKB) {
    if (item.patterns.some(p => lower.includes(p))) return item.response;
  }
  return "Great question! That's a bit outside what I know right now. I'd suggest opening the Contact app and asking Yash directly — he's always happy to connect! You can also try the Terminal (type 'help') for a structured view of his profile.";
}

function initChatbot(win) {
  const messages = win.querySelector('#chat-messages');
  const input    = win.querySelector('#chat-input');
  const sendBtn  = win.querySelector('#chat-send');
  if (!messages || !input) return;

  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    input.value = '';

    messages.insertAdjacentHTML('beforeend', `
      <div class="chat-msg user">
        <div class="chat-avatar user-av">👤</div>
        <div class="chat-bubble">${text}</div>
      </div>
    `);
    messages.scrollTop = messages.scrollHeight;

    const typingDiv = document.createElement('div');
    typingDiv.classList.add('chat-msg', 'bot');
    typingDiv.innerHTML = `<div class="chat-avatar bot">🤖</div><div class="chat-typing"><span></span><span></span><span></span></div>`;
    messages.appendChild(typingDiv);
    messages.scrollTop = messages.scrollHeight;

    setTimeout(() => {
      typingDiv.remove();
      const reply = getBotResponse(text);
      messages.insertAdjacentHTML('beforeend', `
        <div class="chat-msg bot">
          <div class="chat-avatar bot">🤖</div>
          <div class="chat-bubble">${reply.replace(/\n/g,'<br/>')}</div>
        </div>
      `);
      messages.scrollTop = messages.scrollHeight;
    }, 800 + Math.random() * 500);
  }

  input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });
  if (sendBtn) sendBtn.addEventListener('click', sendMessage);
  setTimeout(() => input.focus(), 100);
}

// Form removed.

// ══════════════════════════════════════════════════════
// DOCK
// ══════════════════════════════════════════════════════

function setupDock() {
  const dockItems = Array.from(document.querySelectorAll('.dock-item'));

  dockItems.forEach((item, i) => {
    item.addEventListener('click', () => {
      const appId = item.dataset.app;
      if (!appId) return;
      const win = WindowManager.openWindows.get(appId);
      if (win && win.style.display === 'none') { win.style.display = ''; focusWindow(win, appId); return; }
      openApp(appId);
    });

    item.addEventListener('mousemove', () => {
      dockItems.forEach((other, j) => {
        const d = Math.abs(i - j);
        other.classList.remove('dock-neighbor-1', 'dock-neighbor-2');
        if (d === 1) other.classList.add('dock-neighbor-1');
        if (d === 2) other.classList.add('dock-neighbor-2');
      });
    });

    item.addEventListener('mouseleave', () => {
      dockItems.forEach(o => o.classList.remove('dock-neighbor-1', 'dock-neighbor-2'));
    });
  });
}

// ══════════════════════════════════════════════════════
// DESKTOP ICONS (single-click)
// ══════════════════════════════════════════════════════

function setupDesktopIcons() {
  document.querySelectorAll('.desktop-icon').forEach(icon => {
    icon.addEventListener('click', () => {
      openApp(icon.dataset.app);
    });
  });
}

// ══════════════════════════════════════════════════════
// CONTACT COPY CLIPBOARD
// ══════════════════════════════════════════════════════

function copyContactDetail(text, type, element) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`📋 ${type} copied to clipboard!`);
    
    // Icon animation swap
    const mainSvg = element.querySelector('.cic-svg-main');
    const copySvg = element.querySelector('.cic-svg-copy');
    if (mainSvg && copySvg) {
      mainSvg.style.transform = 'scale(0.5)';
      mainSvg.style.opacity = '0';
      copySvg.style.transform = 'scale(1)';
      copySvg.style.opacity = '1';
      
      setTimeout(() => {
        mainSvg.style.transform = '';
        mainSvg.style.opacity = '1';
        copySvg.style.transform = 'scale(0.5)';
        copySvg.style.opacity = '0';
      }, 2000);
    }
  }).catch(err => {
    console.error('Failed to copy text: ', err);
    showToast('❌ Failed to copy to clipboard.');
  });
}

// ══════════════════════════════════════════════════════
// PROJECT EXPAND TOGGLE
// ══════════════════════════════════════════════════════

function toggleProject(card) {
  const isOpen = card.classList.contains('is-open');
  // close any open card
  document.querySelectorAll('.project-card-exp.is-open').forEach(c => c.classList.remove('is-open'));
  if (!isOpen) card.classList.add('is-open');
}

// ══════════════════════════════════════════════════════
// MENU BAR DROPDOWNS
// ══════════════════════════════════════════════════════

function setupMenuBar() {
  const menus = {
    'File': [
      { label: '📂 Open About Me',    action: () => openApp('about') },
      { label: '💻 Open Projects',    action: () => openApp('projects') },
      { label: '🎓 Education & Certs',action: () => openApp('education') },
      { label: '📬 Open Contact',     action: () => openApp('contact') },
      { label: '─────────────', action: null },
      { label: '⬇️  Download Resume',  action: () => { const a = document.createElement('a'); a.href = 'Yash Patel  Resume !!.pdf'; a.download = 'Yash_Patel_Resume.pdf'; a.click(); } },
    ],
    'View': [
      { label: '🤖 AI Chatbot',       action: () => openApp('chatbot') },
      { label: '⌨️  Terminal',         action: () => openApp('terminal') },
      { label: '🔍 Finder',           action: () => openApp('finder') },
    ],
    'Help': [
      { label: '👋 About This OS',    action: () => showToast('Yash.OS v2.0 — macOS-inspired portfolio by Yash Patel') },
      { label: '⌨️  Shortcuts',       action: () => showToast('Click desktop icons · Click dock icons · Drag & resize windows') },
      { label: '─────────────', action: null },
      { label: '📧 Contact Yash',     action: () => openApp('contact') },
      { label: '🐙 GitHub',           action: () => window.open('https://github.com/yasshp','_blank') },
      { label: '🔗 LinkedIn',         action: () => window.open('https://www.linkedin.com/in/yash1463','_blank') },
    ]
  };

  document.querySelectorAll('.menubar-item[data-menu]').forEach(item => {
    const key = item.dataset.menu;
    const menuDef = menus[key];
    if (!menuDef) return;

    item.addEventListener('click', (e) => {
      e.stopPropagation();
      // close other dropdowns
      document.querySelectorAll('.menubar-dropdown').forEach(d => d.remove());

      const existing = item.querySelector('.menubar-dropdown');
      if (existing) { existing.remove(); return; }

      const dropdown = document.createElement('div');
      dropdown.className = 'menubar-dropdown';

      menuDef.forEach(m => {
        if (!m.action) {
          const sep = document.createElement('div');
          sep.className = 'mb-drop-sep';
          dropdown.appendChild(sep);
        } else {
          const el = document.createElement('div');
          el.className = 'mb-drop-item';
          el.textContent = m.label;
          el._action = m.action;
          el.addEventListener('click', (ev) => {
            ev.stopPropagation();
            el._action();
            dropdown.remove();
          });
          dropdown.appendChild(el);
        }
      });

      item.appendChild(dropdown);
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.menubar-dropdown').forEach(d => d.remove());
  });
}

// ══════════════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  setupDock();
  setupDesktopIcons();
  setupMenuBar();

  const toast = document.createElement('div');
  toast.id = 'toast';
  document.body.appendChild(toast);

  setTimeout(() => {
    showToast('👋 Welcome to Yash Patel\'s Portfolio OS v2.0! Click any dock icon to explore.');
  }, 800);
});
