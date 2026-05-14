// ===================== Constants =====================
const GITHUB_URL = 'https://github.com/sanzib-hub';
const LINKEDIN_URL = 'https://www.linkedin.com/in/sanjib-nirola/';
const EMAIL = 'sanjibnirola@outlook.com';
const PHONE = '+91 8474808699';

// ===================== Window content =====================
const WINDOWS = {
  'about': {
    title: 'About_Me.txt - Notepad',
    icon: '📝',
    width: 560, height: 420,
    contentClass: 'notepad',
    menubar: ['File', 'Edit', 'Format', 'View', 'Help'],
    body: `Sanjib Nirola
=================

Backend Engineer  •  Bengaluru, India

I'm a backend engineer with 3+ years of experience building
scalable, production-grade systems with Node.js and TypeScript.

What I love:
  - Designing clean microservices that don't fall over at 3 AM
  - Cloud infrastructure puzzles (VPC, NAT, private services)
  - Postgres query plans and database performance
  - Decentralized systems and peer-to-peer protocols

Currently at Kibi Sports leading backend architecture &
GCP infrastructure for a production product.

Reach me:
  email   : ${EMAIL}
  phone   : ${PHONE}
  github  : github.com/sanzib-hub
  linkedin: linkedin.com/in/sanjib-nirola
`
  },

  'resume': {
    title: 'Resume.doc - WordPad',
    icon: '💼',
    width: 680, height: 540,
    contentClass: 'wordpad',
    menubar: ['File', 'Edit', 'View', 'Insert', 'Format', 'Help'],
    body: `<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px;">
      <div>
        <h1 style="margin:0;font-size:22px;color:#1a4a8f;">Sanjib Nirola</h1>
        <div style="font-size:11px;color:#444;margin-top:3px;">Backend Engineer · Bengaluru</div>
        <div style="font-size:11px;color:#444;margin-top:1px;">${EMAIL} · ${PHONE}</div>
        <div style="font-size:11px;margin-top:1px;"><a href="${GITHUB_URL}" target="_blank">GitHub</a> · <a href="${LINKEDIN_URL}" target="_blank">LinkedIn</a></div>
      </div>
      <button class="xp-button" onclick="window.print()">🖨️ Print / Save PDF</button>
    </div>

    <p style="font-style:italic;color:#333;">Backend Engineer with 3+ years of experience building scalable, production-grade systems using Node.js and TypeScript. Strong expertise in Google Cloud Platform (Cloud Run, VPC, Cloud SQL), microservices architecture, and performance optimization.</p>

    <h2>Work Experience</h2>

    <h3>Kibi Sports — Backend Engineer (Platform & Infrastructure)</h3>
    <div style="font-size:11px;color:#666;">Bengaluru · 09/2025 – Present</div>
    <ul>
      <li>Led backend architecture and cloud infrastructure design on GCP for a production product.</li>
      <li>Designed scalable, secure architecture: Public HTTPS LB with path-based routing → Private Cloud Run services (LB-restricted ingress) → Serverless VPC Connector + Cloud NAT → Cloud SQL (PostgreSQL) with private IP and enforced SSL.</li>
      <li>Implemented backend services using Node.js & TypeScript, following clean architecture and modular design.</li>
      <li>Resolved critical production issues: SSL DB connectivity, SMTP delivery via VPC + NAT, LB → Cloud Run authorization.</li>
    </ul>

    <h3>Webskitters Technology Solutions — Backend Developer</h3>
    <div style="font-size:11px;color:#666;">Kolkata · 02/2024 – 09/2025</div>
    <ul>
      <li>Implemented custom decorators in Express + TypeScript, boosting type safety by 50%.</li>
      <li>Built Fastify + TypeScript frameworks for smart contract integrations, resolving 3 major client-reported issues during testing.</li>
    </ul>

    <h3>Codepilot Technology — Backend Developer</h3>
    <div style="font-size:11px;color:#666;">Guwahati · 01/2023 – 09/2023</div>
    <ul>
      <li>Authored 50+ data model statements and developed complex stored procedures to optimize database performance.</li>
      <li>Built a routing algorithm for 1,000+ drivers, improving delivery efficiency by 20% and reducing order acceptance time by 15%.</li>
    </ul>

    <h2>Projects</h2>

    <h3><a href="https://github.com/sanzib-hub/meshnet-chat" target="_blank">Meshnet Chat</a> — Decentralized P2P Messaging</h3>
    <div style="font-size:11px;color:#666;">Golang · libp2p · WebSocket · Docker</div>
    <ul>
      <li>P2P chat using libp2p with Noise protocol for wire-level E2E encryption and mDNS-based peer discovery (serverless LAN).</li>
      <li>AES-256-GCM at-rest encryption with HKDF key derivation.</li>
      <li>JWT auth (HMAC-SHA256) + WebSocket hub supporting concurrent browser sessions per identity.</li>
    </ul>

    <h3><a href="https://www.kibisports.com/brands" target="_blank">AI-MatchMaker</a> — Sports Sponsorship Matchmaking</h3>
    <div style="font-size:11px;color:#666;">Nest.js · Node.js · GCP · RAG</div>
    <ul>
      <li>AI-powered recommendation engine matching brands with athletes/leagues/venues from structured campaign briefs.</li>
      <li>Optimized for scalability, modularity, and future AI extensibility (RAG + agentic automation).</li>
      <li>Scalable RESTful backend services for brief submission, recommendation, delivery, and lead management.</li>
    </ul>

    <h2>Skills</h2>
    <p><b>Languages & Frameworks:</b> Node.js, TypeScript, NestJS, Golang, JavaScript, Fastify, GraphQL, REST</p>
    <p><b>Databases:</b> PostgreSQL, MySQL, MongoDB, Redis, Firebase</p>
    <p><b>Cloud & Infra:</b> Google Cloud Platform, Cloud Run, VPC Networking, Cloud SQL, Cloud NAT, Load Balancing, Microservices, Docker, Kubernetes, CI/CD</p>
    <p><b>Other:</b> Web3.js, OpenAI, RAG</p>

    <h2>Certifications</h2>
    <p><a href="https://www.udemy.com/certificate/UC-d4f7ba78-30d2-429b-8c64-97f35792cbbc/" target="_blank">Microservices with Node JS and React</a></p>

    <h2>Education</h2>
    <p><b>Gauhati College</b> — Bachelor of Computer Application (CGPA: 6.9/10)<br/>
    Guwahati, Assam · July 2021</p>`
  },

  'my-computer': {
    title: 'My Computer',
    icon: '🖥️',
    width: 600, height: 440,
    menubar: ['File', 'Edit', 'View', 'Favorites', 'Tools', 'Help'],
    body: `<h2 style="margin-top:0;">Files Stored on This Computer</h2>
      <div class="folder-grid">
        <div class="folder-item" data-window="experience">
          <div class="folder-icon">📁</div>
          <div class="folder-label">Experience</div>
        </div>
        <div class="folder-item" data-window="projects">
          <div class="folder-icon">📁</div>
          <div class="folder-label">Projects</div>
        </div>
        <div class="folder-item" data-window="skills">
          <div class="folder-icon">📁</div>
          <div class="folder-label">Skills</div>
        </div>
        <div class="folder-item" data-window="education">
          <div class="folder-icon">📁</div>
          <div class="folder-label">Education</div>
        </div>
        <div class="folder-item" data-window="resume">
          <div class="folder-icon">📄</div>
          <div class="folder-label">Resume.doc</div>
        </div>
        <div class="folder-item" data-window="about">
          <div class="folder-icon">📝</div>
          <div class="folder-label">About_Me.txt</div>
        </div>
      </div>
      <hr style="margin-top:14px;border:none;border-top:1px solid #ccc;"/>
      <p style="margin-top:10px;font-size:11px;color:#666;">Hard Drive (C:) · 3 years of experience · 6.9 CGPA · ∞ curiosity</p>`
  },

  'experience': {
    title: 'Experience',
    icon: '📁',
    width: 580, height: 460,
    body: `<h2>Work Experience</h2>

    <h3>🟢 Kibi Sports — Backend Engineer (Platform & Infrastructure)</h3>
    <div style="font-size:11px;color:#666;">Bengaluru · 09/2025 – Present · <i>current role</i></div>
    <ul>
      <li>Led GCP backend architecture for a production sports-tech product.</li>
      <li>Designed end-to-end: Public HTTPS Load Balancer → Private Cloud Run → VPC Connector + Cloud NAT → Cloud SQL (Postgres, private IP + SSL).</li>
      <li>Built Node.js + TypeScript services with clean architecture.</li>
      <li>Resolved production blockers: SSL DB connectivity, SMTP via VPC/NAT, LB → Cloud Run authorization.</li>
    </ul>

    <h3>Webskitters Technology Solutions — Backend Developer</h3>
    <div style="font-size:11px;color:#666;">Kolkata · 02/2024 – 09/2025</div>
    <ul>
      <li>Custom Express+TS decorators that boosted type safety by 50%.</li>
      <li>Fastify+TS frameworks for smart-contract integrations; resolved 3 major client-reported issues during testing.</li>
    </ul>

    <h3>Codepilot Technology — Backend Developer</h3>
    <div style="font-size:11px;color:#666;">Guwahati · 01/2023 – 09/2023</div>
    <ul>
      <li>50+ data model statements and stored procedures for DB performance.</li>
      <li>Routing algorithm for 1,000+ drivers → +20% delivery efficiency, −15% order acceptance time.</li>
    </ul>`
  },

  'projects': {
    title: 'Projects',
    icon: '📁',
    width: 620, height: 500,
    body: `<h2 style="margin-top:0;">⭐ Featured Projects</h2>

    <h3>🔐 Meshnet Chat — Decentralized P2P Messaging</h3>
    <div style="font-size:11px;color:#666;">Golang · libp2p · WebSocket · Docker</div>
    <p>Offline peer-to-peer chat using <b>libp2p + Noise protocol</b> for wire-level E2E encryption. Peer discovery over mDNS — completely serverless on LAN.</p>
    <ul>
      <li>AES-256-GCM at-rest encryption with HKDF key derivation</li>
      <li>JWT auth (HMAC-SHA256) + WebSocket hub for concurrent browser sessions</li>
      <li>Stored messages unreadable without the local private key</li>
    </ul>
    <p><a href="https://github.com/sanzib-hub/meshnet-chat" target="_blank">→ View on GitHub</a></p>

    <hr style="margin:14px 0;border:none;border-top:1px dashed #ccc;"/>

    <h3>🤖 AI-MatchMaker — Sponsorship Matchmaking Engine</h3>
    <div style="font-size:11px;color:#666;">Nest.js · Node.js · GCP · RAG</div>
    <p>AI-powered recommendation engine that matches brands with athletes, leagues, and venues from structured campaign briefs.</p>
    <ul>
      <li>Scalable RESTful services for brief submission, recommendation, result delivery, lead management</li>
      <li>Designed for future AI extensibility — RAG and agentic automation</li>
      <li>Optimized for performance, scalability, and modularity</li>
    </ul>
    <p><a href="https://www.kibisports.com/brands" target="_blank">→ See it live at kibisports.com/brands</a></p>

    <hr style="margin:18px 0;border:none;border-top:2px solid #1a4a8f;"/>

    <h2 style="margin-top:6px;">🛠️ Open Source / Side Projects</h2>
    <p style="font-size:11px;color:#666;margin-top:-2px;">Things I build to explore systems concepts and stretch my Go.</p>

    <h3>⚙️ go-DTPS — Distributed Task Processing System</h3>
    <div style="font-size:11px;color:#666;">Go</div>
    <p>A distributed task processing system in Go — coordinator/worker model for queuing and executing background jobs across nodes.</p>
    <p><a href="https://github.com/sanzib-hub/go-DTPS" target="_blank">→ GitHub</a></p>

    <h3>⚖️ simple-load-balancer — HTTP Load Balancer in Go</h3>
    <div style="font-size:11px;color:#666;">Go · net/http</div>
    <p>A from-scratch HTTP load balancer that distributes traffic across backend services. Practical exploration of the same LB primitives I work with on GCP.</p>
    <p><a href="https://github.com/sanzib-hub/simple-load-balancer" target="_blank">→ GitHub</a></p>

    <h3>🗄️ go-cache — Distributed Cache with Custom Protocol</h3>
    <div style="font-size:11px;color:#666;">Go · TCP · Peer-to-peer</div>
    <p>A caching system with a custom wire protocol, peer-to-peer node communication, and a separate client package. Comes with unit tests covering the server.</p>
    <p><a href="https://github.com/sanzib-hub/go-cache" target="_blank">→ GitHub</a></p>

    <h3>🧩 go-ts-compiler — TypeScript Interpreter in Go</h3>
    <div style="font-size:11px;color:#666;">Go · Lexer · Parser · Interpreter</div>
    <p>A hand-rolled TypeScript-ish interpreter with proper lexer, parser, and tree-walking interpreter stages. The kind of project you build to actually understand language design.</p>
    <p><a href="https://github.com/sanzib-hub/go-ts-compiler" target="_blank">→ GitHub</a></p>

    <h3>🌐 golang-http-server — HTTP Server from Scratch</h3>
    <div style="font-size:11px;color:#666;">Go</div>
    <p>A minimal HTTP server built directly on TCP — no frameworks, just the protocol. The fastest way to understand what frameworks abstract away.</p>
    <p><a href="https://github.com/sanzib-hub/golang-http-server" target="_blank">→ GitHub</a></p>

    <h3>⏱️ cli-time-tracker — Terminal Time Tracker</h3>
    <div style="font-size:11px;color:#666;">Go · CLI</div>
    <p>A simple command-line time tracker — start, stop, and log work sessions from the terminal. Built to scratch a personal itch.</p>
    <p><a href="https://github.com/sanzib-hub/cli-time-tracker" target="_blank">→ GitHub</a></p>

    <h3 style="margin-top:18px;">📚 More on GitHub</h3>
    <p style="font-size:11px;">Algorithms practice (<a href="https://github.com/sanzib-hub/go-dsa" target="_blank">go-dsa</a>), Go CRUD experiments, and more — see the full list at <a href="${GITHUB_URL}" target="_blank">github.com/sanzib-hub</a>.</p>`
  },

  'skills': {
    title: 'Skills',
    icon: '📁',
    width: 520, height: 420,
    body: `<h2>Technical Skills</h2>

    <h3>Languages & Frameworks</h3>
    <p>Node.js · TypeScript · NestJS · Golang · JavaScript · Fastify · Express · GraphQL · REST</p>

    <h3>Databases</h3>
    <p>PostgreSQL · MySQL · MongoDB · Redis · Firebase</p>

    <h3>Cloud & Infrastructure</h3>
    <p>Google Cloud Platform · Cloud Run · VPC Networking · Cloud SQL · Cloud NAT · Load Balancing · Docker · Kubernetes · CI/CD · Microservices Architecture</p>

    <h3>Other</h3>
    <p>Web3.js · OpenAI · RAG · libp2p · WebSockets</p>

    <h3>Certifications</h3>
    <p><a href="https://www.udemy.com/certificate/UC-d4f7ba78-30d2-429b-8c64-97f35792cbbc/" target="_blank">Microservices with Node JS and React</a></p>`
  },

  'education': {
    title: 'Education',
    icon: '📁',
    width: 480, height: 280,
    body: `<h2>Education</h2>
    <h3>Gauhati College</h3>
    <p><b>Bachelor of Computer Application</b><br/>
    Guwahati, Assam<br/>
    Graduated: July 2021<br/>
    CGPA: 6.9 / 10</p>`
  },

  'contact': {
    title: 'New Message - Outlook Express',
    icon: '📧',
    width: 540, height: 460,
    menubar: ['File', 'Edit', 'View', 'Insert', 'Format', 'Tools', 'Message', 'Help'],
    body: `<h2 style="margin-top:0;">Send me a message</h2>
    <form class="contact-form" onsubmit="event.preventDefault(); sendMessage(this);">
      <label>To:</label>
      <input type="text" value="${EMAIL}" readonly style="background:#f4f4f4;" />
      <label>From: (your email)</label>
      <input type="email" name="from" required placeholder="you@example.com" />
      <label>Subject:</label>
      <input type="text" name="subject" required placeholder="Let's talk about..." />
      <label>Message:</label>
      <textarea name="body" required placeholder="Hi Sanjib,"></textarea>
      <div style="display:flex;gap:8px;margin-top:6px;">
        <button class="xp-button" type="submit">📤 Send</button>
        <button class="xp-button" type="button" onclick="this.closest('.xp-window').querySelector('form').reset()">Clear</button>
      </div>
      <p style="font-size:11px;color:#666;margin-top:10px;">Tip: This opens your default mail client. Prefer something else? Reach out on <a href="${LINKEDIN_URL}" target="_blank">LinkedIn</a> or <a href="${GITHUB_URL}" target="_blank">GitHub</a>.</p>
    </form>`
  },

  'browser': {
    title: 'Internet Explorer',
    icon: '🌐',
    width: 520, height: 360,
    menubar: ['File', 'Edit', 'View', 'Favorites', 'Tools', 'Help'],
    body: `<h2 style="margin-top:0;">🌐 Where would you like to go?</h2>
    <div class="folder-grid">
      <div class="folder-item" onclick="window.open('${GITHUB_URL}','_blank')">
        <div class="folder-icon">🐙</div>
        <div class="folder-label">GitHub<br/>(sanzib-hub)</div>
      </div>
      <div class="folder-item" onclick="window.open('${LINKEDIN_URL}','_blank')">
        <div class="folder-icon">💼</div>
        <div class="folder-label">LinkedIn</div>
      </div>
      <div class="folder-item" onclick="window.open('https://www.kibisports.com','_blank')">
        <div class="folder-icon">🏆</div>
        <div class="folder-label">Kibi Sports</div>
      </div>
      <div class="folder-item" onclick="window.open('https://github.com/sanzib-hub/meshnet-chat','_blank')">
        <div class="folder-icon">🔐</div>
        <div class="folder-label">Meshnet Chat</div>
      </div>
    </div>
    <p style="margin-top:14px;font-size:11px;color:#666;">External links open in a new tab. IE6 not recommended.</p>`
  },

  'minesweeper': {
    title: 'Minesweeper',
    icon: '💣',
    width: 240, height: 280,
    menubar: ['Game', 'Help'],
    body: `<div id="ms-root"></div>`
  },

  'recycle': {
    title: 'Recycle Bin',
    icon: '🗑️',
    width: 440, height: 320,
    menubar: ['File', 'Edit', 'View', 'Favorites', 'Tools', 'Help'],
    body: `<div class="recycle-content">
      <h2>🗑️ Recycle Bin</h2>
      <p style="margin-top:10px;">Things I've happily moved on from:</p>
      <ul>
        <li>jQuery spaghetti</li>
        <li>Monolithic deployments at 2 AM</li>
        <li>Untyped JavaScript</li>
        <li>Public Cloud SQL instances</li>
        <li>Mocking the database in integration tests</li>
        <li>Imposter syndrome (mostly)</li>
      </ul>
      <p style="margin-top:14px;font-size:11px;color:#888;"><i>Empty Recycle Bin?  →  No, these are character development.</i></p>
    </div>`
  },

  'help': {
    title: 'Help and Support Center',
    icon: '❓',
    width: 460, height: 320,
    body: `<h2 style="margin-top:0;">Welcome to Sanjib XP</h2>
    <p>This is my portfolio — designed as a Windows XP desktop. Here's how to use it:</p>
    <ul>
      <li><b>Double-click</b> any desktop icon to open a window</li>
      <li><b>Drag</b> a window by its blue title bar to move it</li>
      <li><b>Click</b> the green Start button for the menu</li>
      <li>Use the <b>X / □ / _</b> buttons on each window to close, maximize, or minimize</li>
      <li>In a hurry? Hit <b>📄 Quick Resume View</b> top-right for a clean static resume</li>
    </ul>
    <p style="margin-top:10px;font-size:11px;color:#666;">Built with plain HTML, CSS, and JavaScript. No frameworks were harmed.</p>`
  }
};

