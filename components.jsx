// KING PONG — Shared Components
// Exports: KPLogo, Nav, Footer, TableGrid, BallDot, DashedArc, MonoLabel

const KP_COLORS = {
  red: '#D81233',
  blue: '#004BFF',
  cream: '#FAF0EB',
  black: '#000000',
  white: '#FFFFFF',
};

// ── Logo image ────────────────────────────────────────────────────────────────
function KPLogo({ color = '#fff', size = 56 }) {
  // Use real logo with mix-blend-mode: multiply so white becomes transparent
  // For dark backgrounds we invert via CSS filter
  const isDark = color === '#fff' || color === 'white';
  return (
    <img
      src="uploads/Логотип_Монтажная область 1 копия 2.jpg"
      alt="KING PONG"
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        borderRadius: '50%',
        mixBlendMode: isDark ? 'screen' : 'multiply',
        display: 'block',
      }}
    />
  );
}

// ── Table grid background ─────────────────────────────────────────────────────
function TableGrid({ color = 'rgba(255,255,255,0.08)', cellSize = 60 }) {
  return (
    <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }}>
      <defs>
        <pattern id="tgrid" x="0" y="0" width={cellSize} height={cellSize} patternUnits="userSpaceOnUse">
          <rect width={cellSize} height={cellSize} fill="none" stroke={color} strokeWidth="1"/>
        </pattern>
        {/* center line */}
      </defs>
      <rect width="100%" height="100%" fill="url(#tgrid)"/>
      <line x1="50%" y1="0" x2="50%" y2="100%" stroke={color} strokeWidth="2.5"/>
      <line x1="0" y1="50%" x2="100%" y2="50%" stroke={color} strokeWidth="1.5"/>
    </svg>
  );
}

// ── Dashed arc decoration ─────────────────────────────────────────────────────
function DashedArc({ color = 'rgba(255,255,255,0.3)', style = {} }) {
  return (
    <svg viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ position:'absolute', pointerEvents:'none', ...style }}>
      <path d="M 20 180 Q 120 20 220 100 Q 320 180 380 40"
        stroke={color} strokeWidth="2" fill="none"
        strokeDasharray="8 6" strokeLinecap="round"/>
      <circle cx="380" cy="40" r="7" fill={color}/>
    </svg>
  );
}

// ── Mono label ────────────────────────────────────────────────────────────────
function MonoLabel({ children, color = KP_COLORS.red, style = {} }) {
  return (
    <span style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 12,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color,
      display: 'block',
      marginBottom: 12,
      ...style
    }}>{children}</span>
  );
}

