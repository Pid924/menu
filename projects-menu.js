/*!
 * projects-menu.js — เมนูรวมโปรเจกต์ของ Pid924
 * วิธีใช้: ใส่บรรทัดนี้ก่อน </body> ในหน้าไหนก็ได้
 *   <script src="https://pid924.github.io/menu/projects-menu.js" defer></script>
 * จะได้ปุ่ม ☰ มุมขวาบน กดแล้วเมนูเลื่อนออกมา (มือถือเต็มจอ, คอมเป็นแถบด้านข้าง)
 * แก้รายการโปรเจกต์ได้ที่ PROJECTS ด้านล่าง
 */
(function () {
  if (window.__pidProjectsMenu) return;
  window.__pidProjectsMenu = true;

  var BASE = 'https://pid924.github.io/';
  var GH = 'https://github.com/Pid924/';
  var PROJECTS = [
    { group: 'เกม', items: [
      { id: 'minefield', icon: '💣', name: 'สนามทุ่นระเบิด', desc: 'เกมหาทุ่นระเบิด' },
      { id: 'GiftLoop', icon: '🎁', name: 'จับฉลาก', desc: 'สุ่มวงแลกของขวัญ ไม่มีใครได้ของตัวเอง' },
      { id: 'MazeEscape3D', icon: '🧭', name: 'Maze Worm', desc: 'หาทางออกจากเขาวงกต 3D' },
      { id: 'setzkasten', icon: '📚', name: 'Bookworm', desc: 'ต่อคำศัพท์ภาษาเยอรมันบนกระดานตัวอักษร' },
      { id: 'TankArena3D', icon: '<svg viewBox="0 0 64 40" width="1.2em" height="0.75em" aria-hidden="true" style="vertical-align:middle"><rect x="22" y="8" width="38" height="4" rx="2" fill="#5d7a3a"/><path d="M16 6h18a4 4 0 0 1 4 4v8H12v-8a4 4 0 0 1 4-4z" fill="#7a9a4a"/><path d="M4 18h56l-4 8H8z" fill="#6b8a40"/><rect x="4" y="26" width="56" height="12" rx="6" fill="#3b4a2a"/><g fill="#9aa88a"><circle cx="12" cy="32" r="3.5"/><circle cx="22" cy="32" r="3.5"/><circle cx="32" cy="32" r="3.5"/><circle cx="42" cy="32" r="3.5"/><circle cx="52" cy="32" r="3.5"/></g></svg>', name: 'Tank', desc: 'รถถังยิงกันในสนาม 3D' },
      { id: 'SnakeWar', icon: '🐍', name: 'Snake War', desc: 'งูต่อสู้ เล่นกับคอมหรือ 2 คน' },
      { id: 'maze-ops', icon: '🔫', name: 'Maze War', desc: 'ยิงมุมมองบุคคลที่หนึ่งในเขาวงกต' },
      { id: 'ninjaplaijun', icon: '🥷', name: 'พรายจันทร์', desc: 'เกมนินจาผีเสื้อไหม กระโดด ร่อน ฟันดาบ จุดโคมคืนแสงจันทร์' },
      { id: 'OrbitSiege', icon: '🪐', name: 'Orbit Siege', desc: 'ยิงปืนใหญ่ผลัดตากันในอวกาศ 3D จัดทีมสู้กับบอท', url: BASE + 'OrbitSiege/3d/' },
      { id: 'speakgerman', icon: '🇩🇪', name: 'Practice German', desc: 'ฝึกพูดภาษาเยอรมัน B1 (โหมดวิดีโอ)', url: BASE + 'speakgerman/video/' },
      { id: 'speakenglishadventure', icon: '<svg viewBox="0 0 64 56" width="1.15em" height="1em" aria-hidden="true" style="vertical-align:middle"><defs><pattern id="pmck" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#a07a4a"/><path d="M0 3h6M3 0v6" stroke="#6e4f2c" stroke-width="1.2"/></pattern></defs><path d="M4 30 Q10 24 18 26 L46 26 Q54 24 60 30 Q52 34 46 32 L18 32 Q10 34 4 30z" fill="#7a5832"/><path d="M14 28 Q14 6 32 6 Q50 6 50 28z" fill="url(#pmck)" stroke="#5a3f20" stroke-width="1.5"/><path d="M28 6 Q32 2 36 6" fill="none" stroke="#5a3f20" stroke-width="2.5" stroke-linecap="round"/><path d="M24 28 L22 38 Q26 40 30 37 L30 28z" fill="url(#pmck)" stroke="#5a3f20" stroke-width="1.2"/><path d="M30 46 Q40 46 46 40" fill="none" stroke="#3b2614" stroke-width="3.2" stroke-linecap="round"/><path d="M44 36 h10 v8 q0 6 -5 6 q-5 0 -5 -6z" fill="#5a3418" stroke="#3b2614" stroke-width="1.2"/><ellipse cx="49" cy="36" rx="5" ry="1.6" fill="#2a1a0c"/><path d="M50 32 q-3 -4 1 -7 q3 -3 0 -6" fill="none" stroke="#c9d1e0" stroke-width="1.4" stroke-linecap="round" opacity=".8"/></svg>', name: 'Practice English Adventure', desc: 'เกมนักสืบ ฝึกพูดภาษาอังกฤษ' }
    ]}
  ];

  window.PID_PROJECTS = PROJECTS; window.PID_BASE = BASE;
  var here = (location.hostname.endsWith('github.io') ? location.pathname.split('/')[1] : '').toLowerCase();

  var css = `
  .pm-btn{position:fixed;top:12px;right:12px;z-index:2147483646;width:48px;height:48px;border:0;border-radius:14px;
    background:rgba(20,22,30,.82);color:#fff;font:24px/1 system-ui,sans-serif;cursor:pointer;
    box-shadow:0 4px 14px rgba(0,0,0,.35);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
    display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}
  .pm-btn:focus-visible{outline:3px solid #7cc4ff;outline-offset:2px}
  .pm-bars,.pm-bars:before,.pm-bars:after{display:block;width:22px;height:2.5px;border-radius:2px;background:#fff;position:relative;transition:.25s}
  .pm-bars:before,.pm-bars:after{content:"";position:absolute;left:0}
  .pm-bars:before{top:-7px}.pm-bars:after{top:7px}
  .pm-open .pm-bars{background:transparent}
  .pm-open .pm-bars:before{top:0;transform:rotate(45deg)}
  .pm-open .pm-bars:after{top:0;transform:rotate(-45deg)}
  .pm-scrim{position:fixed;inset:0;z-index:2147483644;background:rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .25s}
  .pm-open .pm-scrim{opacity:1;pointer-events:auto}
  .pm-panel{position:fixed;top:0;right:0;bottom:0;z-index:2147483645;width:min(360px,100vw);
    background:#14161e;color:#eef0f6;transform:translateX(100%);transition:transform .28s ease;
    overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;
    padding:64px 16px calc(24px + env(safe-area-inset-bottom));box-sizing:border-box;
    font:15px/1.4 "Noto Sans Thai","Sarabun",system-ui,-apple-system,sans-serif}
  .pm-open .pm-panel{transform:none}
  .pm-panel h2{margin:0 0 4px 4px;font-size:20px}
  .pm-panel .pm-sub{margin:0 0 16px 4px;color:#9aa1b5;font-size:13px}
  .pm-panel h3{margin:18px 4px 6px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#7cc4ff}
  .pm-panel a{display:flex;gap:12px;align-items:center;padding:10px 10px;border-radius:12px;color:inherit;text-decoration:none;min-height:48px}
  .pm-panel a:hover,.pm-panel a:focus-visible{background:#222636;outline:none}
  .pm-panel a.pm-here{background:#1e3350}
  .pm-ico{font-size:24px;width:32px;text-align:center;flex:none}
  .pm-t{display:block;font-weight:600}
  .pm-d{display:block;color:#9aa1b5;font-size:13px}
  .pm-tag{margin-left:auto;font-size:11px;color:#7cc4ff;flex:none}
  .pm-foot{margin-top:20px;text-align:center}
  .pm-foot a{display:inline-flex;min-height:0;color:#9aa1b5;font-size:13px}
  @media (prefers-reduced-motion:reduce){.pm-panel,.pm-scrim,.pm-bars,.pm-bars:before,.pm-bars:after{transition:none}}
  `;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function build() {
    var style = el('style'); style.textContent = css; document.head.appendChild(style);
    var root = el('div', 'pm-root');
    var btn = el('button', 'pm-btn', '<span class="pm-bars"></span>');
    btn.type = 'button'; btn.setAttribute('aria-label', 'เปิดเมนูโปรเจกต์'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'pm-panel');
    var scrim = el('div', 'pm-scrim');
    var panel = el('nav', 'pm-panel'); panel.id = 'pm-panel'; panel.setAttribute('aria-label', 'โปรเจกต์ทั้งหมด');
    var h = '';
    PROJECTS.forEach(function (g) {
      h += '<h3>' + esc(g.group) + '</h3>';
      g.items.forEach(function (p) {
        var url = p.url || (BASE + p.id + '/');
        var isHere = p.id.toLowerCase() === here;
        h += '<a href="' + esc(url) + '"' + (isHere ? ' class="pm-here" aria-current="page"' : '') + '>' +
          '<span class="pm-ico">' + p.icon + '</span><span><span class="pm-t">' + esc(p.name) + '</span><span class="pm-d">' + esc(p.desc) + '</span></span>' +
          (isHere ? '<span class="pm-tag">หน้านี้</span>' : '') + '</a>';
      });
    });
    h += '<div class="pm-foot"><a href="' + GH + '">ดูทั้งหมดบน GitHub →</a></div>';
    panel.innerHTML = h;
    root.appendChild(scrim); root.appendChild(panel); root.appendChild(btn);
    document.body.appendChild(root);

    function set(open) {
      root.classList.toggle('pm-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'ปิดเมนูโปรเจกต์' : 'เปิดเมนูโปรเจกต์');
      if (open) { var a = panel.querySelector('a'); a && a.focus({ preventScroll: true }); }
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(!root.classList.contains('pm-open')); });
    scrim.addEventListener('click', function () { set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('pm-open')) { set(false); btn.focus(); } });
    // กันไม่ให้การแตะในเมนูไปโดนเกมด้านหลัง
    ['pointerdown', 'touchstart', 'mousedown', 'keydown'].forEach(function (t) {
      root.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