// ===================== Window Manager =====================
const state = {
  windows: new Map(),    // id -> { el, taskbarEl, minimized, maximized, prevBounds }
  zCounter: 100,
  activeId: null,
  iconOffset: 0,
};

function uid() { return 'w' + Math.random().toString(36).slice(2, 9); }

function openWindow(key) {
  const def = WINDOWS[key];
  if (!def) return;

  // If a window for this key is already open, focus it instead.
  for (const [id, win] of state.windows) {
    if (win.key === key) {
      if (win.minimized) toggleMinimize(id);
      focusWindow(id);
      return;
    }
  }

  const id = uid();
  const el = document.createElement('div');
  el.className = 'xp-window';
  el.dataset.windowId = id;

  // Cascade window position
  const offset = state.iconOffset * 28;
  state.iconOffset = (state.iconOffset + 1) % 8;
  const w = Math.min(def.width || 480, window.innerWidth - 40);
  const h = Math.min(def.height || 360, window.innerHeight - 80);
  el.style.width = w + 'px';
  el.style.height = h + 'px';
  el.style.left = Math.max(20, (window.innerWidth - w) / 2 - 80 + offset) + 'px';
  el.style.top = Math.max(20, (window.innerHeight - h - 30) / 3 + offset) + 'px';
  el.style.zIndex = ++state.zCounter;

  const menubar = def.menubar
    ? `<div class="xp-menubar">${def.menubar.map(m => `<span>${m}</span>`).join('')}</div>`
    : '';

  el.innerHTML = `
    <div class="xp-titlebar">
      <span class="xp-titlebar-icon">${def.icon}</span>
      <span class="xp-titlebar-text">${def.title}</span>
      <div class="xp-titlebar-buttons">
        <button class="xp-titlebar-btn minimize" title="Minimize">_</button>
        <button class="xp-titlebar-btn maximize" title="Maximize">▢</button>
        <button class="xp-titlebar-btn close" title="Close">×</button>
      </div>
    </div>
    ${menubar}
    <div class="xp-content ${def.contentClass || ''}">${def.body}</div>
    <div class="xp-statusbar">Ready</div>
  `;

  document.getElementById('windows-layer').appendChild(el);

  // Wire up titlebar buttons
  el.querySelector('.minimize').addEventListener('click', (e) => { e.stopPropagation(); toggleMinimize(id); });
  el.querySelector('.maximize').addEventListener('click', (e) => { e.stopPropagation(); toggleMaximize(id); });
  el.querySelector('.close').addEventListener('click', (e) => { e.stopPropagation(); closeWindow(id); });

  // Focus on any click
  el.addEventListener('mousedown', () => focusWindow(id));

  // Drag by titlebar (double-click maximizes)
  const titlebar = el.querySelector('.xp-titlebar');
  attachDrag(el, titlebar);
  titlebar.addEventListener('dblclick', () => toggleMaximize(id));

  // Folder navigation inside windows
  el.querySelectorAll('[data-window]').forEach(item => {
    item.addEventListener('dblclick', () => openWindow(item.dataset.window));
    item.addEventListener('click', () => openWindow(item.dataset.window));
  });

  // Add to taskbar
  const taskbarEl = document.createElement('button');
  taskbarEl.className = 'taskbar-window active';
  taskbarEl.innerHTML = `<span>${def.icon}</span><span>${def.title.split(' - ')[0]}</span>`;
  taskbarEl.addEventListener('click', () => {
    const win = state.windows.get(id);
    if (!win) return;
    if (state.activeId === id && !win.minimized) {
      toggleMinimize(id);
    } else {
      if (win.minimized) toggleMinimize(id);
      focusWindow(id);
    }
  });
  document.getElementById('taskbar-windows').appendChild(taskbarEl);

  state.windows.set(id, { el, taskbarEl, key, minimized: false, maximized: false });
  focusWindow(id);

  // Hook for special windows
  if (key === 'minesweeper') initMinesweeper(el.querySelector('#ms-root'));
}

