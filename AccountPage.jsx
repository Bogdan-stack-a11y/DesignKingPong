// KING PONG — Account & Broadcasts Pages

// ── ACCOUNT PAGE ───────────────────────────────────────────────────────────────
function AccountPage() {
  React.useEffect(() => { window.scrollTo(0,0); }, []);
  const [loggedIn, setLoggedIn] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('Профиль');
  const [form, setForm] = React.useState({ name:'', phone:'', email:'' });
  const [checks, setChecks] = React.useState({ pd:false, ads:false, policy:false });
  const [videoModal, setVideoModal] = React.useState(null);

  const sidebarItems = ['Профиль','История посещений','Клубная карта','Видео-моменты','Уведомления'];

  const mockUser = { name:'Александр Петров', phone:'+7 (929) 820-02-20', email:'a.petrov@example.com', rttf: 1547 };

  const visits = [
    { date:'2025-04-22', type:'Лесенка', duration:'1,5 ч', result:'3 победы / 1 поражение' },
    { date:'2025-04-18', type:'Групповая тренировка', duration:'1,5 ч', result:'Завершено' },
    { date:'2025-04-14', type:'Аренда стола', duration:'2 ч', result:'Дружеская встреча' },
    { date:'2025-04-10', type:'Турнир', duration:'3 ч', result:'2 место' },
    { date:'2025-04-07', type:'Групповая тренировка', duration:'1,5 ч', result:'Завершено' },
  ];

  const videos = [
    { match:'vs Иванов И.', date:'22 апр', score:'3:1', thumb: KP_COLORS.blue },
    { match:'vs Сидоров А.', date:'18 апр', score:'2:3', thumb: KP_COLORS.red },
    { match:'vs Козлов В.', date:'14 апр', score:'3:0', thumb:'#333' },
    { match:'Тренировка', date:'10 апр', score:'—', thumb:'#555' },
  ];

  const canRegister = form.name && form.phone && form.email && checks.pd && checks.policy;

  if (!loggedIn) {
    return (
      <div style={{ paddingTop:72, minHeight:'100vh', background: KP_COLORS.cream, display:'flex', alignItems:'center', justifyContent:'center', padding:'120px 24px' }}>
        <div style={{ background:'#fff', borderRadius:28, padding:'52px 48px', maxWidth:480, width:'100%', boxShadow:'0 24px 80px rgba(0,0,0,0.08)' }}>
          <MonoLabel color={KP_COLORS.blue}>// ЛИЧНЫЙ КАБИНЕТ</MonoLabel>
          <h2 style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:32, color:'#000', marginBottom:8, letterSpacing:'-0.02em' }}>Войди в клуб</h2>
          <p style={{ fontFamily:"'Manrope',sans-serif", fontSize:15, color:'#777', marginBottom:36, lineHeight:1.6 }}>Регистрируйся, чтобы следить за прогрессом, смотреть видео своих матчей и управлять записями.</p>

          <div style={{ display:'flex', flexDirection:'column', gap:16, marginBottom:28 }}>
            {[['ФИО','name','text'],['Номер телефона','phone','tel'],['Email','email','email']].map(([label,key,type]) => (
              <div key={key}>
                <label style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, letterSpacing:'0.08em', textTransform:'uppercase', color:'#999', display:'block', marginBottom:6 }}>{label}</label>
                <input type={type} value={form[key]} onChange={e => setForm(f=>({...f,[key]:e.target.value}))}
                  style={{ width:'100%', borderBottom:`2px solid ${form[key] ? KP_COLORS.blue : '#e0e0e0'}`, border:'none', borderBottom:`2px solid ${form[key] ? KP_COLORS.blue : '#e0e0e0'}`, outline:'none', padding:'10px 0', fontFamily:"'Manrope',sans-serif", fontSize:16, color:'#000', background:'transparent', boxSizing:'border-box' }}/>
              </div>
            ))}
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:12, marginBottom:32 }}>
            {[['pd','Согласен на обработку персональных данных'],['ads','Согласен на получение информационных рассылок'],['policy','Ознакомлен с политикой обработки персональных данных']].map(([key,label]) => (
              <label key={key} style={{ display:'flex', alignItems:'flex-start', gap:12, cursor:'pointer' }}>
                <div onClick={() => setChecks(c=>({...c,[key]:!c[key]}))} style={{
                  width:20, height:20, minWidth:20, border:`2px solid ${checks[key] ? KP_COLORS.blue : '#ccc'}`,
                  borderRadius:4, background: checks[key] ? KP_COLORS.blue : '#fff',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  transition:'all 0.2s', marginTop:1,
                }}>
                  {checks[key] && <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:'#fff', lineHeight:1 }}>✓</span>}
                </div>
                <span style={{ fontFamily:"'Manrope',sans-serif", fontSize:13, color:'#555', lineHeight:1.5 }}>{label}</span>
              </label>
            ))}
          </div>

          <button onClick={() => canRegister && setLoggedIn(true)} style={{
            width:'100%', padding:'16px', borderRadius:999,
            background: canRegister ? KP_COLORS.blue : '#e0e0e0',
            color: canRegister ? '#fff' : '#aaa', border:'none',
            fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:16,
            cursor: canRegister ? 'pointer' : 'not-allowed',
            transition:'background 0.2s',
          }}>Зарегистрироваться</button>

          <p style={{ textAlign:'center', marginTop:20, fontFamily:"'Manrope',sans-serif", fontSize:13, color:'#aaa' }}>
            Уже зарегистрирован?{' '}
            <button onClick={() => setLoggedIn(true)} style={{ background:'none', border:'none', color: KP_COLORS.blue, fontWeight:700, cursor:'pointer', fontFamily:"'Manrope',sans-serif", fontSize:13 }}>Войти</button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop:72, minHeight:'100vh', background:'#f9f9f9', display:'flex' }}>
      {/* Sidebar */}
      <div style={{ width:280, minWidth:280, background: KP_COLORS.cream, padding:'48px 24px', borderRight:'1px solid rgba(0,0,0,0.06)' }}>
        {/* Avatar */}
        <div style={{ marginBottom:28, textAlign:'center' }}>
          <div style={{ width:72, height:72, borderRadius:'50%', background: KP_COLORS.blue, margin:'0 auto 12px', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <span style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:28, color:'#fff' }}>АП</span>
          </div>
          <div style={{ fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:16, color:'#000' }}>{mockUser.name}</div>
          <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:13, color: KP_COLORS.red, marginTop:4 }}>RTTF {mockUser.rttf}</div>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
          {sidebarItems.map(item => (
            <button key={item} onClick={() => setActiveSection(item)} style={{
              background: activeSection===item ? KP_COLORS.blue : 'transparent',
              color: activeSection===item ? '#fff' : '#555',
              border:'none', borderRadius:12, padding:'12px 16px', textAlign:'left',
              fontFamily:"'Manrope',sans-serif", fontWeight:600, fontSize:14,
              cursor:'pointer', transition:'all 0.2s',
            }}>{item}</button>
          ))}
          <button onClick={() => setLoggedIn(false)} style={{ background:'none', border:'none', color:'#bbb', borderRadius:12, padding:'12px 16px', textAlign:'left', fontFamily:"'Manrope',sans-serif", fontSize:14, cursor:'pointer', marginTop:12 }}>Выйти</button>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex:1, padding:'48px 48px', overflowY:'auto' }}>
        {activeSection === 'Профиль' && (
          <div>
            <MonoLabel color={KP_COLORS.blue}>// ПРОФИЛЬ</MonoLabel>
            <h2 style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:32, color:'#000', marginBottom:32, letterSpacing:'-0.02em' }}>Мои данные</h2>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:20, marginBottom:40 }}>
              {[['ФИО',mockUser.name],['Телефон',mockUser.phone],['Email',mockUser.email]].map(([l,v]) => (
                <div key={l} style={{ background:'#fff', borderRadius:16, padding:'24px', boxShadow:'0 2px 12px rgba(0,0,0,0.05)' }}>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'#999', letterSpacing:'0.06em', marginBottom:8 }}>{l}</div>
                  <div style={{ fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:16, color:'#000' }}>{v}</div>
                </div>
              ))}
              <div style={{ background: KP_COLORS.blue, borderRadius:16, padding:'24px', boxShadow:'0 2px 12px rgba(0,75,255,0.2)' }}>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'rgba(255,255,255,0.6)', letterSpacing:'0.06em', marginBottom:8 }}>RTTF РЕЙТИНГ</div>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:36, color:'#fff' }}>{mockUser.rttf}</div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'Клубная карта' && (
          <div>
            <MonoLabel color={KP_COLORS.blue}>// КЛУБНАЯ КАРТА</MonoLabel>
            <h2 style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:32, color:'#000', marginBottom:32, letterSpacing:'-0.02em' }}>Ваша карта</h2>
            <div style={{ maxWidth:400, background: KP_COLORS.blue, borderRadius:24, padding:'36px 32px', position:'relative', overflow:'hidden', boxShadow:'0 16px 48px rgba(0,75,255,0.3)' }}>
              <TableGrid color="rgba(255,255,255,0.07)" cellSize={40}/>
              <div style={{ position:'relative', zIndex:2 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:40 }}>
                  <KPLogo color="#fff" size={44}/>
                  <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'rgba(255,255,255,0.6)', letterSpacing:'0.1em' }}>KING PONG CLUB</span>
                </div>
                <div style={{ marginBottom:28 }}>
                  <div style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:22, color:'#fff' }}>{mockUser.name}</div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:13, color:'rgba(255,255,255,0.6)', marginTop:4 }}>RTTF {mockUser.rttf}</div>
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end' }}>
                  <div>
                    <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,0.5)', letterSpacing:'0.06em' }}>ДЕЙСТВУЕТ ДО</div>
                    <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:14, color:'#fff', marginTop:2 }}>12/2025</div>
                  </div>
                  <div style={{ width:64, height:64, background:'#fff', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:8, color:'#000', textAlign:'center', lineHeight:1.3 }}>QR<br/>КОД</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'История посещений' && (
          <div>
            <MonoLabel color={KP_COLORS.blue}>// ИСТОРИЯ</MonoLabel>
            <h2 style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:32, color:'#000', marginBottom:32, letterSpacing:'-0.02em' }}>История посещений</h2>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {visits.map((v,i) => (
                <div key={i} style={{ background:'#fff', borderRadius:16, padding:'20px 24px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12, boxShadow:'0 2px 8px rgba(0,0,0,0.04)' }}>
                  <div>
                    <div style={{ fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:16, color:'#000' }}>{v.type}</div>
                    <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'#aaa', letterSpacing:'0.04em', marginTop:4 }}>{v.date} · {v.duration}</div>
                  </div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color: KP_COLORS.blue }}>{v.result}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'Видео-моменты' && (
          <div>
            <MonoLabel color={KP_COLORS.blue}>// ВИДЕО</MonoLabel>
            <h2 style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:32, color:'#000', marginBottom:32, letterSpacing:'-0.02em' }}>Мои матчи</h2>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:20 }}>
              {videos.map((v,i) => (
                <div key={i} onClick={() => setVideoModal(v)} style={{ borderRadius:16, overflow:'hidden', cursor:'pointer', boxShadow:'0 4px 20px rgba(0,0,0,0.1)', transition:'transform 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.transform='scale(1.02)'}
                  onMouseLeave={e=>e.currentTarget.style.transform=''}>
                  <div style={{ background:v.thumb, height:140, display:'flex', alignItems:'center', justifyContent:'center', position:'relative' }}>
                    <div style={{ position:'absolute', inset:0 }}><TableGrid color="rgba(255,255,255,0.06)" cellSize={30}/></div>
                    <div style={{ width:48, height:48, borderRadius:'50%', background:'rgba(255,255,255,0.2)', display:'flex', alignItems:'center', justifyContent:'center', border:'2px solid rgba(255,255,255,0.4)', position:'relative', zIndex:2 }}>
                      <span style={{ color:'#fff', fontSize:18, marginLeft:3 }}>▶</span>
                    </div>
                    <div style={{ position:'absolute', bottom:8, right:10, fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,0.8)', background:'rgba(0,0,0,0.4)', padding:'2px 6px', borderRadius:4 }}>3:42</div>
                  </div>
                  <div style={{ background:'#fff', padding:'14px 16px' }}>
                    <div style={{ fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:14, color:'#000' }}>{v.match}</div>
                    <div style={{ display:'flex', justifyContent:'space-between', marginTop:4 }}>
                      <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'#aaa' }}>{v.date}</span>
                      <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color: KP_COLORS.blue, fontWeight:700 }}>{v.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'Уведомления' && (
          <div>
            <MonoLabel color={KP_COLORS.blue}>// УВЕДОМЛЕНИЯ</MonoLabel>
            <h2 style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:32, color:'#000', marginBottom:32, letterSpacing:'-0.02em' }}>Уведомления</h2>
            {[
              { text:'Ваша запись на лесенку 27 апреля подтверждена', time:'Сегодня, 10:30', unread:true },
              { text:'Новый турнир 4 мая — осталось 6 мест!', time:'Вчера, 18:00', unread:true },
              { text:'Видеозапись матча от 22 апреля доступна', time:'22 апр', unread:false },
            ].map((n,i) => (
              <div key={i} style={{ background: n.unread ? '#fff' : '#fafafa', borderRadius:16, padding:'20px 24px', marginBottom:10, borderLeft:`3px solid ${n.unread ? KP_COLORS.blue : '#eee'}`, boxShadow: n.unread ? '0 2px 12px rgba(0,0,0,0.06)' : 'none' }}>
                <div style={{ fontFamily:"'Manrope',sans-serif", fontWeight: n.unread ? 700 : 400, fontSize:15, color:'#000' }}>{n.text}</div>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'#bbb', marginTop:6 }}>{n.time}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Video modal */}
      {videoModal && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.85)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:999, padding:24 }} onClick={() => setVideoModal(null)}>
          <div style={{ background:'#111', borderRadius:20, padding:32, maxWidth:600, width:'100%' }} onClick={e=>e.stopPropagation()}>
            <div style={{ background: videoModal.thumb, borderRadius:12, height:300, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:20 }}>
              <div style={{ width:72, height:72, borderRadius:'50%', background:'rgba(255,255,255,0.2)', display:'flex', alignItems:'center', justifyContent:'center', border:'2px solid rgba(255,255,255,0.5)' }}>
                <span style={{ color:'#fff', fontSize:28, marginLeft:5 }}>▶</span>
              </div>
            </div>
            <div style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:20, color:'#fff', marginBottom:8 }}>{videoModal.match}</div>
            <div style={{ display:'flex', gap:16 }}>
              <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:'#777' }}>{videoModal.date}</span>
              <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color: KP_COLORS.blue, fontWeight:700 }}>Счёт: {videoModal.score}</span>
            </div>
            <button onClick={() => setVideoModal(null)} style={{ marginTop:24, background: KP_COLORS.red, color:'#fff', border:'none', borderRadius:999, padding:'12px 32px', fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:14, cursor:'pointer' }}>Закрыть</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── BROADCASTS PAGE ────────────────────────────────────────────────────────────