// ── Navigation ─────────────────────────────────────────────────────────────────
function Nav({ page, setPage }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [dropdown, setDropdown] = React.useState(null);

  React.useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const navItems = [
    { label: 'Запись', sub: ['Аренда стола', 'Мероприятия', 'Групповые тренировки', 'Индивидуальные тренировки'] },
    { label: 'Расписание', sub: ['Групповые тренировки', 'Лесенки и турниры'], page: 'schedule' },
    { label: 'Трансляции', page: 'broadcasts' },
    { label: 'Личный кабинет', page: 'account' },
  ];

  const navBg = scrolled ? '#fff' : 'transparent';
  const textColor = scrolled ? KP_COLORS.black : KP_COLORS.white;
  const logoColor = scrolled ? KP_COLORS.blue : KP_COLORS.white;

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: navBg,
      boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.08)' : 'none',
      transition: 'background 0.3s, box-shadow 0.3s',
      padding: '0 40px',
    }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', display: 'flex', alignItems: 'center', height: 72, gap: 32 }}>
        {/* Logo */}
        <button onClick={() => setPage('home')} style={{ background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap: 10 }}>
          <img
            src="uploads/Логотип_Монтажная область 1 копия 2.jpg"
            alt="KING PONG"
            style={{
              width: 52, height: 52, objectFit: 'contain', borderRadius: '50%',
              background: '#fff',
              boxShadow: scrolled ? 'none' : '0 0 0 2px rgba(255,255,255,0.3)',
            }}
          />
        </button>

        <div style={{ flex:1 }}/>

        {/* Desktop nav */}
        <div style={{ display:'flex', alignItems:'center', gap: 32, position:'relative' }}
          onMouseLeave={() => setDropdown(null)}>
          {navItems.map((item, i) => (
            <div key={i} style={{ position:'relative' }}
              onMouseEnter={() => item.sub ? setDropdown(i) : setDropdown(null)}>
              <button
                onClick={() => { if (item.page) { setPage(item.page); setDropdown(null); } }}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: "'Manrope',sans-serif", fontWeight: 600, fontSize: 15,
                  color: page === item.page ? KP_COLORS.red : textColor,
                  display: 'flex', alignItems: 'center', gap: 4, padding: '4px 0',
                  transition: 'color 0.2s',
                  whiteSpace: 'nowrap',
                }}>
                {item.label}
                {item.sub && <span style={{ fontSize:10, opacity:0.6 }}>▾</span>}
              </button>
              {/* Dropdown */}
              {dropdown === i && item.sub && (
                <div style={{
                  position:'absolute', top:'calc(100% + 12px)', left:0,
                  background:'#fff', borderRadius:12,
                  boxShadow:'0 8px 40px rgba(0,0,0,0.12)',
                  padding:'8px 0', minWidth:240, zIndex:200,
                  animation:'fadeSlideDown 0.15s ease',
                }}>
                  {item.sub.map((s, j) => (
                    <button key={j} style={{
                      display:'block', width:'100%', padding:'10px 20px',
                      background:'none', border:'none', cursor:'pointer', textAlign:'left',
                      fontFamily:"'JetBrains Mono',monospace", fontSize:11,
                      letterSpacing:'0.06em', textTransform:'uppercase',
                      color:'#333',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = KP_COLORS.blue}
                    onMouseLeave={e => e.currentTarget.style.color = '#333'}
                    >{s}</button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {/* CTA button */}
          <button
            style={{
              background: KP_COLORS.blue, color:'#fff', border:'none',
              borderRadius: 999, padding:'10px 24px',
              fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:14,
              cursor:'pointer', transition:'background 0.2s',
              whiteSpace:'nowrap',
            }}
            onMouseEnter={e => e.currentTarget.style.background = KP_COLORS.red}
            onMouseLeave={e => e.currentTarget.style.background = KP_COLORS.blue}
          >Записаться</button>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMobileOpen(!mobileOpen)}
          style={{ display:'none', background:'none', border:'none', cursor:'pointer', color: textColor, fontSize:24 }}
          className="hamburger">☰</button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ background:'#fff', padding:'20px 24px', display:'flex', flexDirection:'column', gap:16 }}>
          {navItems.map((item, i) => (
            <button key={i} onClick={() => { if(item.page) { setPage(item.page); setMobileOpen(false); } }}
              style={{ background:'none', border:'none', cursor:'pointer', textAlign:'left',
                fontFamily:"'Manrope',sans-serif", fontWeight:600, fontSize:16, color:'#000' }}>
              {item.label}
            </button>
          ))}
          <button style={{ background: KP_COLORS.blue, color:'#fff', border:'none', borderRadius:999,
            padding:'12px 24px', fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:14, cursor:'pointer' }}>
            Записаться
          </button>
        </div>
      )}

      <style>{`
        @keyframes fadeSlideDown { from { opacity:0; transform:translateY(-6px); } to { opacity:1; transform:translateY(0); } }
        @media (max-width:768px) { .hamburger { display:block !important; } }
      `}</style>
    </nav>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer style={{ background: KP_COLORS.black, color:'#fff', padding:'80px 40px 40px' }}>
      <div style={{ maxWidth:1440, margin:'0 auto' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:48, marginBottom:64 }}>
          {/* Col 1 */}
          <div>
            <div style={{ marginBottom:20 }}>
              <img src="uploads/Логотип_Монтажная область 1 копия 2.jpg" alt="KING PONG"
                style={{ width:72, height:72, objectFit:'contain', borderRadius:'50%',
                  background:'#fff', padding:4 }}/>
            </div>
            <p style={{ fontFamily:"'Manrope',sans-serif", fontSize:15, color:'rgba(255,255,255,0.6)', lineHeight:1.7, marginTop:16 }}>
              Пинг-понг — это не просто игра, а диалог ракеток.
            </p>
          </div>
          {/* Col 2 */}
          <div>
            <MonoLabel color="rgba(255,255,255,0.4)">Контакты</MonoLabel>
            <p style={{ fontFamily:"'Manrope',sans-serif", fontSize:14, color:'rgba(255,255,255,0.7)', lineHeight:1.8 }}>
              г. Ростов-на-Дону<br/>
              ул. 50-летия Ростсельмаша, 1/52<br/><br/>
              <a href="tel:+79298200220" style={{ color:'#fff', textDecoration:'none', fontWeight:700 }}>+7 (929) 820-02-20</a><br/><br/>
              <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:KP_COLORS.red }}>Ежедневно, 10:00 — 22:00</span>
            </p>
          </div>
          {/* Col 3 */}
          <div>
            <MonoLabel color="rgba(255,255,255,0.4)">Навигация</MonoLabel>
            {['Главная','Расписание','Трансляции','Личный кабинет'].map((l,i) => (
              <button key={i} onClick={() => setPage(['home','schedule','broadcasts','account'][i])}
                style={{ display:'block', background:'none', border:'none', cursor:'pointer',
                  fontFamily:"'Manrope',sans-serif", fontSize:14, color:'rgba(255,255,255,0.6)',
                  padding:'4px 0', textAlign:'left' }}
                onMouseEnter={e => e.currentTarget.style.color='#fff'}
                onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,0.6)'}
              >{l}</button>
            ))}
          </div>
          {/* Col 4 */}
          <div>
            <MonoLabel color="rgba(255,255,255,0.4)">Соцсети</MonoLabel>
            <div style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
              {[
                { name:'TG', url:'https://t.me/kingpongru' },
                { name:'VK', url:'#' },
                { name:'MAX', url:'https://max.ru/u/f9LHodD0cOK0qxcNXGMzyjmWOWuZHzJ6wiVEEnmmdX51Gux0wWJ7cdEJLTU?utm_source=site' },
                { name:'WA', url:'#' },
              ].map((s,i) => (
                <a key={i} href={s.url} target="_blank" rel="noreferrer"
                  style={{
                    width:44, height:44, borderRadius:12,
                    border:'1px solid rgba(255,255,255,0.2)',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    fontFamily:"'JetBrains Mono',monospace", fontSize:11, fontWeight:700,
                    color:'#fff', textDecoration:'none', transition:'background 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = KP_COLORS.blue}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >{s.name}</a>
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop:'1px solid rgba(255,255,255,0.08)', paddingTop:24, display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:'rgba(255,255,255,0.3)', letterSpacing:'0.05em' }}>
            © 2025 KING PONG · ВСЕ ПРАВА ЗАЩИЩЕНЫ
          </span>
          <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:'rgba(255,255,255,0.3)' }}>
            РОСТОВ-НА-ДОНУ
          </span>
        </div>
      </div>
    </footer>
  );
}

// expose globals
Object.assign(window, { KP_COLORS, KPLogo, TableGrid, DashedArc, MonoLabel, Nav, Footer });