function closeWindow(id) {
  const win = state.windows.get(id);
  if (!win) return;
  win.el.remove();
  win.taskbarEl.remove();
  state.windows.delete(id);
  if (state.activeId === id) state.activeId = null;
}

function focusWindow(id) {
  const win = state.windows.get(id);
  if (!win) return;
  win.el.style.zIndex = ++state.zCounter;
  for (const [otherId, other] of state.windows) {
    other.el.classList.toggle('inactive', otherId !== id);
    other.taskbarEl.classList.toggle('active', otherId === id);
  }
  state.activeId = id;
}

function toggleMinimize(id) {
  const win = state.windows.get(id);
  if (!win) return;
  win.minimized = !win.minimized;
  win.el.style.display = win.minimized ? 'none' : 'flex';
  win.taskbarEl.classList.toggle('active', !win.minimized);
  if (!win.minimized) focusWindow(id);
}

function toggleMaximize(id) {
  const win = state.windows.get(id);
  if (!win) return;
  win.maximized = !win.maximized;
  win.el.classList.toggle('maximized', win.maximized);
}

function attachDrag(windowEl, handle) {
  let dragging = false;
  let startX, startY, startLeft, startTop;

  handle.addEventListener('mousedown', (e) => {
    if (e.target.closest('.xp-titlebar-btn')) return;
    if (windowEl.classList.contains('maximized')) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    const rect = windowEl.getBoundingClientRect();
    startLeft = rect.left;
    startTop = rect.top;
    document.body.style.cursor = 'grabbing';
    e.preventDefault();
  });

  document.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const newLeft = Math.max(-windowEl.offsetWidth + 80, Math.min(window.innerWidth - 80, startLeft + dx));
    const newTop = Math.max(0, Math.min(window.innerHeight - 60, startTop + dy));
    windowEl.style.left = newLeft + 'px';
    windowEl.style.top = newTop + 'px';
  });

  document.addEventListener('mouseup', () => {
    if (dragging) {
      dragging = false;
      document.body.style.cursor = '';
    }
  });

  // Touch support
  handle.addEventListener('touchstart', (e) => {
    if (e.target.closest('.xp-titlebar-btn')) return;
    if (windowEl.classList.contains('maximized')) return;
    const touch = e.touches[0];
    dragging = true;
    startX = touch.clientX;
    startY = touch.clientY;
    const rect = windowEl.getBoundingClientRect();
    startLeft = rect.left;
    startTop = rect.top;
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    if (!dragging) return;
    const touch = e.touches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    windowEl.style.left = Math.max(0, startLeft + dx) + 'px';
    windowEl.style.top = Math.max(0, startTop + dy) + 'px';
  }, { passive: true });

  document.addEventListener('touchend', () => { dragging = false; });
}

