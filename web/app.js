const app = document.querySelector("#app");
const toastRoot = document.querySelector("#toast-root");

const icons = {
  mark: '<path d="M12 3 20 7v5c0 5.2-3.3 8.1-8 10-4.7-1.9-8-4.8-8-10V7l8-4Z"/><path d="m8.5 12 2.3 2.3 4.7-5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5m-4 0h8"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  back: '<path d="m15 18-6-6 6-6"/><path d="M20 12H9"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  zap: '<path d="m13 2-3 8h7l-6 12 2-9H6l7-11Z"/>',
  wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.95 16.11a6 6 0 0 1 6.1 0M12 20h.01"/>',
  bulb: '<path d="M9 18h6m-5 4h4m-2-20a7 7 0 0 0-4 12.75c.7.48 1 1.25 1 2.25h6c0-1 .3-1.77 1-2.25A7 7 0 0 0 12 2Z"/>',
  water: '<path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z"/><path d="M9 16a3 3 0 0 0 3 3"/>',
  message: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/>',
  sparkle: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  logout: '<path d="M10 17l5-5-5-5m5 5H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
};
const icon = (name, extra = "") => `<svg class="icon ${extra}" aria-hidden="true" viewBox="0 0 24 24">${icons[name] || icons.sparkle}</svg>`;
const esc = (value = "") => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const fmtDate = (value, short = false) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(+date)) return "—";
  const now = new Date();
  if (short && date.toDateString() === now.toDateString()) return date.toLocaleTimeString([], {hour:"numeric",minute:"2-digit"});
  return date.toLocaleDateString([], {month:"short",day:"numeric"});
};
const timeAgo = value => {
  const minutes = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 60000));
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};
const statusClass = value => String(value || "").toLowerCase().replaceAll(" ", "-");
const statusPill = value => `<span class="status ${statusClass(value)}">${esc(value)}</span>`;
const priorityClass = value => String(value || "").toLowerCase();
const initials = name => (name || "?").split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();

let user = null;
let complaints = [];
let page = "home";
let selectedId = null;
let detail = null;
let filter = "All";
let searchTerm = "";
let editingId = null;
let authMode = "login";
let authMessage = "";
let voiceOpen = false;
let voiceEnabled = false;
let recognition = null;
let wakeUntil = 0;
let speechUntil = 0;
let voiceReportDraft = null;
let assistantName = "Fixie";
try { assistantName = localStorage.getItem("fixcampus_assistant_name") || assistantName; } catch {}
let voiceMessages = [{role:"assistant", text:`Hi! I’m ${assistantName}. Say “Hey ${assistantName}” after you turn on the mic, or type a command below.`}];

async function api(path, options = {}) {
  const response = await fetch(path, {credentials:"same-origin", ...options, headers:{"Content-Type":"application/json", ...(options.headers || {})}});
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || `Request failed (${response.status})`);
  return payload;
}
function toast(message, type = "success") {
  const el = document.createElement("div");
  el.className = `toast ${type === "error" ? "error" : ""}`;
  el.innerHTML = `${icon(type === "error" ? "close" : "check")}<span>${esc(message)}</span>`;
  toastRoot.append(el);
  setTimeout(() => { el.style.opacity = "0"; el.style.transform = "translateY(-6px)"; setTimeout(() => el.remove(), 220); }, 3200);
}
function go(next, opts = {}) {
  page = next;
  if (opts.resetFilter) { filter = "All"; searchTerm = ""; }
  render();
  window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
}
async function loadComplaints(scope = null) {
  if (!user) return;
  const {complaints:rows} = await api("/api/complaints");
  complaints = rows || [];
}
async function refresh({keepPage = true} = {}) {
  const previous = page;
  await loadComplaints();
  if (keepPage) page = previous;
  if (selectedId && page === "detail") await loadDetail(selectedId, false);
  render();
}
async function loadDetail(id, paint = true) {
  selectedId = Number(id);
  const response = await api(`/api/complaints/${selectedId}`);
  detail = response;
  if (paint) { page = "detail"; render(); }
}
async function enterApp(nextPage = "home") {
  await loadComplaints();
  page = nextPage;
  filter = "All";
  searchTerm = "";
  render();
}

function authTemplate() {
  const registering = authMode === "register";
  return `<main class="auth-screen"><section class="auth-layout" aria-label="FixCampus account access">
    <div class="auth-story">
      <a class="brand" href="#" aria-label="FixCampus home"><span class="brand-mark">${icon("mark")}</span><span><span class="brand-name">fixcampus</span><span class="brand-tag">issues into action</span></span></a>
      <div class="auth-story-copy"><span class="eyebrow">A better campus starts here</span><h1>Small issues.<br>Real progress.</h1><p>One clear place to report a problem, follow the fix, and make campus life a little better for everyone.</p></div>
      <div class="auth-feature-list"><span class="auth-feature">${icon("clock")} Follow every update</span><span class="auth-feature">${icon("users")} Raise issues together</span><span class="auth-feature">${icon("shield")} Built for campus</span></div>
      <div class="auth-story-foot">A transparent help desk for everyone on campus.</div>
    </div>
    <div class="auth-form-side"><span class="eyebrow">${registering ? "Join the community" : "Welcome back"}</span><h2>${registering ? "Create your account" : "Sign in to FixCampus"}</h2><p>${registering ? "Start reporting issues and tracking campus fixes." : "Pick up where your campus community left off."}</p>
      <form class="auth-form" id="auth-form" novalidate>${registering ? `<div class="field"><label for="auth-name">Your name</label><input id="auth-name" name="name" autocomplete="name" placeholder="e.g. Aanya Patel" required minlength="2"></div>` : ""}
        <div class="field"><label for="auth-email">Email address</label><input id="auth-email" name="email" type="email" autocomplete="email" placeholder="you@college.edu" required value="${registering ? "" : ""}"></div>
        <div class="field"><label for="auth-password">Password</label><input id="auth-password" name="password" type="password" autocomplete="${registering ? "new-password" : "current-password"}" placeholder="${registering ? "At least 8 characters" : "Enter your password"}" required></div>
        <div class="auth-message" role="alert">${esc(authMessage)}</div>
        <button class="btn btn-primary" type="submit" id="auth-submit">${registering ? "Create account" : "Sign in"} ${icon("arrow")}</button>
      </form>
      <div class="auth-footer">${registering ? "Already have an account?" : "New to FixCampus?"} <button type="button" data-action="toggle-auth">${registering ? "Sign in" : "Create an account"}</button></div>
      <div class="demo-access"><div class="demo-access-title">Jump into a demo</div><div class="demo-buttons"><button class="demo-btn" data-action="demo-login" data-role="student">${icon("book","icon-sm")} Student view</button><button class="demo-btn" data-action="demo-login" data-role="admin">${icon("shield","icon-sm")} Admin view</button></div></div>
    </div>
  </section></main>${voiceWidget()}`;
}

