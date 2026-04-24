import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'arcade_state_v3';

const LOCATIONS = [
  'Open Space',
  'Tutorial Room 1', 'Tutorial Room 2', 'Tutorial Room 3',
  'Lab 5', 'Lab 6', 'Lab 7', 'Lab 8',
  'Amphi 3', 'Amphi 4',
];

const DEFAULT_STATE = {
  dashboardCode: 'ARCADE2026',
  popup: { active: false, message: '' },
  activeDay: 1,
  games: [
    // DAY 1
    { id: 1, day: 1, name: 'Faces Game', location: 'Open Space', startTime: '16:10', duration: 15, status: 'upcoming', members: 2, notes: '3 rounds, 1 min each. Bell on table.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 2, day: 1, name: 'Laser Maze', location: 'Tutorial Room 1', startTime: '16:15', duration: 30, status: 'upcoming', members: 1, notes: '2 players per round. 6 rounds total.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 3, day: 1, name: 'Zombie Chase', location: 'Open Space', startTime: '16:20', duration: 20, status: 'upcoming', members: 12, notes: '12 players. 2 infected zombies (organizers).', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 4, day: 1, name: 'Numbers Game', location: 'Open Space', startTime: '16:40', duration: 20, status: 'upcoming', members: 12, notes: 'All teams at once. Elimination-based.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 5, day: 1, name: 'Memory Game', location: 'Tutorial Room 1', startTime: '17:00', duration: 60, status: 'upcoming', members: 1, notes: '2 min max per player. Classic card matching.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 6, day: 1, name: '4 in a Row', location: 'Tutorial Room 1', startTime: '17:00', duration: 40, status: 'upcoming', members: 1, notes: '1 player per team. Head-to-head.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 7, day: 1, name: 'Triple Balance Game', location: 'Open Space', startTime: '18:30', duration: 60, status: 'upcoming', members: 3, notes: '3 players per team. String + object path.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 8, day: 1, name: 'Guess the Color', location: 'Open Space', startTime: '19:00', duration: 40, status: 'upcoming', members: 1, notes: 'iPad required. 1 player per team.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 9, day: 1, name: 'Catch Me If You Can', location: 'Tutorial Room 1', startTime: '19:45', duration: 45, status: 'upcoming', members: 2, notes: 'Escape Room. 2 players per team. 4 teams per round.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    
    // DAY 2
    { id: 10, day: 2, name: 'Video Game', location: 'Lab 8', startTime: '10:00', duration: 45, status: 'upcoming', members: 1, notes: 'Tournament format.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 11, day: 2, name: 'Chess', location: 'Tutorial Room 1', startTime: '10:00', duration: 45, status: 'upcoming', members: 1, notes: '3 rounds. 10 min per round.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 12, day: 2, name: 'Letters Game', location: 'Tutorial Room 2', startTime: '10:05', duration: 10, status: 'upcoming', members: 1, notes: '5 min play. Initials sentence guessing.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 13, day: 2, name: 'Invisible Maze', location: 'Tutorial Room 3', startTime: '10:30', duration: 60, status: 'upcoming', members: 1, notes: '3 min max per player. Floor path.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 14, day: 2, name: 'Pixels', location: 'Tutorial Room 2', startTime: '11:00', duration: 10, status: 'upcoming', members: 1, notes: '3 shapes + 9 pieces. Answer in envelope.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 15, day: 2, name: 'Cross Sums', location: 'Tutorial Room 2', startTime: '11:30', duration: 15, status: 'upcoming', members: 1, notes: '10 min puzzle. No phones allowed.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 16, day: 2, name: 'Colored Cups', location: 'Tutorial Room 1', startTime: '11:45', duration: 75, status: 'upcoming', members: 2, notes: '2 players per team. 3 min play, 3 min delay.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 17, day: 2, name: 'Password Game', location: 'Tutorial Room 3', startTime: '14:00', duration: 60, status: 'upcoming', members: 2, notes: '2 players per team. 2 min play per team.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 18, day: 2, name: 'Number Rush', location: 'Tutorial Room 2', startTime: '14:00', duration: 60, status: 'upcoming', members: 1, notes: '2 min per participant. Fast calculations.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
    { id: 19, day: 2, name: 'Constraining Pitch', location: 'Amphi 4', startTime: '15:00', duration: 60, status: 'upcoming', members: 1, notes: 'Pitching competition.', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 },
  ]
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body,#root{width:100%;height:100%;overflow:hidden}

:root{
  --red: #E8000E;
  --red-dim: rgba(232,0,14,0.2);
  --red-glow: rgba(232,0,14,0.5);
  --bg: #06010A;
  --surface: rgba(255,255,255,0.04);
  --surface-hover: rgba(255,255,255,0.07);
  --border: rgba(255,255,255,0.09);
  --border-red: rgba(232,0,14,0.35);
  --text: #FFFFFF;
  --muted: #71717A;
  --muted2: #52525B;
}

::-webkit-scrollbar{width:6px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:var(--red);border-radius:99px}

.app{
  width:100vw;height:100vh;overflow:hidden;
  background:var(--bg);color:var(--text);
  font-family:'Inter',sans-serif;
  position:relative;
}
/* rich layered background */
.app::before{
  content:'';position:fixed;inset:0;pointer-events:none;
  background:
    radial-gradient(ellipse 60% 50% at 100% 0%,   rgba(180,0,10,0.18) 0%, transparent 70%),
    radial-gradient(ellipse 50% 60% at 0%   100%,  rgba(120,0,6,0.22) 0%, transparent 70%),
    radial-gradient(ellipse 40% 30% at 50%  50%,   rgba(80,0,4,0.10) 0%, transparent 100%);
  z-index:0;
}
.app::after{
  content:'';position:fixed;inset:0;pointer-events:none;z-index:1;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");
}

/* ─── ARCADE LOGO ─── */
.arcade-logo{display:inline-flex;flex-direction:column;gap:2px}
.arcade-logo-main{
  font-family:'Anton',sans-serif;
  font-size:var(--logo-size,90px);
  line-height:0.9;
  letter-spacing:3px;
  background:linear-gradient(160deg,#fff 30%,var(--red) 80%,#500003 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 0 30px rgba(232,0,14,0.55));
}
.arcade-logo-sub{
  font-family:'Inter',sans-serif;font-weight:600;
  font-size:var(--logo-sub,11px);
  letter-spacing:6px;color:var(--muted);text-transform:uppercase;
}

/* ─── TV DISPLAY ─── */
.tv-root{
  display:flex;flex-direction:column;height:100vh;
  position:relative;z-index:10;
  overflow:hidden;
}
.tv-nav{
  display:flex;justify-content:space-between;align-items:center;
  padding:28px 60px;flex-shrink:0;
  border-bottom:1px solid var(--border);
  background:linear-gradient(to bottom,rgba(0,0,0,0.7),transparent);
}
.tv-clock{
  font-family:'Share Tech Mono',monospace;
  font-size:58px;letter-spacing:2px;
  color:var(--text);
  text-shadow:0 0 30px rgba(232,0,14,0.7),0 0 10px rgba(232,0,14,0.4);
}

/* Broadcast strip – inline card style */
.broadcast-strip{
  margin:0 60px 0;flex-shrink:0;
  background:rgba(255,255,255,0.04);
  border:1px solid var(--border-red);
  border-radius:14px;
  padding:16px 28px;
  display:flex;align-items:center;gap:16px;
  animation:stripIn .4s cubic-bezier(.16,1,.3,1);
  backdrop-filter:blur(10px);
  margin-top:20px;
}
@keyframes stripIn{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
.broadcast-pill{
  background:var(--red);border-radius:99px;
  padding:4px 12px;font-size:11px;font-weight:700;
  letter-spacing:2px;text-transform:uppercase;flex-shrink:0;
}
.broadcast-msg{font-size:18px;font-weight:500;color:var(--text)}

/* Game cards area */
.tv-cards-area{
  flex:1;display:flex;align-items:center;justify-content:center;
  gap:48px;padding:32px 60px;
  perspective:2000px;overflow:hidden;
}

@keyframes cardFloat{
  0%,100%{transform:translate3d(0,0,0) rotateX(5deg) rotateY(-8deg) scale(1)}
  33%{transform:translate3d(0,-15px,40px) rotateX(-2deg) rotateY(4deg) scale(1.02)}
  66%{transform:translate3d(0,-8px,20px) rotateX(3deg) rotateY(6deg) scale(1.01)}
}
@keyframes cardIn{
  from{opacity:0;transform:translate3d(0,120px,-400px) rotateX(60deg);filter:blur(15px)}
  to{opacity:1;transform:translate3d(0,0,0) rotateX(5deg) rotateY(-8deg);filter:blur(0)}
}
@keyframes shimmer{
  0%{transform:translateX(-100%) skewX(-30deg)}
  100%{transform:translateX(500%) skewX(-30deg)}
}
@keyframes pulseDot{0%,100%{opacity:1;box-shadow:0 0 0 0 var(--red-glow)}50%{opacity:0.4;box-shadow:0 0 0 12px rgba(232,0,14,0)}}
@keyframes spotlight{0%,100%{opacity:0.3;transform:scale(1)}50%{opacity:0.6;transform:scale(1.2)}}

.game-card{
  flex:1;max-width:440px;min-width:320px;
  padding:48px 40px;
  border-radius:32px;
  background:linear-gradient(165deg,rgba(255,255,255,0.08) 0%,rgba(255,255,255,0.02) 100%);
  border:1px solid rgba(255,255,255,0.12);
  box-shadow:0 40px 80px rgba(0,0,0,0.7),inset 0 1px 1px rgba(255,255,255,0.1);
  transform-style:preserve-3d;
  animation:cardIn 1.2s cubic-bezier(.16,1,.3,1) both;
  position:relative;overflow:hidden;
  display:flex;flex-direction:column;gap:20px;
  backdrop-filter:blur(30px);
}
.game-card:nth-child(1){animation-delay:.1s}
.game-card:nth-child(2){animation-delay:.3s}
.game-card:nth-child(3){animation-delay:.5s}

.game-card.is-active{
  border-color:var(--red);
  box-shadow:0 40px 90px rgba(0,0,0,0.8),0 0 60px rgba(232,0,14,0.2),inset 0 0 30px rgba(232,0,14,0.05);
  animation:cardIn 1.2s cubic-bezier(.16,1,.3,1) both, cardFloat 10s ease-in-out infinite;
}
.game-card.is-active:nth-child(2){animation-delay:.3s, 4s}
.game-card.is-active:nth-child(3){animation-delay:.5s, 7s}

/* Spotlight glow behind active cards */
.game-card.is-active::before{
  content:'';position:absolute;top:50%;left:50%;width:140%;height:140%;
  background:radial-gradient(circle,rgba(232,0,14,0.15) 0%,transparent 70%);
  transform:translate(-50%,-50%) translateZ(-100px);
  animation:spotlight 6s ease-in-out infinite;pointer-events:none;z-index:-1;
}

/* Shimmer glide on active cards */
.game-card.is-active::after{
  content:'';position:absolute;top:0;left:0;height:100%;width:60%;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,0.06),transparent);
  animation:shimmer 6s ease-in-out infinite;pointer-events:none;
}

.card-header{
  display:flex;flex-direction:column;gap:14px;
}
.card-title{
  font-family:'Anton',sans-serif;
  font-size:60px;line-height:0.95;letter-spacing:2px;
  color:var(--text);
  text-shadow:0 4px 12px rgba(0,0,0,0.5);
  transform:translateZ(30px);
}
.card-badge{
  display:inline-flex;align-items:center;gap:10px;align-self:flex-start;
  padding:8px 20px;border-radius:99px;
  font-size:12px;font-weight:800;letter-spacing:3px;text-transform:uppercase;
  transform:translateZ(20px);
}
.card-badge.active{background:rgba(232,0,14,0.2);color:var(--red);border:1px solid var(--red)}
.card-badge.active .pulse-dot{
  width:9px;height:9px;border-radius:50%;background:var(--red);
  animation:pulseDot 1.4s ease-in-out infinite;
}
.card-badge.upcoming{background:rgba(255,255,255,0.08);color:var(--muted);border:1px solid var(--border)}

.card-divider{height:1px;background:rgba(255,255,255,0.1);margin:8px 0;transform:translateZ(10px)}
.card-row{display:flex;justify-content:space-between;align-items:center;padding:6px 0;font-size:18px;transform:translateZ(15px)}
.card-row-label{color:var(--muted);font-weight:500}
.card-row-val{font-weight:700;color:var(--text)}
.card-notes{margin-top:12px;font-size:15px;font-style:italic;color:var(--muted);line-height:1.6;transform:translateZ(10px)}

.no-signal{
  font-family:'Anton',sans-serif;font-size:120px;letter-spacing:10px;
  color:var(--red);text-align:center;
  text-shadow:0 0 60px rgba(232,0,14,0.8),0 0 20px rgba(232,0,14,0.5);
  animation:pulseDot 2s infinite;
}

/* Corner dash-btn – always visible in nav */
.nav-dash-btn{
  padding:10px 22px;border-radius:10px;font-family:'Inter',sans-serif;font-weight:600;font-size:14px;
  background:rgba(255,255,255,0.06);border:1px solid var(--border);color:var(--muted);
  cursor:pointer;transition:all .2s;letter-spacing:.5px;
}
.nav-dash-btn:hover{background:rgba(255,255,255,0.11);color:var(--text);border-color:rgba(255,255,255,0.2)}

/* ─── DASHBOARD ─── */
.dash{
  display:flex;height:100vh;position:relative;z-index:10;overflow:hidden;
}

/* Sidebar */
.dash-sidebar{
  width:260px;flex-shrink:0;
  background:rgba(0,0,0,0.5);
  border-right:1px solid var(--border);
  display:flex;flex-direction:column;
  padding:32px 24px;gap:24px;
  backdrop-filter:blur(20px);
}
.sidebar-section-label{
  font-size:10px;font-weight:700;letter-spacing:3px;color:var(--muted2);text-transform:uppercase;
}
.sidebar-btn{
  width:100%;padding:12px 16px;border-radius:8px;
  font-size:14px;font-weight:600;text-align:left;
  background:transparent;border:1px solid transparent;
  color:var(--muted);cursor:pointer;transition:all .2s;
  display:flex;align-items:center;gap:12px;
}
.sidebar-btn.active{
  background:rgba(232,0,14,0.1);border-color:rgba(232,0,14,0.2);color:var(--red);
}
.sidebar-btn:hover:not(.active){
  background:rgba(255,255,255,0.05);color:var(--text);
}

/* Main content */
.dash-main{flex:1;overflow-y:auto;padding:48px 64px;position:relative}
.dash-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:48px}
.dash-title{font-family:'Anton',sans-serif;font-size:42px;letter-spacing:1px}

/* Stats */
.stat-row{display:flex;gap:24px;margin-bottom:40px}
.stat-card{
  flex:1;padding:24px;border-radius:16px;
  background:rgba(255,255,255,0.02);border:1px solid var(--border);
}
.stat-val{font-family:'Share Tech Mono',monospace;font-size:32px;color:var(--red)}
.stat-lbl{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:1px;margin-top:4px}

/* Emergency card */
.emergency-panel{
  background:rgba(232,0,14,0.05);
  border:1px solid rgba(232,0,14,0.2);
  border-radius:16px;padding:24px;margin-bottom:40px;
}
.field-group{display:flex;gap:16px;margin-top:16px}

/* List */
.admin-card{
  background:rgba(255,255,255,0.02);
  border:1px solid var(--border);
  border-radius:16px;padding:32px;margin-bottom:24px;
  transition:all .3s;
}
.admin-card.on-air{border-color:rgba(232,0,14,0.3);background:rgba(232,0,14,0.02)}
.admin-card-header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px}

/* Inputs */
.field-label{font-size:11px;font-weight:700;color:var(--muted2);text-transform:uppercase;letter-spacing:1px;margin-bottom:8px}
.field-input{
  background:rgba(0,0,0,0.3);border:1px solid var(--border);
  padding:10px 14px;border-radius:8px;color:#fff;width:100%;outline:none;
}
.field-input:focus{border-color:var(--red)}

.btn-primary{background:var(--red);color:#fff;padding:12px 24px;border-radius:8px;font-weight:700;border:none;cursor:pointer}
.btn-primary:hover{opacity:.9}
.btn-outline{background:transparent;border:1px solid var(--border);color:var(--muted);padding:10px 20px;border-radius:8px;cursor:pointer}
.btn-outline:hover{background:rgba(255,255,255,0.05);color:#fff}

/* Toggle */
.toggle-wrap{display:flex;align-items:center;gap:12px;cursor:pointer}
.toggle-bg{width:48px;height:24px;border-radius:99px;position:relative;background:#333;transition:.2s}
.toggle-bg.on{background:var(--red)}
.toggle-knob{width:18px;height:18px;background:#fff;border-radius:50%;position:absolute;top:3px;left:3px;transition:.2s}
.toggle-bg.on .toggle-knob{left:27px}

.schedule-table{width:100%;border-collapse:collapse;margin-top:24px;background:rgba(255,255,255,0.01);border-radius:16px;overflow:hidden}
.schedule-table th{text-align:left;padding:20px;color:var(--muted2);font-size:10px;text-transform:uppercase;letter-spacing:2px;border-bottom:1px solid var(--border)}
.schedule-table td{padding:20px;border-bottom:1px solid var(--border);font-size:15px;font-weight:500}
.schedule-row{transition:all .2s}
.schedule-row:hover{background:rgba(255,255,255,0.03)}
.schedule-row.is-active{background:rgba(232,0,14,0.05);color:var(--red)}
.status-pill{padding:4px 10px;border-radius:6px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1px}
.status-pill.upcoming{background:rgba(255,255,255,0.08);color:var(--muted)}
.status-pill.active{background:var(--red);color:#fff}
.status-pill.done{background:#222;color:var(--muted2)}

.sector-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:24px;margin-top:24px}
.sector-card{background:rgba(255,255,255,0.02);border:1px solid var(--border);border-radius:16px;padding:24px;position:relative;overflow:hidden}
.sector-card.occupied{border-color:var(--red-glow);background:rgba(232,0,14,0.02)}
.sector-name{font-family:'Anton',sans-serif;font-size:20px;letter-spacing:1px;margin-bottom:12px}
.sector-status{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1px;display:flex;align-items:center;gap:6px}
.sector-status.free{color:var(--muted2)}
.sector-status.busy{color:var(--red)}
`;

const Logo = ({ size = 90, sub = 12 }) => (
  <div className="arcade-logo" style={{ '--logo-size': size + 'px', '--logo-sub': sub + 'px' }}>
    <div className="arcade-logo-main">ARCADE!</div>
    <div className="arcade-logo-sub">Skill &amp; Tell Club</div>
  </div>
);

export default function ArcadeApp() {
  const [state, setState] = useState(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      if (s) { 
        const p = JSON.parse(s); 
        const mergedGames = (p.games || DEFAULT_STATE.games).map(g => ({
          ...DEFAULT_STATE.games.find(dg => dg.id === g.id),
          ...g,
          broadcastOffset: g.broadcastOffset ?? 5,
          broadcastBuffer: g.broadcastBuffer ?? 2
        }));
        return { ...DEFAULT_STATE, ...p, games: mergedGames }; 
      }
    } catch { }
    return DEFAULT_STATE;
  });
  const [view, setView] = useState('display');
  const [clock, setClock] = useState('');
  const [popupInput, setPopupInput] = useState('');

  // Auto-status logic — runs immediately on load and every 30 seconds
  useEffect(() => {
    const check = () => {
      const now = new Date();
      const currentDay = now.getDate() === 24 ? 1 : (now.getDate() === 25 ? 2 : null);
      if (!currentDay) return;

      setState(p => {
        let changed = false;
        let newState = { ...p };

        if (p.activeDay !== currentDay) {
          newState.activeDay = currentDay;
          changed = true;
        }

        const newGames = p.games.map(g => {
          if (g.day !== currentDay) return g;

          const [h, m] = g.startTime.split(':').map(Number);
          const startMinutes = h * 60 + m;
          const endMinutes = startMinutes + g.duration;
          const currentMinutes = now.getHours() * 60 + now.getMinutes();
          const autoShowMin = startMinutes - (g.broadcastOffset ?? 5);
          const autoHideMin = endMinutes + (g.broadcastBuffer ?? 2);

          // Compute new status
          let newStatus;
          if (currentMinutes >= endMinutes) newStatus = 'done';
          else if (currentMinutes >= startMinutes) newStatus = 'active';
          else newStatus = 'upcoming';

          // Compute new display state using newStatus (not stale g.status)
          let newShow = g.showOnDisplay;
          if (currentMinutes >= autoHideMin && newStatus === 'done') {
            newShow = false; // auto-remove after game ends + buffer
          } else if (currentMinutes >= autoShowMin && newStatus !== 'done') {
            newShow = true;  // auto-show when within broadcast window
          } else if (currentMinutes < autoShowMin) {
            newShow = false; // not yet time to show
          }

          if (newStatus !== g.status || newShow !== g.showOnDisplay) {
            changed = true;
            return { ...g, status: newStatus, showOnDisplay: newShow };
          }
          return g;
        });
        
        if (changed) {
          newState.games = newGames;
          return newState;
        }
        return p;
      });
    };

    check(); // run immediately on page load
    const timer = setInterval(check, 1000); // re-check every 1 second for instant updates
    return () => clearInterval(timer);
  }, []);

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }, [state]);
  useEffect(() => {
    const sync = e => { if (e.key === STORAGE_KEY && e.newValue) try { setState(p => ({ ...p, ...JSON.parse(e.newValue) })); } catch { } };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  useEffect(() => {
    const t = () => setClock(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    t(); const id = setInterval(t, 1000); return () => clearInterval(id);
  }, []);

  const upd = useCallback((id, patch) => setState(p => ({ ...p, games: p.games.map(g => g.id === id ? { ...g, ...patch } : g) })), []);
  const del = (id) => setState(p => ({ ...p, games: p.games.filter(g => g.id !== id) }));
  const add = () => {
    const newId = Math.max(0, ...state.games.map(g => g.id)) + 1;
    const newGame = { id: newId, day: state.activeDay, name: 'New Asset', location: 'Hall A', startTime: '12:00', duration: 30, status: 'upcoming', members: 1, notes: '', showOnDisplay: false, broadcastOffset: 5, broadcastBuffer: 2 };
    setState(p => ({ ...p, games: [...p.games, newGame] }));
  };
  const reset = () => { if (confirm('Reset all games and timings to factory defaults?')) setState(DEFAULT_STATE); };
  const displayGames = state.games.filter(g => g.showOnDisplay).slice(0, 3);
  const onAirCount = state.games.filter(g => g.showOnDisplay).length;

  const toggleTV = (id, on) => {
    if (!on && onAirCount >= 3) { alert('Max 3 games permitted on display.'); return; }
    upd(id, { showOnDisplay: !on });
  };

  if (view === 'display') return (
    <div className="app">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="tv-root">
        <nav className="tv-nav">
          <Logo size={85} sub={11} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div className="card-badge active" style={{ fontSize: '14px', padding: '10px 24px' }}>
              DAY {state.activeDay} — {state.activeDay === 1 ? 'Friday' : 'Saturday'}
            </div>
            <div className="tv-clock">{clock}</div>
          </div>
          <button className="nav-dash-btn" onClick={() => setView('dashboard')}>Dashboard &rarr;</button>
        </nav>

        {state.popup.active && (
          <div className="broadcast-strip">
            <div className="broadcast-pill">Emergency Broadcast</div>
            <div className="broadcast-msg">{state.popup.message}</div>
          </div>
        )}

        <div className="tv-cards-area">
          {displayGames.filter(g => g.day === state.activeDay).length > 0 ? displayGames.filter(g => g.day === state.activeDay).map(g => (
            <div key={g.id} className={'game-card' + (g.status === 'active' ? ' is-active' : '')}>
              <div className="card-top-bar" />
              <div className="card-header">
                <div className="card-title">{g.name}</div>
                <div className={'card-badge ' + g.status}>
                  {g.status === 'active' && <div className="pulse-dot" />}
                  {g.status}
                </div>
              </div>
              <div className="card-notes" style={{ padding: '0 40px', fontSize: '16px', color: 'var(--muted)', fontStyle: 'italic' }}>
                {g.notes && `"${g.notes}"`}
              </div>
              <div className="card-body" style={{ padding: '40px' }}>
                <div className="card-divider" />
                <div className="card-row"><span className="card-row-label">Location</span><span className="card-row-val">{g.location}</span></div>
                <div className="card-row"><span className="card-row-label">Time</span><span className="card-row-val">{g.startTime}</span></div>
                <div className="card-row"><span className="card-row-label">Duration</span><span className="card-row-val">{g.duration}m</span></div>
                <div className="card-row"><span className="card-row-label">Members</span><span className="card-row-val">{g.members}</span></div>
              </div>
            </div>
          )) : <div className="no-signal">SEND HELP</div>}
        </div>
      </div>
    </div>
  );

  return (
    <div className="app">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="dash">
        <aside className="dash-sidebar">
          <Logo size={54} sub={10} />
          <div style={{ flex: 1, marginTop: '12px' }}>
            <div className="sidebar-section-label">Operations</div>
            <button className={`sidebar-btn ${view === 'dashboard' ? 'active' : ''}`} onClick={() => setView('dashboard')}>Live Feed Control</button>
            <button className={`sidebar-btn ${view === 'schedule' ? 'active' : ''}`} onClick={() => setView('schedule')}>Event Schedule</button>
            <button className={`sidebar-btn ${view === 'sectors' ? 'active' : ''}`} onClick={() => setView('sectors')}>Sector Monitoring</button>
            
            <div className="sidebar-section-label" style={{ marginTop: '24px' }}>Event Days</div>
            <button className={`sidebar-btn ${state.activeDay === 1 ? 'active' : ''}`} onClick={() => setState(p => ({ ...p, activeDay: 1 }))}>Day 1 (Fri)</button>
            <button className={`sidebar-btn ${state.activeDay === 2 ? 'active' : ''}`} onClick={() => setState(p => ({ ...p, activeDay: 2 }))}>Day 2 (Sat)</button>

            <button className="sidebar-btn" style={{ marginTop: '24px' }} onClick={() => setView('display')}>View TV Display</button>
          </div>
          <button className="btn-outline" style={{ width: '100%' }} onClick={() => setView('display')}>Logout Terminal</button>
        </aside>

        <main className="dash-main">
          <header className="dash-header">
            <h1 className="dash-title">{view === 'dashboard' ? 'Command Center' : 'Event Schedule'}</h1>
            <div style={{ textAlign: 'right' }}>
              <div className="tv-clock" style={{ fontSize: '32px' }}>{clock}</div>
              <div className="field-label" style={{ marginTop: '4px' }}>Day {state.activeDay} Operations</div>
            </div>
          </header>

          <section className="emergency-panel">
            <div className="sidebar-section-label" style={{ color: 'var(--red)' }}>Communications</div>
            <div className="field-group">
              <input className="field-input" placeholder="Enter emergency broadcast message..." value={popupInput} onChange={e => setPopupInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && popupInput && setState(p => ({ ...p, popup: { active: true, message: popupInput } }))} />
              <button className="btn-primary" onClick={() => { if (popupInput) setState(p => ({ ...p, popup: { active: true, message: popupInput } })); }}>Transmit</button>
              <button className="btn-outline" onClick={() => { setState(p => ({ ...p, popup: { active: false, message: '' } })); setPopupInput(''); }}>Clear</button>
            </div>
            {state.popup.active && <div style={{ marginTop: '12px', color: 'var(--red)', fontFamily: 'Share Tech Mono', fontWeight: 'bold' }}>Active Channel: {state.popup.message}</div>}
          </section>

          {view === 'schedule' ? (
            <div className="admin-card">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Asset Name</th>
                    <th>Sector</th>
                    <th>Status</th>
                    <th>Capacity</th>
                  </tr>
                </thead>
                <tbody>
                  {state.games.filter(g => g.day === state.activeDay).map(g => (
                    <tr key={g.id} className={`schedule-row ${g.status === 'active' ? 'is-active' : ''}`}>
                      <td style={{ fontFamily: 'Share Tech Mono' }}>{g.startTime}</td>
                      <td style={{ fontWeight: 700 }}>{g.name}</td>
                      <td>{g.location}</td>
                      <td>
                        <span className={`status-pill ${g.status}`}>{g.status}</span>
                      </td>
                      <td style={{ color: 'var(--muted)' }}>{g.members} Units</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : view === 'sectors' ? (
            <div className="sector-grid">
              {LOCATIONS.map(loc => {
                const activeGame = state.games.find(g => g.location === loc && g.status === 'active' && g.day === state.activeDay);
                return (
                  <div key={loc} className={`sector-card ${activeGame ? 'occupied' : ''}`}>
                    <div className="sector-name">{loc}</div>
                    {activeGame ? (
                      <>
                        <div className="sector-status busy">
                          <div className="pulse-dot" style={{ width: 8, height: 8 }} />
                          Occupied
                        </div>
                        <div style={{ marginTop: '12px' }}>
                          <div className="field-label">Current Asset</div>
                          <div style={{ fontWeight: 700, fontSize: '18px' }}>{activeGame.name}</div>
                          <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>Until {
                            (() => {
                              const [h, m] = activeGame.startTime.split(':').map(Number);
                              const total = h * 60 + m + activeGame.duration;
                              return `${Math.floor(total / 60).toString().padStart(2, '0')}:${(total % 60).toString().padStart(2, '0')}`;
                            })()
                          }</div>
                        </div>
                      </>
                    ) : (
                      <div className="sector-status free">Available</div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', background: 'rgba(255,255,255,0.03)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
                <div>
                  <div className="sidebar-section-label" style={{ marginBottom: '4px' }}>Operations Control</div>
                  <h2 style={{ fontSize: '24px', fontFamily: 'Anton' }}>Asset Database — Day {state.activeDay}</h2>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button className="btn-outline" onClick={reset} style={{ borderColor: 'rgba(255,255,255,0.1)' }}>Reset to Defaults</button>
                  <button className="btn-primary" onClick={add}>+ Add New Game</button>
                </div>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                {state.games.filter(g => g.day === state.activeDay).sort((a,b) => a.startTime.localeCompare(b.startTime)).map(g => (
                  <div key={g.id} className={'admin-card' + (g.showOnDisplay ? ' on-air' : '')} style={{ margin: 0, borderLeft: g.showOnDisplay ? '4px solid var(--red)' : '1px solid var(--border)' }}>
                    <div className="admin-card-header" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '20px', marginBottom: '24px' }}>
                      <div style={{ flex: 1 }}>
                        <div className="field-label" style={{ color: g.showOnDisplay ? 'var(--red)' : 'var(--muted2)' }}>{g.showOnDisplay ? '● LIVE ON FEED' : `ID: ALPHA-${g.id.toString().padStart(3, '0')}`}</div>
                        <input className="field-input" style={{ background: 'transparent', border: 'none', padding: 0, fontFamily: 'Anton', fontSize: '32px', letterSpacing: '1px', width: '100%' }} value={g.name} onChange={e => upd(g.id, { name: e.target.value })} placeholder="Unnamed Game" />
                      </div>
                      <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                        <div className="toggle-wrap" onClick={() => toggleTV(g.id, g.showOnDisplay)}>
                          <div className="field-label" style={{ marginBottom: 0 }}>Broadcast</div>
                          <div className={'toggle-bg' + (g.showOnDisplay ? ' on' : '')}>
                            <div className="toggle-knob" />
                          </div>
                        </div>
                        <button className="btn-outline" style={{ color: 'var(--red)', borderColor: 'rgba(232,0,14,0.1)', padding: '8px 16px' }} onClick={() => del(g.id)}>Delete</button>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
                      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)' }}>
                        <div className="field-label">Operational Status</div>
                        <div style={{ display: 'flex', gap: '4px', marginTop: '8px' }}>
                          {['upcoming', 'active', 'done'].map(s => (
                            <button key={s} style={{ flex: 1, padding: '10px 4px', fontSize: '10px', fontWeight: '900', background: g.status === s ? 'var(--red)' : '#111', color: g.status === s ? '#fff' : '#444', border: 'none', borderRadius: '6px', cursor: 'pointer', transition: '.2s' }} onClick={() => upd(g.id, { status: s })}>
                              {s.toUpperCase()}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      <div style={{ display: 'flex', gap: '12px' }}>
                        <div style={{ flex: 2 }}>
                          <div className="field-label">Kickoff Time</div>
                          <input className="field-input" type="time" value={g.startTime} onChange={e => upd(g.id, { startTime: e.target.value })} style={{ fontSize: '18px', fontWeight: '700' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div className="field-label">Duration</div>
                          <input className="field-input" type="number" value={g.duration} onChange={e => upd(g.id, { duration: parseInt(e.target.value) || 0 })} style={{ textAlign: 'center' }} />
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '12px' }}>
                        <div style={{ flex: 1 }}>
                          <div className="field-label">TV Lead (m)</div>
                          <input className="field-input" type="number" value={g.broadcastOffset} onChange={e => upd(g.id, { broadcastOffset: parseInt(e.target.value) || 0 })} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div className="field-label">TV Buffer (m)</div>
                          <input className="field-input" type="number" value={g.broadcastBuffer} onChange={e => upd(g.id, { broadcastBuffer: parseInt(e.target.value) || 0 })} />
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '12px' }}>
                        <div style={{ flex: 2 }}>
                          <div className="field-label">Sector Assign</div>
                          <select className="field-input" value={g.location} onChange={e => upd(g.id, { location: e.target.value })}>
                            {LOCATIONS.map(l => <option key={l} value={l} style={{ background: '#000' }}>{l}</option>)}
                          </select>
                        </div>
                        <div style={{ flex: 1 }}>
                          <div className="field-label">Units</div>
                          <input className="field-input" type="number" value={g.members} onChange={e => upd(g.id, { members: parseInt(e.target.value) || 1 })} style={{ textAlign: 'center' }} />
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ marginTop: '24px', background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px' }}>
                      <div className="field-label">Operational Intelligence / Mission Notes</div>
                      <input className="field-input" value={g.notes} onChange={e => upd(g.id, { notes: e.target.value })} placeholder="Add strategic notes or rules here..." style={{ background: 'transparent', border: 'none', padding: '8px 0', fontSize: '14px', borderBottom: '1px solid var(--border)', borderRadius: 0 }} />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