// ===================== Desktop icon handlers =====================
function setupDesktopIcons() {
  document.querySelectorAll('.desktop-icon').forEach(icon => {
    let clickTimer = null;
    icon.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
      icon.classList.add('selected');

      // Single click selects, but on touch / mobile single click should open
      if (clickTimer) {
        clearTimeout(clickTimer);
        clickTimer = null;
        openWindow(icon.dataset.window);
      } else {
        clickTimer = setTimeout(() => { clickTimer = null; }, 350);
      }
    });
    icon.addEventListener('dblclick', () => openWindow(icon.dataset.window));
  });

  // Deselect on desktop click
  document.querySelector('.desktop').addEventListener('click', (e) => {
    if (e.target.classList.contains('desktop') || e.target.classList.contains('desktop-icons')) {
      document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
      closeStartMenu();
    }
  });
}

// ===================== Start menu =====================
function setupStartMenu() {
  const btn = document.getElementById('start-button');
  const menu = document.getElementById('start-menu');

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    menu.classList.toggle('hidden');
    btn.classList.toggle('active');
  });

  menu.addEventListener('click', (e) => {
    const item = e.target.closest('.start-item');
    if (!item) return;
    const link = item.dataset.link;
    if (link === 'github') window.open(GITHUB_URL, '_blank');
    else if (link === 'linkedin') window.open(LINKEDIN_URL, '_blank');
    else if (link === 'email') window.location.href = `mailto:${EMAIL}`;
    else if (item.dataset.window) openWindow(item.dataset.window);
    closeStartMenu();
  });

  document.getElementById('log-off').addEventListener('click', () => {
    for (const id of [...state.windows.keys()]) closeWindow(id);
    closeStartMenu();
  });

  document.getElementById('shut-down').addEventListener('click', () => {
    closeStartMenu();
    document.getElementById('shutdown-overlay').classList.remove('hidden');
  });

  document.getElementById('shutdown-restart').addEventListener('click', () => {
    document.getElementById('shutdown-overlay').classList.add('hidden');
    document.getElementById('desktop').classList.add('hidden');
    const boot = document.getElementById('boot-screen');
    boot.classList.remove('hidden');
    boot.style.animation = 'none';
    boot.style.opacity = '1';
    boot.style.visibility = 'visible';
    setTimeout(() => {
      boot.style.animation = '';
      bootSequence();
    }, 50);
  });
}