const navFor = role => role === "admin" ? [
  ["home","grid","Overview"],["community","users","Campus feed"],["queue","list","Triage queue"],["insights","chart","Insights"]
] : [
  ["home","grid","Overview"],["report","plus","Report an issue"],["mine","list","My reports"],["community","users","Campus feed"]
];
function shellStart() {
  const nav = navFor(user.role).map(([key, sym, label]) => {
    let count = "";
    if (key === "mine" && complaints.length) { const mine=complaints.filter(c=>Number(c.user_id)===Number(user.id)); count = mine.length ? `<span class="nav-count">${mine.length}</span>` : ""; }
    if (key === "queue") { const n = complaints.filter(c => c.status !== "Resolved").length; if (n) count = `<span class="nav-count">${n}</span>`; }
    return `<button class="nav-item ${page === key ? "active" : ""}" data-page="${key}">${icon(sym)}<span>${label}</span>${count}</button>`;
  }).join("");
  const pageTitle = ({home:"Overview",report:editingId?"Edit report":"New report",mine:"My reports",community:"Campus feed",queue:"Triage queue",insights:"Campus insights",detail:"Complaint details"})[page] || "Overview";
  return `<div class="app-shell fade-in"><aside class="sidebar"><a class="brand" href="#" data-page="home"><span class="brand-mark">${icon("mark")}</span><span><span class="brand-name">fixcampus</span><span class="brand-tag">issues into action</span></span></a>
    <div class="nav-label">Workspace</div><nav class="nav-list" aria-label="Main navigation">${nav}</nav><div class="side-spacer"></div>
    <div class="voice-hint"><div class="voice-hint-head"><span class="voice-orb"></span> Meet ${esc(assistantName)}</div><p>Ask for your reports, find an issue, or move around by voice.</p><button class="link-button" data-action="open-voice">Try voice assistant ${icon("arrow","icon-sm")}</button></div>
    <div class="side-profile"><div class="avatar">${esc(initials(user.name))}</div><div class="profile-meta"><div class="profile-name">${esc(user.name)}</div><div class="profile-role">${esc(user.role)} account</div></div><button class="icon-button" data-action="logout" aria-label="Sign out" title="Sign out">${icon("logout")}</button></div>
  </aside><div class="main-column"><header class="topbar"><div class="crumb">${icon("mark")}<span>FixCampus</span>${icon("chevron")}<span class="crumb-context">${esc(pageTitle)}</span></div><div class="top-actions"><span class="live-chip"><span class="voice-orb"></span> CAMPUS DESK</span><button class="icon-button" data-action="open-voice" aria-label="Open assistant" title="Open ${esc(assistantName)} assistant">${icon("sparkle")}</button></div></header><main class="content">${pageTemplate()}</main></div></div>${voiceWidget()}`;
}
function statCard(label, value, foot, symbol, variant = "") {
  return `<section class="panel stat-card span-3 ${variant}"><div class="stat-top"><span>${esc(label)}</span><span class="stat-icon">${icon(symbol)}</span></div><div class="stat-value" data-count="${Number(value) || 0}">0</div><div class="stat-foot">${foot}</div></section>`;
}
function heroPanel(admin = false) {
  const greeting = admin ? "Keep the campus moving." : "Let’s make campus better.";
  const message = admin ? "You’re the bridge between a reported issue and a real fix. Start with the reports that need attention." : "Spot something that needs attention? Tell us once, then follow every step until it’s sorted.";
  return `<section class="panel hero-panel span-12"><div class="hero-copy"><span class="eyebrow">${admin ? "Operations · active queue" : "Your campus, heard"}</span><h2>${greeting}</h2><p>${message}</p><button class="btn btn-primary" data-page="${admin ? "queue" : "report"}">${admin ? "Open triage queue" : "Report an issue"} ${icon("arrow")}</button></div><div class="hero-art" aria-hidden="true">${icon(admin ? "sparkle" : "mark")}<i class="hero-spark one"></i><i class="hero-spark two"></i></div></section>`;
}
function row(c, options = {}) {
  return `<button class="complaint-row" data-open="${c.id}"><span class="row-main"><i class="row-indicator ${statusClass(c.status)}"></i><span style="min-width:0"><span class="row-title">${esc(c.title)}</span><span class="row-sub">${esc(c.ref)} · ${esc(c.category)} · ${esc(c.location)}</span></span></span><span class="row-meta">${statusPill(c.status)}<span class="row-date">${timeAgo(c.updated_at)}</span></span></button>`;
}
function categoryData(rows) {
  const counts = {};
  rows.forEach(c => counts[c.category] = (counts[c.category] || 0) + 1);
  return Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,5);
}
function categoriesChart(rows) {
  const data = categoryData(rows);
  const max = Math.max(1, ...data.map(item=>item[1]));
  return data.length ? `<div class="category-list">${data.map(([name,count])=>`<div class="category-line"><span class="category-name">${esc(name)}</span><div class="track" aria-label="${esc(name)}: ${count}"><div class="track-fill" style="width:${Math.max(8, count/max*100)}%"></div></div><span class="category-count">${count}</span></div>`).join("")}</div>` : `<div class="empty-state"><strong>No reports yet</strong><p>Category trends will appear when reports come in.</p></div>`;
}
function weeklyBars(rows) {
  const days = [];
  for (let i=6;i>=0;i--) { const d=new Date(); d.setDate(d.getDate()-i); days.push(d); }
  const counts = days.map(day => rows.filter(c=>new Date(c.created_at).toDateString()===day.toDateString()).length);
  const max = Math.max(1,...counts);
  return `<div class="mini-chart" role="img" aria-label="Reports created across the last seven days">${counts.map((count,i)=>`<div class="chart-col" title="${count} report${count===1?"":"s"}"><span class="chart-val">${count}</span><div class="chart-bar" style="height:${Math.max(7,count/max*78)}%;animation-delay:${i*45}ms"></div></div>`).join("")}</div><div class="chart-labels">${days.map(d=>`<span>${d.toLocaleDateString([], {weekday:"short"})}</span>`).join("")}</div>`;
}
function homeTemplate() {
  const admin = user.role === "admin";
  const open = complaints.filter(c=>c.status!=="Resolved").length;
  const pending = complaints.filter(c=>c.status==="Pending").length;
  const resolved = complaints.filter(c=>c.status==="Resolved").length;
  const progress = complaints.filter(c=>c.status==="In Progress").length;
  const recent = complaints.slice(0,4);
  const title = admin ? `Good to see you, ${esc(user.name.split(" ")[0])}.` : `Welcome back, ${esc(user.name.split(" ")[0])}.`;
  const subtitle = "Here’s the latest on issues reported across campus.";
  const reportUrl = admin ? "queue" : "report";
  const homeStats = admin ? [
    statCard("Open issues",open,`${pending} waiting for triage`,"list","warn"),
    statCard("In progress",progress,"Assigned to campus teams","clock","info"),
    statCard("Resolved",resolved,"Closed with an update","check"),
    statCard("Community support",complaints.reduce((n,c)=>n+(c.support_count||0),0),"People standing together","heart","purple"),
  ].join("") : [
    statCard("Campus reports",complaints.length,"Visible to signed-in members","list","info"),
    statCard("In progress",progress,"Campus teams are on it","clock"),
    statCard("Resolved",resolved,"Issues closed out","check"),
    statCard("Waiting in queue",pending,"Updates appear here","sparkle","warn"),
  ].join("");
  const latestTitle = admin ? "Needs your attention" : "Latest campus reports";
  const recentPanel = `<section class="panel panel-pad span-7"><div class="panel-heading"><div><h2>${latestTitle}</h2><p>${admin ? "Urgent and recently updated reports first." : "Every signed-in member can see and follow these issues."}</p></div><button class="section-link" data-page="${admin?"queue":"community"}">See all ${icon("arrow")}</button></div><div class="complaint-list">${recent.length ? recent.map(row).join("") : `<div class="empty-state"><div class="empty-icon">${icon("sparkle")}</div><strong>No reports yet</strong><p>Start with one small issue. We’ll keep you updated.</p><button class="btn btn-primary btn-small" data-page="report">Create first report</button></div>`}</div></section>`;
  const rightPanel = admin ? `<section class="panel panel-pad span-5"><div class="panel-heading"><div><h2>What’s showing up?</h2><p>Most reported categories across campus.</p></div>${icon("chart")}</div>${categoriesChart(complaints)}<div style="height:18px"></div><div class="response-card"><span class="response-number">${resolved}</span><div class="response-copy"><strong>Reports closed out</strong>Each resolution includes a visible follow-up note</div></div></section>` : `<section class="panel panel-pad span-5"><div class="panel-heading"><div><h2>Campus report mix</h2><p>Categories across issues reported by everyone.</p></div><button class="section-link" data-page="community">Explore campus ${icon("arrow")}</button></div>${categoriesChart(complaints)}<div style="height:18px"></div><div class="response-card"><span class="response-number">${complaints.reduce((n,c)=>n+(c.support_count||0),0)}</span><div class="response-copy"><strong>People adding their voice</strong>Explore the campus feed to support related issues</div></div></section>`;
  const chartPanel = `<section class="panel panel-pad span-5"><div class="panel-heading"><div><h2>Campus activity</h2><p>New issues logged in the last seven days.</p></div><span class="panel-label">7 DAYS</span></div>${weeklyBars(complaints)}</section>`;
  return `<div class="page-header"><div><span class="eyebrow">${admin ? "ADMIN CONSOLE" : "STUDENT PORTAL"}</span><h1>${title}</h1><p>${subtitle}</p></div><div class="page-actions"><button class="btn btn-secondary" data-action="open-voice">${icon("mic")} Ask ${esc(assistantName)}</button><button class="btn btn-primary" data-page="${reportUrl}">${admin?"Review reports":"New report"} ${icon("plus")}</button></div></div>
    <div class="dashboard-grid stagger">${heroPanel(admin)}${homeStats}${recentPanel}${rightPanel}${chartPanel}<section class="panel panel-pad span-7"><div class="panel-heading"><div><h2>${admin ? "A clear next step" : "How it gets fixed"}</h2><p>${admin ? "Keep reporters in the loop at every step." : "A simple path from report to resolution."}</p></div>${icon("sparkle")}</div><div class="pulse-list">${admin ? `<div class="pulse-item"><div class="pulse-icon">${icon("zap")}</div><div class="pulse-copy">Start with <strong>${pending} pending</strong> report${pending===1?"":"s"}<span>Set a clear next step so the reporter knows it’s being handled.</span></div><button class="btn btn-secondary btn-small" data-page="queue">Triage ${icon("arrow")}</button></div><div class="pulse-item"><div class="pulse-icon">${icon("message")}</div><div class="pulse-copy">Close the loop with an update<span>Each status change appears in the reporter’s timeline.</span></div></div>` : `<div class="pulse-item"><div class="pulse-icon">${icon("plus")}</div><div class="pulse-copy"><strong>Tell us what happened</strong><span>Choose a category and the place where it needs attention.</span></div></div><div class="pulse-item"><div class="pulse-icon">${icon("clock")}</div><div class="pulse-copy"><strong>Follow each step</strong><span>Your timeline updates as the campus team works on it.</span></div></div>`}</div></section></div>`;
}
function reportTemplate() {
  const old = editingId ? (complaints.find(c=>Number(c.id)===Number(editingId)) || {}) : {};
  return `<div class="page-header"><div><span class="eyebrow">${editingId?"EDIT A REPORT":"TELL US WHAT NEEDS ATTENTION"}</span><h1>${editingId?"Update your report":"Report an issue"}</h1><p>${editingId ? "You can make changes while this report is still pending." : "A few clear details help the right campus team take action."}</p></div><div class="page-actions"><button class="btn btn-secondary" data-page="${editingId?"detail":"home"}" ${editingId?`data-open="${editingId}"`:""}>Cancel</button></div></div>
  <div class="form-layout"><form class="panel form-card" id="complaint-form" data-editing="${editingId||""}"><div class="form-grid">
    <div class="field full"><label for="issue-title">What’s the issue? <span>· required</span></label><input id="issue-title" name="title" maxlength="120" required minlength="4" placeholder="e.g. Wi-Fi drops in the library" value="${esc(old.title||"")}"><span class="field-help">Keep it short and specific. 120 characters max.</span></div>
    <div class="field"><label for="issue-category">Category <span>· required</span></label><select id="issue-category" name="category" required><option value="">Choose a category</option>${["Wi-Fi & IT","Classrooms","Plumbing","Electrical","Cleaning","Library","Accessibility","Safety","Other"].map(c=>`<option ${old.category===c?"selected":""}>${c}</option>`).join("")}</select></div>
    <div class="field"><label for="issue-location">Where is it? <span>· required</span></label><input id="issue-location" name="location" required maxlength="120" placeholder="Building, floor, room…" value="${esc(old.location||"")}"></div>
    <div class="field"><label for="issue-urgency">How urgent is it?</label><select id="issue-urgency" name="urgency"><option ${old.urgency==="Low"?"selected":""}>Low</option><option ${!old.urgency||old.urgency==="Normal"?"selected":""}>Normal</option><option ${old.urgency==="Urgent"?"selected":""}>Urgent</option></select></div>
    <div class="field full"><label for="issue-description">Tell us a little more <span>· required</span></label><textarea id="issue-description" name="description" required minlength="10" maxlength="3000" placeholder="What’s happening? When did you notice it? What would help?">${esc(old.description||"")}</textarea><span class="field-help">Please don’t include private or sensitive information.</span></div>
  </div><div class="form-footer"><div class="form-assist">${icon("shield")} <span>Your report is visible to the campus support team. We’ll add each update to its timeline.</span></div><button class="btn btn-primary" type="submit" id="complaint-submit">${editingId?"Save changes":"Submit report"} ${icon("arrow")}</button></div></form>
  <aside class="panel panel-pad"><span class="eyebrow">A helpful report</span><h2 style="margin:8px 0 5px;font-size:16px;font-weight:500">Clear details help us act faster.</h2><p class="muted" style="margin:0;font-size:10px">No need to overthink it. A good report covers the basics.</p><ul class="guidance-list"><li><span class="check-mark">${icon("check")}</span><span><strong>Say what’s wrong</strong><br>“The light is out” is easier to route than “Problem here.”</span></li><li><span class="check-mark">${icon("pin")}</span><span><strong>Be exact about location</strong><br>Building, floor, room, or nearest landmark.</span></li><li><span class="check-mark">${icon("clock")}</span><span><strong>Set a fair urgency</strong><br>Use Urgent when health, safety, or access is affected.</span></li></ul><div style="height:17px"></div><div class="upload-zone">${icon("sparkle")}<br><strong>Attach evidence later</strong><br>This demo focuses on the report and follow-up workflow.</div></aside></div>`;
}
function visibleComplaints() {
  let rows = [...complaints];
  if (page === "mine") rows = rows.filter(c=>Number(c.user_id)===Number(user.id));
  if (filter !== "All") rows = rows.filter(c=>c.status===filter);
  if (searchTerm.trim()) { const q=searchTerm.toLowerCase(); rows=rows.filter(c=>[c.title,c.ref,c.category,c.location,c.reporter].some(v=>String(v||"").toLowerCase().includes(q))); }
  return rows;
}
function listTemplate(community = false) {
  const rows = visibleComplaints();
  const title = community ? "Campus feed" : "My reports";
  const subtitle = community ? "See what needs attention around campus. Add your voice when others have the same issue." : "Reports you’ve submitted, plus a shared campus-wide view in the Campus feed.";
  return `<div class="page-header"><div><span class="eyebrow">${community?"SHARED CAMPUS ISSUES":"YOUR REPORT HISTORY"}</span><h1>${title}</h1><p>${subtitle}</p></div><div class="page-actions">${community?"":`<button class="btn btn-primary" data-page="report">${icon("plus")} New report</button>`}</div></div>
  <div class="toolbar"><div class="filter-group" role="group" aria-label="Filter complaints by status">${["All","Pending","In Progress","Resolved"].map(v=>`<button class="filter-chip ${filter===v?"active":""}" data-filter="${v}">${v}${v==="All"?` <span>${complaints.length}</span>`:""}</button>`).join("")}</div><label class="search-box">${icon("search")}<span class="sr-only">Search reports</span><input id="search-input" type="search" placeholder="Search by issue or place…" value="${esc(searchTerm)}"></label></div>
  <section class="panel"><div class="table-wrap"><table class="complaint-table"><thead><tr><th>Report</th>${community?"<th>Reported by</th>":""}<th>Status</th><th>Urgency</th>${community?"<th>Community</th>":""}<th>Updated</th><th></th></tr></thead><tbody>${rows.length?rows.map(c=>`<tr><td><button class="table-link" data-open="${c.id}"><div class="table-title">${esc(c.title)}</div><div class="table-sub">${esc(c.ref)} · ${esc(c.category)} · ${esc(c.location)}</div></button></td>${community?`<td>${esc(c.reporter||"Campus member")}</td>`:""}<td>${statusPill(c.status)}</td><td><span class="priority ${priorityClass(c.urgency)}">${esc(c.urgency)}</span></td>${community?`<td><button class="btn btn-secondary btn-small" data-support="${c.id}" aria-label="Support ${esc(c.title)}">${icon("heart","icon-sm")} ${c.support_count||0} support</button></td>`:""}<td class="nowrap">${timeAgo(c.updated_at)}</td><td><button class="icon-button" data-open="${c.id}" aria-label="View ${esc(c.ref)}">${icon("chevron")}</button></td></tr>`).join(""):`<tr><td class="table-empty" colspan="8">${searchTerm?"No reports match that search.":community?"No community reports yet.":"No reports match this filter."}</td></tr>`}</tbody></table></div></section>`;
}
function queueTemplate() {
  const rows = visibleComplaints();
  return `<div class="page-header"><div><span class="eyebrow">ADMIN · INTAKE & FOLLOW-UP</span><h1>Triage queue</h1><p>Prioritize urgent reports and keep the reporter informed.</p></div><div class="page-actions"><button class="btn btn-secondary" data-page="insights">${icon("chart")} View insights</button></div></div>
    <div class="toolbar"><div class="filter-group">${["All","Pending","In Progress","Resolved"].map(v=>`<button class="filter-chip ${filter===v?"active":""}" data-filter="${v}">${v}${v==="All"?` <span>${complaints.length}</span>`:""}</button>`).join("")}</div><label class="search-box">${icon("search")}<span class="sr-only">Search queue</span><input id="search-input" type="search" placeholder="Find an issue, ref, or place…" value="${esc(searchTerm)}"></label></div>
    <section class="panel"><div class="queue-row" style="padding-top:12px;padding-bottom:12px;color:#9db0c3;font:9px 'Fira Code',monospace;text-transform:uppercase;letter-spacing:.1em"><span>Issue & location</span><span>Update status</span><span>Reporter</span></div>${rows.length?rows.map(c=>`<div class="queue-row"><button class="table-link" data-open="${c.id}"><div class="row-main"><i class="row-indicator ${statusClass(c.status)}"></i><span style="min-width:0"><span class="table-title">${esc(c.title)}</span><span class="table-sub">${esc(c.ref)} · ${esc(c.location)} · <span class="priority ${priorityClass(c.urgency)}">${esc(c.urgency)} priority</span></span></span></div></button><select class="queue-select" data-status="${c.id}" aria-label="Change status for ${esc(c.title)}">${["Pending","In Progress","Resolved"].map(s=>`<option ${c.status===s?"selected":""}>${s}</option>`).join("")}</select><div class="queue-assignee"><span class="assignee-dot">${esc(initials(c.reporter||"Campus"))}</span><span>${esc(c.reporter||"Campus member")}</span></div></div>`).join(""):`<div class="empty-state"><strong>No reports in this view</strong><p>Try a different filter or search.</p></div>`}</section>
    <p class="muted" style="font-size:10px;margin:12px 2px">Status changes are added to each report’s public timeline automatically.</p>`;
}
function insightTemplate() {
  const total=complaints.length, open=complaints.filter(c=>c.status!=="Resolved").length, urgent=complaints.filter(c=>c.urgency==="Urgent"&&c.status!=="Resolved").length, resolved=total-open;
  const categories=categoryData(complaints);
  const distribution=[{name:"Pending",value:complaints.filter(c=>c.status==="Pending").length,color:"gold"},{name:"In Progress",value:complaints.filter(c=>c.status==="In Progress").length,color:"blue"},{name:"Resolved",value:resolved,color:""}];
  const max=Math.max(1,...distribution.map(x=>x.value));
  const hotspots=categoryData(complaints).slice(0,3);
  return `<div class="page-header"><div><span class="eyebrow">OPERATIONS · CAMPUS OVERVIEW</span><h1>Campus insights</h1><p>Use report trends to decide where a small intervention can help most.</p></div><div class="page-actions"><span class="live-chip"><span class="voice-orb"></span> DEMO DATA</span></div></div>
    <div class="dashboard-grid stagger">${statCard("All reports",total,"Across the campus demo","list","info")}${statCard("Need follow-up",open,"Pending or in progress","clock","warn")}${statCard("Urgent & open",urgent,"Prioritize health, safety, access","zap")}${statCard("Closed out",resolved,"Resolved reports","check","purple")}
      <section class="panel panel-pad span-7"><div class="panel-heading"><div><h2>Reports by category</h2><p>Find where campus teams see the most demand.</p></div>${icon("chart")}</div>${categoriesChart(complaints)}<div style="height:18px"></div>${weeklyBars(complaints)}</section>
      <section class="panel panel-pad span-5"><div class="panel-heading"><div><h2>Workload by status</h2><p>Current distribution of all reports.</p></div></div><div style="display:grid;gap:18px;padding:8px 0 20px">${distribution.map(x=>`<div><div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:7px;color:#d7e2ec;font-size:11px"><span>${esc(x.name)}</span><strong class="mono">${x.value}</strong></div><div class="track" style="height:9px"><div class="track-fill" style="width:${Math.max(x.value?6:0,x.value/max*100)}%;background:${x.color==="blue"?"linear-gradient(90deg,#50b9cd,#79dbe7)":x.color==="gold"?"linear-gradient(90deg,#dda741,#f6d47c)":"linear-gradient(90deg,#3dbd7b,#7ae9ae)"}"></div></div></div>`).join("")}</div><div class="response-card"><span class="response-number">${urgent}</span><div class="response-copy"><strong>Urgent reports awaiting action</strong>Review these first to reduce risk and disruption.</div></div></section>
      <section class="panel panel-pad span-6"><div class="panel-heading"><div><h2>Campus hotspots</h2><p>Categories with the most open reports.</p></div>${icon("pin")}</div><div class="pulse-list">${hotspots.length?hotspots.map(([name,count],i)=>`<div class="pulse-item"><div class="pulse-icon">${icon(["water","wifi","bulb"][i]||"list")}</div><div class="pulse-copy"><strong>${esc(name)}</strong><span>${count} total report${count===1?"":"s"} · review related issues together</span></div>${i===0?`<span class="priority">TOP</span>`:""}</div>`).join(""):`<div class="empty-state"><strong>Not enough data yet</strong><p>New reports will reveal trends.</p></div>`}</div></section>
      <section class="panel panel-pad span-6"><div class="panel-heading"><div><h2>Reports over time</h2><p>Daily submissions during the last week.</p></div><span class="panel-label">7 DAYS</span></div>${weeklyBars(complaints)}<div style="margin-top:14px" class="insight-banner"><span class="stat-icon">${icon("sparkle")}</span><p><strong>${urgent?`${urgent} urgent report${urgent===1?"":"s"} need attention.`:"No urgent reports are currently open."}</strong><br>Keep status updates specific, kind, and useful for the reporter.</p></div></section>
    </div>`;
}
function detailTemplate() {
  if (!detail?.complaint) return `<div class="skeleton"></div>`;
  const c=detail.complaint, admin=user.role==="admin", owner=Number(c.user_id)===Number(user.id), canEdit=owner&&c.status==="Pending";
  const events=detail.history||[], comments=detail.comments||[];
  const prev=admin?"queue":owner?"mine":"community";
  return `<div class="detail-top"><button class="back-button" data-page="${prev}" aria-label="Go back">${icon("back")}</button><div class="detail-title"><span class="eyebrow">${esc(c.ref)} · ${esc(c.category)}</span><h1>${esc(c.title)}</h1><p>Reported by ${esc(c.reporter||"Campus member")} · ${timeAgo(c.created_at)}</p></div><div class="detail-actions">${canEdit?`<button class="btn btn-secondary btn-small" data-action="edit-report" data-id="${c.id}">${icon("edit")} Edit</button><button class="btn btn-danger btn-small" data-action="delete-report" data-id="${c.id}">${icon("trash")}</button>`:""}</div></div>
  <div class="detail-meta"><div class="meta-cell"><div class="meta-label">Current status</div><div class="meta-value">${statusPill(c.status)}</div></div><div class="meta-cell"><div class="meta-label">Urgency</div><div class="meta-value"><span class="priority ${priorityClass(c.urgency)}">${esc(c.urgency)}</span></div></div><div class="meta-cell"><div class="meta-label">Location</div><div class="meta-value">${icon("pin","icon-sm")} ${esc(c.location)}</div></div><div class="meta-cell"><div class="meta-label">Community support</div><div class="meta-value">${owner?`${icon("heart","icon-sm")} ${c.support_count||0} people support this`:`<button class="btn btn-secondary btn-small" data-support="${c.id}">${icon("heart","icon-sm")} ${c.supported_by_me?"Supported":"I have this too"} · ${c.support_count||0}</button>`}</div></div></div>
  <div class="dashboard-grid"><section class="panel panel-pad span-7"><div class="panel-heading"><div><h2>What happened</h2><p>Details shared with the campus support team.</p></div>${icon("book")}</div><div class="detail-description">${esc(c.description)}</div>${admin?`<div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border)"><label class="field"><span class="panel-label">Update complaint status</span><select class="queue-select" style="max-width:220px;margin-top:6px" data-status="${c.id}">${["Pending","In Progress","Resolved"].map(s=>`<option ${c.status===s?"selected":""}>${s}</option>`).join("")}</select></label></div>`:""}</section>
    <section class="panel panel-pad span-5"><div class="panel-heading"><div><h2>Progress timeline</h2><p>Every update stays visible here.</p></div></div><div class="timeline">${events.map(ev=>`<div class="timeline-item"><div class="timeline-dot">${icon(ev.status==="Resolved"?"check":ev.status==="Pending"?"plus":"clock")}</div><div class="timeline-copy"><strong>${esc(ev.status)}</strong><p>${esc(ev.note)}</p><time>${esc(ev.actor)} · ${fmtDate(ev.created_at,true)}</time></div></div>`).join("")}</div></section>
    <section class="panel panel-pad span-12"><div class="panel-heading"><div><h2>Conversation</h2><p>Keep updates helpful and respectful.</p></div><span class="panel-label">${comments.length} UPDATE${comments.length===1?"":"S"}</span></div><div>${comments.length?comments.map(cm=>`<div class="comment"><div class="avatar">${esc(initials(cm.name))}</div><div class="comment-body"><div class="comment-head">${esc(cm.name)} ${cm.role==="admin"?`<span class="status in-progress">CAMPUS TEAM</span>`:""}<time>${timeAgo(cm.created_at)}</time></div>${esc(cm.body)}</div></div>`).join(""):`<div class="empty-state" style="padding:12px"><strong>No updates yet</strong><p>Start a conversation or share a useful detail.</p></div>`}</div><form class="comment-form" id="comment-form" data-id="${c.id}"><input name="body" maxlength="1200" required placeholder="Write an update…" aria-label="Write an update"><button class="btn btn-primary btn-small" type="submit">Post ${icon("arrow","icon-sm")}</button></form></section>
  </div>`;
}
function pageTemplate() {
  if (page === "home") return homeTemplate();
  if (page === "report") return reportTemplate();
  if (page === "mine") return listTemplate(false);
  if (page === "community") return listTemplate(true);
  if (page === "queue") return queueTemplate();
  if (page === "insights") return insightTemplate();
  if (page === "detail") return detailTemplate();
  return homeTemplate();
}

function voiceWidget() {
  const supported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  const wakePhrase = `Hey ${assistantName}`;
  const state = voiceEnabled ? `Listening for “${wakePhrase}”` : supported ? `Tap mic, then say “${wakePhrase}”` : "Voice input unavailable in this browser";
  return `<aside class="voice-panel" id="voice-panel" ${voiceOpen?"":"hidden"} aria-label="${esc(assistantName)} voice assistant"><div class="voice-head"><div class="voice-head-main"><span class="brand-mark" style="width:31px;height:31px;border-radius:11px">${icon("sparkle")}</span><div><h2>${esc(assistantName)} assistant</h2><p>Voice commands for FixCampus</p></div></div><div class="voice-head-actions"><button class="icon-button" data-action="rename-assistant" aria-label="Change assistant name" title="Change assistant name">${icon("edit")}</button><button class="icon-button" data-action="close-voice" aria-label="Close assistant">${icon("close")}</button></div></div><div class="voice-status" role="status" aria-live="polite">${voiceEnabled?`<strong>● ${esc(state)}</strong>`:esc(state)}</div><p class="voice-privacy-note">Speech is handled by your browser; some browsers may process it online.</p><div class="voice-log" id="voice-log" role="log" aria-live="polite" aria-relevant="additions">${voiceMessages.map(m=>`<div class="voice-message ${m.role==="user"?"user":""}">${esc(m.text)}</div>`).join("")}</div><div class="voice-suggestions">${["Open my reports","How many are pending?","Report an issue"].map(x=>`<button class="voice-suggestion" data-voice-command="${esc(x)}">${esc(x)}</button>`).join("")}</div><form class="voice-input" id="voice-form"><input name="command" placeholder="Type a command…" autocomplete="off" aria-label="Type a command for ${esc(assistantName)}"><button class="btn btn-primary btn-small" type="submit">Send ${icon("arrow","icon-sm")}</button></form></aside><button class="voice-fab ${voiceEnabled?"listening":""}" id="voice-fab" data-action="toggle-voice" aria-label="${voiceEnabled?"Stop listening":"Open " + esc(assistantName) + " voice assistant"}"><span class="mic-icon">${icon(voiceEnabled?"mic":"sparkle")}</span><span class="voice-fab-label">${voiceEnabled?`${esc(assistantName)} is listening`:`Ask ${esc(assistantName)}`}<small>${voiceEnabled?`Say “${esc(wakePhrase)}”`:"Voice · text · quick actions"}</small></span></button><dialog class="rename-dialog" id="rename-dialog"><form id="rename-form"><span class="eyebrow">PERSONALIZE YOUR ASSISTANT</span><h2>Give your assistant a name</h2><p>The wake phrase updates too. For example, “Hey Nova.”</p><label class="field"><span class="sr-only">Assistant name</span><input name="assistantName" id="assistant-name-input" maxlength="20" minlength="2" value="${esc(assistantName)}" required></label><div class="rename-error" id="rename-error" role="alert"></div><div class="rename-actions"><button class="btn btn-secondary" type="button" data-action="cancel-rename">Cancel</button><button class="btn btn-primary" type="submit">Save name ${icon("check")}</button></div></form></dialog>`;
}
function render() {
  app.innerHTML = user ? shellStart() : authTemplate();
  animateCounters();
  scrollVoiceLog();
}
function animateCounters() {
  document.querySelectorAll("[data-count]").forEach(el=>{
    const target=Number(el.dataset.count)||0;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent=target; return; }
    const start=performance.now(), duration=520;
    const tick=now=>{ const p=Math.min(1,(now-start)/duration); el.textContent=Math.round(target*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
}
function scrollVoiceLog() { const log=document.querySelector("#voice-log"); if(log) log.scrollTop=log.scrollHeight; }
function addVoice(role, text) {
  voiceMessages.push({role,text});
  if(voiceMessages.length>12) voiceMessages=voiceMessages.slice(-12);
  const log=document.querySelector("#voice-log");
  if(log) { const msg=document.createElement("div"); msg.className=`voice-message ${role==="user"?"user":""}`; msg.textContent=text; log.append(msg); log.scrollTop=log.scrollHeight; }
}
function say(text) {
  addVoice("assistant",text);
  if("speechSynthesis" in window) {
    speechSynthesis.cancel(); const utterance=new SpeechSynthesisUtterance(text); utterance.rate=1.04; utterance.pitch=1.03; speechUntil=Date.now()+Math.max(1200,text.length*50); utterance.onend=utterance.onerror=()=>{speechUntil=Date.now()+300;}; speechSynthesis.speak(utterance);
  }
}
function openVoice() { voiceOpen=true; render(); document.querySelector("#voice-fab")?.focus({preventScroll:true}); }
function startVoice() {
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  voiceOpen=true;
  if(!Speech) { render(); addVoice("assistant","Voice recognition isn’t available here. You can still type a command in this assistant panel."); toast("Voice recognition isn’t supported by this browser.","error"); return; }
  if(voiceEnabled) { voiceEnabled=false; try{recognition?.stop()}catch{} render(); say("I’ve stopped listening. Tap me when you’re ready again."); return; }
  recognition = new Speech();
  recognition.lang = "en-IN";
  recognition.continuous = true;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => { const firstStart=!voiceEnabled; voiceEnabled=true; render(); if(firstStart) say(`I’m listening. Say ${assistantName}, or Hey ${assistantName}, to wake me up.`); };
  recognition.onresult = event => {
    if(Date.now() < speechUntil) return;
    for(let i=event.resultIndex;i<event.results.length;i++) {
      if(!event.results[i].isFinal) continue;
      const transcript=event.results[i][0].transcript.trim();
      if(!transcript) continue;
      const namePattern=assistantName.trim().split(/\s+/).map(word=>word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("\\s+");
      const wake=new RegExp(`\\b(?:hey\\s+)?${namePattern}\\b`,"i").exec(transcript);
      if(wake) {
        const command=transcript.slice(wake.index+wake[0].length).replace(/^[,\s]+/,"").trim();
        voiceOpen=true;
        addVoice("user",transcript);
        wakeUntil=Date.now()+45000;
        if(command) runCommand(command,{sayInput:false});
        else say(`I’m here. You can ask me to open your reports, find a campus issue, or start a new one.`);
        renderVoicePanelOnly();
      } else if(Date.now()<wakeUntil) {
        addVoice("user",transcript);
        runCommand(transcript,{sayInput:false});
      }
    }
  };
  recognition.onerror = event => {
    if(event.error==="not-allowed"||event.error==="service-not-allowed") { voiceEnabled=false; render(); say("Microphone access is blocked. Allow it in your browser settings, then tap the mic again."); }
    else if(event.error==="audio-capture") { voiceEnabled=false; render(); say("I can’t access a microphone. Check that one is connected, then tap the mic again."); }
    else if(event.error==="network") { voiceEnabled=false; render(); say("Voice recognition lost its connection. Check your connection, then tap the mic to retry. You can also type to me."); }
    else if(event.error!=="no-speech"&&event.error!=="aborted") { voiceEnabled=false; render(); say(`Voice recognition stopped (${event.error}). Tap the mic to try again, or type a command.`); }
  };
  recognition.onend = () => { if(voiceEnabled) setTimeout(()=>{ if(!voiceEnabled)return; try{recognition?.start()}catch{voiceEnabled=false;render();say("Voice recognition stopped. Tap the mic to try again, or type a command.");} },450); };
  try { recognition.start(); }
  catch { voiceEnabled=false; render(); addVoice("assistant",`The mic is already starting. Try saying Hey ${assistantName} in a moment.`); }
  render();
}
function renderVoicePanelOnly() {
  const panel=document.querySelector("#voice-panel");
  const shouldShow=voiceOpen;
  if(!panel) { render(); return; }
  panel.hidden=!shouldShow;
  const log=panel.querySelector("#voice-log");
  if(log) { log.innerHTML=voiceMessages.map(m=>`<div class="voice-message ${m.role==="user"?"user":""}">${esc(m.text)}</div>`).join(""); log.scrollTop=log.scrollHeight; }
}
async function quickLogin(role) {
  try {
    const email=role==="admin"?"admin@fixcampus.demo":"student@fixcampus.demo";
    const result=await api("/api/login",{method:"POST",body:JSON.stringify({email,password:"campus123"})});
    user=result.user; authMessage=""; await enterApp(); return true;
  } catch(error) { toast(error.message,"error"); return false; }
}
function voiceComplaintFields(raw) {
  const description=String(raw||"").trim().replace(/[.!?]+$/g,"");
  const cleaned=description.replace(/^(?:there is|there's|i (?:want to report|need to report|have a complaint about)|please report|the issue is)\s+/i,"").trim();
  const titleSource=cleaned||description;
  const title=(titleSource.charAt(0).toUpperCase()+titleSource.slice(1)).slice(0,120);
  const place=description.match(/\b(?:in|at|near|outside|inside|by|around)\s+(?:the\s+)?([a-z0-9][a-z0-9 .#'-]{1,90}?)(?=[,.!?;]|$)/i);
  const location=place?place[1].trim().replace(/\s+/g," ").slice(0,120):"Campus location not specified";
  const categories=[
    [/wi-?fi|internet|network|projector|computer|printer|login|password/i,"Wi-Fi & IT"],
    [/water|leak|tap|pipe|drain|toilet|washroom|faucet/i,"Plumbing"],
    [/light|electric|power|socket|wire|fan/i,"Electrical"],
    [/clean|garbage|trash|bin|litter|spill/i,"Cleaning"],
    [/library|book|study seat/i,"Library"],
    [/access|wheelchair|ramp|door|lift|elevator/i,"Accessibility"],
    [/class|classroom|room|lecture|projector|air.?condition|\bac\b/i,"Classrooms"],
    [/unsafe|safety|harass|fire|smoke|injur/i,"Safety"],
  ];
  const category=categories.find(([pattern])=>pattern.test(description))?.[1]||"Other";
  const urgency=/urgent|emergency|danger|unsafe|fire|smoke|injur|sparks/i.test(description)?"Urgent":"Normal";
  let detail=description.length>=10?description:`Reported by voice: ${description}`;
  if(title.length<4) return {title:"Campus issue",description:`Reported issue: ${detail}`,category,location,urgency};
  return {title,description:detail.slice(0,3000),category,location,urgency};
}
async function saveVoiceComplaint(raw) {
  const fields=voiceComplaintFields(raw);
  const result=await api("/api/complaints",{method:"POST",body:JSON.stringify(fields)});
  voiceReportDraft=null;
  await loadComplaints();
  await loadDetail(result.id,false);
  page="detail";
  render();
  toast(`Report ${result.ref} added to the campus board.`);
  say(`Done. I registered your report as ${result.ref}, under ${fields.category}. Everyone signed in can see it on the Campus feed.`);
  renderVoicePanelOnly();
}
async function runCommand(raw, options={}) {
  try { return await processCommand(raw,options); }
  catch(error) { voiceReportDraft=null; say(`I couldn’t complete that: ${error.message}. You can try again or use the report form.`); renderVoicePanelOnly(); }
}
async function processCommand(raw, {sayInput=true} = {}) {
  const command=String(raw||"").trim();
  if(!command) return;
  voiceOpen=true;
  wakeUntil=Date.now()+45000;
  if(sayInput) addVoice("user",command);
  const low=command.toLowerCase().replace(/[.!?]+$/g,"").trim();
  if(!user && /sign ?up|create an account|register account/.test(low)) { authMode="register";authMessage="";render();say("The sign-up form is open. Add your name, email, and a password to join the campus board.");renderVoicePanelOnly();return; }
  if(!user && /sign ?in|log ?in/.test(low)) { authMode="login";authMessage="";render();say("The sign-in form is ready.");renderVoicePanelOnly();return; }
  if(!user && /(demo|student view)/.test(low)) { if(await quickLogin("student"))say("You’re in the student dashboard. You can see campus reports shared by everyone who signs in.");renderVoicePanelOnly();return; }
  if(!user && /(admin|staff view)/.test(low)) { if(await quickLogin("admin"))say("You’re in the admin dashboard. The triage queue is ready.");renderVoicePanelOnly();return; }
  if(!user) { say("Please sign in first. You can say ‘open student demo’ or ‘open admin demo’ to explore."); renderVoicePanelOnly(); return; }
  const rename=command.match(/^(?:rename\s+(?:the\s+)?assistant\s+(?:to|as)|change\s+(?:the\s+)?(?:(?:assistant|your)\s+)?name\s+(?:to|as)|call yourself)\s+(.+)$/i);
  if(rename) { const candidate=rename[1].replace(/[^\w\s-]/g,"").trim().replace(/\s+/g," ").slice(0,20);if(candidate.length<2){say("Choose a name with at least two letters.");renderVoicePanelOnly();return;}assistantName=candidate;try{localStorage.setItem("fixcampus_assistant_name",assistantName)}catch{}say(`All set. My name is ${assistantName}. Say ${assistantName}, or Hey ${assistantName}, to wake me up.`);render();return; }
  if(voiceReportDraft) { await saveVoiceComplaint(command);return; }
  const matchFill=low.match(/^(?:fill|set|enter)\s+(title|description|location|category|urgency)\s+(?:to\s+)?(.+)$/i);
  if(matchFill && page==="report") { const field=document.querySelector(`[name="${matchFill[1].toLowerCase()}"]`); if(field){field.value=command.slice(command.toLowerCase().indexOf(matchFill[2].toLowerCase()));field.dispatchEvent(new Event("input",{bubbles:true}));say(`${matchFill[1]} added to the report.`);renderVoicePanelOnly();return;} }
  if(/^(?:open|show|go to|view)?\s*(?:my reports|my complaints|my issues)$/.test(low)) { await loadComplaints();go("mine");say("Here are the reports you submitted. The Campus feed shows everyone’s reports.");renderVoicePanelOnly();return; }
  if(/(?:new report|new complaint|report (?:an? |the )?(?:issue|complain(?:t)?)|create (?:an? |the )?(?:issue|complain(?:t)?|report)|submit (?:an? |the )?(?:issue|complain(?:t)?|report)|register (?:an? |the )?(?:issue|complain(?:t)?)|file (?:an? |the )?(?:issue|complain(?:t)?)|log (?:an? |the )?(?:issue|complain(?:t)?))/.test(low)) {
    editingId=null;go("report");
    const inline=command.match(/(?:report|register|file|log|submit|create)[^.!?]*(?:about|that|because|:|-)\s*(.{8,})$/i);
    if(inline){await saveVoiceComplaint(inline[1]);return;}
    voiceReportDraft={};wakeUntil=Date.now()+120000;say("Okay. What’s the complaint? Tell me what happened, and I’ll add it to the report board.");renderVoicePanelOnly();return;
  }
  if(/(?:campus feed|community|shared issues|all campus reports|campus dashboard|community dashboard)/.test(low)) { await loadComplaints("campus");go("community");say(`Here’s the shared campus feed with ${complaints.length} reports. Everyone signed in can view these issues.`);renderVoicePanelOnly();return; }
  if(user.role==="admin" && /(?:triage|admin queue|queue|pending reports)/.test(low)) { await loadComplaints();go("queue");say(`${complaints.filter(c=>c.status!=="Resolved").length} reports need follow-up. Choose a status to update the timeline.`);renderVoicePanelOnly();return; }
  if(user.role==="admin" && /(?:insights|analytics|report trends)/.test(low)) { await loadComplaints();go("insights");say("Campus insights are open. You can review workload and category trends.");renderVoicePanelOnly();return; }
  if(/(?:dashboard|overview|home)/.test(low)) {
    if(user.role!=="admin"&&/admin|staff|triage|insights|analytics/.test(low)){say("That staff dashboard is only available to campus administrators. I can open your Overview or the shared Campus feed.");renderVoicePanelOnly();return;}
    await loadComplaints();go("home");say(user.role==="admin"?"Your admin overview is open.":"Your dashboard is open with campus-wide reports.");renderVoicePanelOnly();return;
  }
  if(/how many|count|pending|open|resolved|in progress/.test(low)) {
    await loadComplaints(); const status=/resolved/.test(low)?"Resolved":/progress/.test(low)?"In Progress":/pending/.test(low)?"Pending":null; const n=complaints.filter(c=>status?c.status===status:c.status!=="Resolved").length;
    say(`There ${n===1?"is":"are"} ${n} ${status?status.toLowerCase():"open"} report${n===1?"":"s"} across campus.`);renderVoicePanelOnly();return;
  }
  const search=low.match(/^(?:search|find)\s+(.+)$/);
  if(search) { searchTerm=search[1]; await loadComplaints(); go(user.role==="admin"?"queue":"community");setTimeout(()=>{const input=document.querySelector("#search-input");if(input){input.value=searchTerm;input.dispatchEvent(new Event("input",{bubbles:true}));}},0);say(`I’ve searched campus reports for ${search[1]}.`);renderVoicePanelOnly();return; }
  if(/(?:mark|set).*(?:resolved|in progress|pending)/.test(low) && user.role==="admin" && page==="detail" && selectedId) {
    const status=/resolved/.test(low)?"Resolved":/in progress/.test(low)?"In Progress":"Pending";
    await api(`/api/complaints/${selectedId}`,{method:"PATCH",body:JSON.stringify({status})});await refresh();say(`I marked this report ${status}. Its timeline has been updated.`);renderVoicePanelOnly();return;
  }
  if(/(?:submit|send).*(?:report|complaint)/.test(low) && page==="report") { document.querySelector("#complaint-form")?.requestSubmit();say("I’m submitting the report now.");renderVoicePanelOnly();return; }
  if(/help|what can you do|commands/.test(low)) { say("Try: open my reports, open the campus dashboard, report an issue, find Wi-Fi, or ask how many reports are pending. Campus administrators can also open the triage queue and insights.");renderVoicePanelOnly();return; }
  say("I didn’t catch that. Try ‘open the campus dashboard’, ‘report an issue’, ‘find Wi-Fi’, ‘open my reports’, or ask how many are pending.");
  renderVoicePanelOnly();
}

app.addEventListener("click", async event => {
  const pageButton=event.target.closest("[data-page]");
  const openButton=event.target.closest("[data-open]");
  const actionButton=event.target.closest("[data-action]");
  const filterButton=event.target.closest("[data-filter]");
  const supportButton=event.target.closest("[data-support]");
  const voiceCommand=event.target.closest("[data-voice-command]");
  if(pageButton) {
    const next=pageButton.dataset.page;
    if(pageButton.hasAttribute("data-open")) { await loadDetail(pageButton.dataset.open); return; }
    editingId=null;
    if(next==="detail") return;
    if(["mine","community","queue","insights","home"].includes(next)) await loadComplaints(next==="community"?"campus":null);
    go(next,{resetFilter:["mine","community","queue"].includes(next)});
    return;
  }
  if(openButton) { await loadDetail(openButton.dataset.open); return; }
  if(filterButton) { filter=filterButton.dataset.filter; render(); return; }
  if(supportButton) {
    event.stopPropagation();
    try { const result=await api(`/api/complaints/${supportButton.dataset.support}/support`,{method:"POST",body:"{}"}); await loadComplaints(); if(page==="detail") await loadDetail(selectedId,false); render(); toast(result.supported?"You added your support.":"Your support was removed."); }
    catch(error){toast(error.message,"error");} return;
  }
  if(voiceCommand) { runCommand(voiceCommand.dataset.voiceCommand); return; }
  if(!actionButton) return;
  const action=actionButton.dataset.action;
  if(action==="toggle-auth") { authMode=authMode==="login"?"register":"login";authMessage="";render(); }
  if(action==="demo-login") await quickLogin(actionButton.dataset.role);
  if(action==="logout") { try { await api("/api/logout",{method:"POST",body:"{}"}); } catch{} voiceEnabled=false;try{recognition?.stop()}catch{} user=null;complaints=[];detail=null;page="home";render(); }
  if(action==="open-voice") openVoice();
  if(action==="close-voice") { voiceOpen=false;renderVoicePanelOnly(); }
  if(action==="toggle-voice") startVoice();
  if(action==="rename-assistant") { const dialog=document.querySelector("#rename-dialog");if(dialog?.showModal){dialog.showModal();document.querySelector("#assistant-name-input")?.select();} }
  if(action==="cancel-rename") document.querySelector("#rename-dialog")?.close();
  if(action==="edit-report") { editingId=Number(actionButton.dataset.id);go("report"); }
  if(action==="delete-report") { if(!confirm("Delete this pending report? This cannot be undone."))return;try{await api(`/api/complaints/${actionButton.dataset.id}`,{method:"DELETE"});selectedId=null;detail=null;await loadComplaints();go("mine");toast("Report deleted.");}catch(error){toast(error.message,"error");} }
});

app.addEventListener("input", event=>{
  if(event.target.id==="search-input") { searchTerm=event.target.value;const pos=event.target.selectionStart;render();const next=document.querySelector("#search-input");if(next){next.focus();next.setSelectionRange(pos,pos);} }
});
app.addEventListener("change", async event=>{
  const statusSelect=event.target.closest("[data-status]");
  if(!statusSelect)return;
  try { await api(`/api/complaints/${statusSelect.dataset.status}`,{method:"PATCH",body:JSON.stringify({status:statusSelect.value})});await loadComplaints();if(page==="detail")await loadDetail(selectedId,false);render();toast(`Status updated to ${statusSelect.value}.`); }
  catch(error){toast(error.message,"error");}
});
app.addEventListener("submit",async event=>{
  const form=event.target;
  if(form.id==="rename-form") {
    event.preventDefault();
    const candidate=String(new FormData(form).get("assistantName")||"").replace(/[^\w\s-]/g,"").trim().replace(/\s+/g," ").slice(0,20);
    const error=document.querySelector("#rename-error");
    if(candidate.length<2){if(error)error.textContent="Use at least two letters for the assistant name.";return;}
    assistantName=candidate;try{localStorage.setItem("fixcampus_assistant_name",assistantName)}catch{}
    document.querySelector("#rename-dialog")?.close();voiceMessages.push({role:"assistant",text:`You can call me ${assistantName}. My wake phrase is Hey ${assistantName}.`});render();toast(`Assistant renamed to ${assistantName}.`);return;
  }
  if(form.id==="auth-form") {
    event.preventDefault();authMessage="";
    const data=Object.fromEntries(new FormData(form));
    const button=form.querySelector("button[type=submit]");button.disabled=true;button.innerHTML='<span class="auth-spinner"></span> One moment';
    try { const result=await api(authMode==="register"?"/api/register":"/api/login",{method:"POST",body:JSON.stringify(data)});user=result.user;await enterApp(); }
    catch(error){authMessage=error.message;render();}
    return;
  }
  if(form.id==="complaint-form") {
    event.preventDefault();
    if(!form.reportValidity())return;
    const values=Object.fromEntries(new FormData(form));
    const id=form.dataset.editing;
    const button=form.querySelector("button[type=submit]");button.disabled=true;button.innerHTML='<span class="auth-spinner"></span> Saving…';
    try {
      if(id) { await api(`/api/complaints/${id}`,{method:"PATCH",body:JSON.stringify(values)});toast("Your changes are saved.");editingId=null;await loadComplaints();await loadDetail(id,false);page="detail";render(); }
      else { const result=await api("/api/complaints",{method:"POST",body:JSON.stringify(values)});toast(`Report ${result.ref} submitted.`);await loadComplaints();await loadDetail(result.id,false);page="detail";render(); }
    } catch(error){button.disabled=false;button.innerHTML=`${id?"Save changes":"Submit report"} ${icon("arrow")}`;toast(error.message,"error");}
    return;
  }
  if(form.id==="comment-form") {
    event.preventDefault();const values=Object.fromEntries(new FormData(form));
    try{await api(`/api/complaints/${form.dataset.id}/comments`,{method:"POST",body:JSON.stringify(values)});await loadDetail(selectedId,false);await loadComplaints();render();toast("Update posted.");}catch(error){toast(error.message,"error");}return;
  }
  if(form.id==="voice-form") { event.preventDefault();const input=form.elements.command;const command=input.value;input.value="";await runCommand(command); }
});

document.addEventListener("keydown",event=>{
  if(event.key==="Escape" && voiceOpen) { voiceOpen=false;renderVoicePanelOnly(); }
  if((event.metaKey||event.ctrlKey) && event.key.toLowerCase()==="k" && user) { event.preventDefault();openVoice();document.querySelector("#voice-panel input")?.focus(); }
});

async function boot() {
  try { const result=await api("/api/session");user=result.user;if(user) { await loadComplaints();render(); } else render(); }
  catch { render(); }
}
boot();