function BroadcastsPage() {
  React.useEffect(() => { window.scrollTo(0,0); }, []);
  const [filter, setFilter] = React.useState('ВСЕ');
  const [playerModal, setPlayerModal] = React.useState(null);

  const filterTabs = ['ВСЕ','ТРЕНИРОВКИ','ЛЕСЕНКИ','ТУРНИРЫ'];

  const recordings = [
    { players:'Петров А. vs Иванов С.', score:'3:1', date:'22 апр', duration:'42:17', type:'ЛЕСЕНКА', thumb: KP_COLORS.blue },
    { players:'Козлов В. vs Сидоров М.', score:'2:3', date:'20 апр', duration:'38:05', type:'ТУРНИР', thumb: KP_COLORS.red },
    { players:'Групповая тренировка', score:'—', date:'18 апр', duration:'1:28:00', type:'ТРЕНИРОВКА', thumb:'#2a2a2a' },
    { players:'Алексеев И. vs Новиков Д.', score:'3:0', date:'17 апр', duration:'31:44', type:'ЛЕСЕНКА', thumb: KP_COLORS.blue },
    { players:'Финал турнира', score:'3:2', date:'14 апр', duration:'55:20', type:'ТУРНИР', thumb: KP_COLORS.red },
    { players:'Детская тренировка', score:'—', date:'12 апр', duration:'1:30:00', type:'ТРЕНИРОВКА', thumb:'#333' },
  ];

  const filtered = filter === 'ВСЕ' ? recordings : recordings.filter(r => r.type === filter);

  return (
    <div style={{ paddingTop:72, minHeight:'100vh', background:'#000' }}>
      {/* Hero */}
      <div style={{ position:'relative', padding:'100px 40px 80px', overflow:'hidden' }}>
        {/* Scanlines effect */}
        <div style={{ position:'absolute', inset:0, backgroundImage:'repeating-linear-gradient(0deg,rgba(255,255,255,0.015) 0px,rgba(255,255,255,0.015) 1px,transparent 1px,transparent 4px)', pointerEvents:'none', zIndex:1 }}/>
        <DashedArc color="rgba(255,255,255,0.1)" style={{ width:500, height:250, top:0, right:0, zIndex:0 }}/>
        <div style={{ maxWidth:1440, margin:'0 auto', position:'relative', zIndex:2 }}>
          <MonoLabel color="rgba(255,255,255,0.4)">// ТРАНСЛЯЦИИ</MonoLabel>
          <h1 style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:'clamp(36px,6vw,80px)', color:'#fff', letterSpacing:'-0.03em', marginBottom:16, lineHeight:1 }}>Игры в прямом эфире<br/>и записи матчей</h1>
          <p style={{ fontFamily:"'Manrope',sans-serif", fontSize:18, color:'rgba(255,255,255,0.6)' }}>Смотри турниры, анализируй игру, находи лучшие моменты.</p>
        </div>
      </div>

      <div style={{ maxWidth:1440, margin:'0 auto', padding:'0 40px 120px' }}>
        {/* LIVE Player */}
        <div style={{ marginBottom:80 }}>
          <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20 }}>
            <div style={{ width:10, height:10, borderRadius:'50%', background: KP_COLORS.red, animation:'livePulse 1.2s ease-in-out infinite' }}/>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:13, color: KP_COLORS.red, letterSpacing:'0.1em', fontWeight:700 }}>LIVE</span>
            <span style={{ fontFamily:"'Manrope',sans-serif", fontSize:15, color:'rgba(255,255,255,0.6)' }}>Лесенка · Корт 2</span>
          </div>

          <div style={{ background:'#111', borderRadius:24, overflow:'hidden', position:'relative', aspectRatio:'16/7' }}>
            {/* Scanlines on player */}
            <div style={{ position:'absolute', inset:0, backgroundImage:'repeating-linear-gradient(0deg,rgba(0,0,0,0.15) 0px,rgba(0,0,0,0.15) 1px,transparent 1px,transparent 3px)', zIndex:2, pointerEvents:'none' }}/>
            <div style={{ position:'absolute', inset:0 }}><TableGrid color="rgba(255,255,255,0.04)" cellSize={60}/></div>
            <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:16, zIndex:3 }}>
              <div style={{ width:80, height:80, borderRadius:'50%', border:'3px solid rgba(255,255,255,0.2)', display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(255,255,255,0.05)' }}>
                <span style={{ color:'rgba(255,255,255,0.5)', fontSize:32, marginLeft:5 }}>▶</span>
              </div>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'rgba(255,255,255,0.3)', letterSpacing:'0.1em' }}>
                [ LIVE STREAM ]
              </div>
            </div>
            {/* Score overlay */}
            <div style={{ position:'absolute', bottom:24, left:'50%', transform:'translateX(-50%)', background:'rgba(0,0,0,0.8)', borderRadius:12, padding:'12px 28px', display:'flex', gap:24, alignItems:'center', zIndex:4 }}>
              <span style={{ fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:16, color:'#fff' }}>Петров А.</span>
              <span style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:24, color: KP_COLORS.red }}>2 : 1</span>
              <span style={{ fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:16, color:'#fff' }}>Иванов С.</span>
            </div>
            <div style={{ position:'absolute', top:16, right:16, background: KP_COLORS.red, borderRadius:6, padding:'4px 10px', zIndex:4 }}>
              <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'#fff', fontWeight:700, letterSpacing:'0.08em' }}>● LIVE</span>
            </div>
          </div>
        </div>

        {/* Recordings */}
        <div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16, marginBottom:32 }}>
            <div>
              <MonoLabel color="rgba(255,255,255,0.4)" style={{ marginBottom:4 }}>// ЗАПИСИ МАТЧЕЙ</MonoLabel>
              <h2 style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:32, color:'#fff', letterSpacing:'-0.02em' }}>Архив</h2>
            </div>
            <div style={{ display:'flex', gap:8 }}>
              {filterTabs.map(t => (
                <button key={t} onClick={() => setFilter(t)} style={{
                  border: filter===t ? 'none' : '1.5px solid rgba(255,255,255,0.15)',
                  background: filter===t ? '#fff' : 'transparent',
                  color: filter===t ? '#000' : 'rgba(255,255,255,0.5)',
                  borderRadius:999, padding:'8px 18px',
                  fontFamily:"'JetBrains Mono',monospace", fontSize:11,
                  letterSpacing:'0.06em', cursor:'pointer', transition:'all 0.2s',
                }}>{t}</button>
              ))}
            </div>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:20 }}>
            {filtered.map((rec,i) => (
              <div key={i} onClick={() => setPlayerModal(rec)}
                style={{ borderRadius:20, overflow:'hidden', cursor:'pointer', transition:'transform 0.2s' }}
                onMouseEnter={e=>e.currentTarget.style.transform='scale(1.02)'}
                onMouseLeave={e=>e.currentTarget.style.transform=''}>
                <div style={{ background:rec.thumb, height:180, display:'flex', alignItems:'center', justifyContent:'center', position:'relative' }}>
                  <div style={{ position:'absolute', inset:0 }}><TableGrid color="rgba(255,255,255,0.06)" cellSize={35}/></div>
                  <div style={{ width:56, height:56, borderRadius:'50%', background:'rgba(255,255,255,0.15)', display:'flex', alignItems:'center', justifyContent:'center', border:'2px solid rgba(255,255,255,0.3)', position:'relative', zIndex:2 }}>
                    <span style={{ color:'#fff', fontSize:22, marginLeft:4 }}>▶</span>
                  </div>
                  <div style={{ position:'absolute', bottom:10, right:12, fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,0.8)', background:'rgba(0,0,0,0.5)', padding:'3px 7px', borderRadius:4 }}>{rec.duration}</div>
                  <div style={{ position:'absolute', top:10, left:12, fontFamily:"'JetBrains Mono',monospace", fontSize:9, color:'#fff', background:'rgba(0,0,0,0.5)', padding:'3px 7px', borderRadius:4, letterSpacing:'0.06em' }}>{rec.type}</div>
                </div>
                <div style={{ background:'#1a1a1a', padding:'16px 18px' }}>
                  <div style={{ fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:15, color:'#fff', marginBottom:6 }}>{rec.players}</div>
                  <div style={{ display:'flex', justifyContent:'space-between' }}>
                    <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'#666' }}>{rec.date}</span>
                    {rec.score !== '—' && <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color: KP_COLORS.blue, fontWeight:700 }}>{rec.score}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Player Modal */}
      {playerModal && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.92)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:999, padding:24 }} onClick={() => setPlayerModal(null)}>
          <div style={{ background:'#111', borderRadius:24, padding:32, maxWidth:680, width:'100%' }} onClick={e=>e.stopPropagation()}>
            <div style={{ background: playerModal.thumb, borderRadius:16, height:320, display:'flex', alignItems:'center', justifyContent:'center', position:'relative', marginBottom:24 }}>
              <div style={{ position:'absolute', inset:0 }}><TableGrid color="rgba(255,255,255,0.05)" cellSize={40}/></div>
              <div style={{ width:72, height:72, borderRadius:'50%', background:'rgba(255,255,255,0.2)', display:'flex', alignItems:'center', justifyContent:'center', border:'2px solid rgba(255,255,255,0.4)', position:'relative', zIndex:2 }}>
                <span style={{ color:'#fff', fontSize:28, marginLeft:6 }}>▶</span>
              </div>
            </div>
            <div style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:22, color:'#fff', marginBottom:8 }}>{playerModal.players}</div>
            <div style={{ display:'flex', gap:20, marginBottom:24 }}>
              <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:'#666' }}>{playerModal.date} · {playerModal.duration}</span>
              {playerModal.score !== '—' && <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color: KP_COLORS.blue, fontWeight:700 }}>Счёт {playerModal.score}</span>}
            </div>
            <button onClick={() => setPlayerModal(null)} style={{ background: KP_COLORS.red, color:'#fff', border:'none', borderRadius:999, padding:'12px 32px', fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:14, cursor:'pointer' }}>Закрыть</button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes livePulse { 0%,100%{opacity:1;transform:scale(1);} 50%{opacity:0.4;transform:scale(1.3);} }
      `}</style>
    </div>
  );
}

Object.assign(window, { AccountPage, BroadcastsPage });