function closeStartMenu() {
  document.getElementById('start-menu').classList.add('hidden');
  document.getElementById('start-button').classList.remove('active');
}

// ===================== Clock =====================
function updateClock() {
  const now = new Date();
  let h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  document.getElementById('taskbar-clock').textContent = `${h}:${m} ${ampm}`;
}

// ===================== Boot sequence =====================
function bootSequence() {
  const boot = document.getElementById('boot-screen');
  const desktop = document.getElementById('desktop');
  setTimeout(() => {
    boot.classList.add('hidden');
    desktop.classList.remove('hidden');
  }, 5000);
}

function setupBootSkip() {
  document.getElementById('boot-skip').addEventListener('click', () => {
    document.getElementById('boot-screen').classList.add('hidden');
    document.getElementById('desktop').classList.remove('hidden');
  });
}

// ===================== Quick resume mode =====================
function setupQuickResume() {
  document.getElementById('quick-resume').addEventListener('click', () => {
    openWindow('resume');
    const win = [...state.windows.values()].find(w => w.key === 'resume');
    if (win) toggleMaximize([...state.windows.entries()].find(([_, w]) => w === win)[0]);
  });
}

// ===================== Contact form =====================
window.sendMessage = function(form) {
  const from = form.from.value;
  const subject = encodeURIComponent(form.subject.value);
  const body = encodeURIComponent(form.body.value + '\n\n— Sent from Sanjib XP via ' + from);
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
};

// ===================== Minesweeper (mini) =====================
function initMinesweeper(root) {
  if (!root) return;
  const SIZE = 8;
  const BOMBS = 10;
  const board = [];
  const cells = [];
  let revealed = 0;
  let gameOver = false;

  // Place bombs
  for (let i = 0; i < SIZE * SIZE; i++) board.push({ bomb: false, n: 0, revealed: false, flagged: false });
  let placed = 0;
  while (placed < BOMBS) {
    const i = Math.floor(Math.random() * SIZE * SIZE);
    if (!board[i].bomb) { board[i].bomb = true; placed++; }
  }
  // Compute neighbor counts
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (board[r * SIZE + c].bomb) continue;
      let n = 0;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr * SIZE + nc].bomb) n++;
      }
      board[r * SIZE + c].n = n;
    }
  }

  const header = document.createElement('div');
  header.className = 'minesweeper-header';
  header.innerHTML = `<span>💣 ${BOMBS}</span><span id="ms-face" style="cursor:pointer;">🙂</span><span id="ms-time">000</span>`;
  root.appendChild(header);

  const grid = document.createElement('div');
  grid.className = 'minesweeper-board';
  root.appendChild(grid);

  for (let i = 0; i < SIZE * SIZE; i++) {
    const cell = document.createElement('div');
    cell.className = 'minesweeper-cell';
    cell.addEventListener('click', () => reveal(i));
    cell.addEventListener('contextmenu', (e) => { e.preventDefault(); flag(i); });
    grid.appendChild(cell);
    cells.push(cell);
  }

  document.getElementById('ms-face').addEventListener('click', () => {
    root.innerHTML = '';
    initMinesweeper(root);
  });

  function reveal(i) {
    if (gameOver || board[i].revealed || board[i].flagged) return;
    board[i].revealed = true;
    revealed++;
    cells[i].classList.add('revealed');
    if (board[i].bomb) {
      cells[i].classList.add('bomb');
      cells[i].textContent = '💣';
      document.getElementById('ms-face').textContent = '😵';
      gameOver = true;
      // Reveal all bombs
      board.forEach((b, idx) => { if (b.bomb) { cells[idx].classList.add('revealed', 'bomb'); cells[idx].textContent = '💣'; } });
      return;
    }
    if (board[i].n > 0) {
      cells[i].textContent = board[i].n;
      cells[i].style.color = ['','#0000ff','#008000','#ff0000','#000080','#800000','#008080','#000','#808080'][board[i].n];
    } else {
      // Flood fill
      const r = Math.floor(i / SIZE), c = i % SIZE;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) reveal(nr * SIZE + nc);
      }
    }
    if (revealed === SIZE * SIZE - BOMBS) {
      document.getElementById('ms-face').textContent = '😎';
      gameOver = true;
    }
  }

  function flag(i) {
    if (gameOver || board[i].revealed) return;
    board[i].flagged = !board[i].flagged;
    cells[i].textContent = board[i].flagged ? '🚩' : '';
    cells[i].classList.toggle('flag', board[i].flagged);
  }
}

// ===================== Sticky notes (draggable) =====================
function setupStickyNotes() {
  document.querySelectorAll('[data-sticky]').forEach(note => {
    let dragging = false;
    let startX, startY, startLeft, startTop;
    const baseTransform = getComputedStyle(note).transform;

    const begin = (clientX, clientY) => {
      dragging = true;
      const rect = note.getBoundingClientRect();
      startX = clientX;
      startY = clientY;
      startLeft = rect.left;
      startTop = rect.top;
      note.style.right = 'auto';
      note.style.left = startLeft + 'px';
      note.style.top = startTop + 'px';
      note.style.zIndex = 75;
    };

    const move = (clientX, clientY) => {
      if (!dragging) return;
      note.style.left = Math.max(0, Math.min(window.innerWidth - 40, startLeft + clientX - startX)) + 'px';
      note.style.top = Math.max(0, Math.min(window.innerHeight - 60, startTop + clientY - startY)) + 'px';
    };

    const end = () => { dragging = false; };

    note.addEventListener('mousedown', (e) => { begin(e.clientX, e.clientY); e.preventDefault(); });
    document.addEventListener('mousemove', (e) => move(e.clientX, e.clientY));
    document.addEventListener('mouseup', end);

    note.addEventListener('touchstart', (e) => {
      const t = e.touches[0]; begin(t.clientX, t.clientY);
    }, { passive: true });
    document.addEventListener('touchmove', (e) => {
      const t = e.touches[0]; move(t.clientX, t.clientY);
    }, { passive: true });
    document.addEventListener('touchend', end);
  });
}

// ===================== Init =====================
document.addEventListener('DOMContentLoaded', () => {
  setupBootSkip();
  setupDesktopIcons();
  setupStartMenu();
  setupQuickResume();
  setupStickyNotes();
  updateClock();
  setInterval(updateClock, 30000);
  bootSequence();
});
