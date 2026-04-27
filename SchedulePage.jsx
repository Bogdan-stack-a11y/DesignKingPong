// KING PONG — Schedule Page

function SchedulePage() {
  React.useEffect(() => { window.scrollTo(0,0); }, []);
  const [activeTab, setActiveTab] = React.useState('ВСЁ');
  const [weekOffset, setWeekOffset] = React.useState(0);

  const tabs = ['ВСЁ','ГРУППОВЫЕ','ЛЕСЕНКИ','ТУРНИРЫ','ДЕТСКИЕ','ВЗРОСЛЫЕ'];

  const days = ['ПН','ВТ','СР','ЧТ','ПТ','СБ','ВС'];

  // Generate week dates
  const getWeekDates = (offset) => {
    const today = new Date();
    const monday = new Date(today);
    monday.setDate(today.getDate() - today.getDay() + 1 + offset * 7);
    return days.map((d, i) => {
      const dt = new Date(monday);
      dt.setDate(monday.getDate() + i);
      return { day: d, date: dt.getDate(), month: dt.getMonth()+1, full: dt };
    });
  };

  const weekDates = getWeekDates(weekOffset);

  const events = [
    { day:0, time:'10:00', name:'Групповая тренировка', type:'training', level:'Взрослые', trainer:'Иван П.', spots:4, url:'https://n1836711.yclients.com/?utm_source=site' },
    { day:0, time:'18:00', name:'Лесенка', type:'ladder', level:'Все уровни', trainer:'', spots:8, url:'https://n1824933.yclients.com/?utm_source=site' },
    { day:1, time:'09:30', name:'Детская тренировка', type:'training-kids', level:'Дети 8–14 лет', trainer:'Сергей К.', spots:6, url:'https://n1836711.yclients.com/?utm_source=site' },
    { day:1, time:'19:00', name:'Групповая тренировка', type:'training', level:'Взрослые', trainer:'Иван П.', spots:3, url:'https://n1836711.yclients.com/?utm_source=site' },
    { day:2, time:'10:00', name:'Групповая тренировка', type:'training', level:'Взрослые', trainer:'Анна М.', spots:5, url:'https://n1836711.yclients.com/?utm_source=site' },
    { day:2, time:'17:00', name:'Детская тренировка', type:'training-kids', level:'Дети 6–10 лет', trainer:'Сергей К.', spots:2, url:'https://n1836711.yclients.com/?utm_source=site' },
    { day:3, time:'12:00', name:'Лесенка', type:'ladder', level:'Все уровни', trainer:'', spots:12, url:'https://n1824933.yclients.com/?utm_source=site' },
    { day:3, time:'19:30', name:'Групповая тренировка', type:'training', level:'Взрослые', trainer:'Иван П.', spots:0, url:'https://n1836711.yclients.com/?utm_source=site' },
    { day:4, time:'10:00', name:'Детская тренировка', type:'training-kids', level:'Дети 8–14 лет', trainer:'Анна М.', spots:4, url:'https://n1836711.yclients.com/?utm_source=site' },
    { day:4, time:'20:00', name:'Турнир', type:'tournament', level:'Любители', trainer:'', spots:16, url:'https://n1824933.yclients.com/?utm_source=site' },
    { day:5, time:'11:00', name:'Групповая тренировка', type:'training', level:'Взрослые', trainer:'Сергей К.', spots:7, url:'https://n1836711.yclients.com/?utm_source=site' },
    { day:5, time:'16:00', name:'Детская тренировка', type:'training-kids', level:'Дети 8–16 лет', trainer:'Иван П.', spots:3, url:'https://n1836711.yclients.com/?utm_source=site' },
    { day:6, time:'12:00', name:'Турнир', type:'tournament', level:'Открытый', trainer:'', spots:20, url:'https://n1824933.yclients.com/?utm_source=site' },
    { day:6, time:'17:00', name:'Лесенка', type:'ladder', level:'Все уровни', trainer:'', spots:10, url:'https://n1824933.yclients.com/?utm_source=site' },
  ];

  const typeColor = {
    'training': KP_COLORS.blue,
    'training-kids': '#7B2FBE',
    'ladder': KP_COLORS.black,
    'tournament': KP_COLORS.red,
  };

  const typeLabel = {
    'training': 'ТРЕНИРОВКА',
    'training-kids': 'ДЕТСКАЯ',
    'ladder': 'ЛЕСЕНКА',
    'tournament': 'ТУРНИР',
  };

  const tabFilter = (ev) => {
    if (activeTab === 'ВСЁ') return true;
    if (activeTab === 'ГРУППОВЫЕ') return ev.type === 'training' || ev.type === 'training-kids';
    if (activeTab === 'ЛЕСЕНКИ') return ev.type === 'ladder';
    if (activeTab === 'ТУРНИРЫ') return ev.type === 'tournament';
    if (activeTab === 'ДЕТСКИЕ') return ev.type === 'training-kids';
    if (activeTab === 'ВЗРОСЛЫЕ') return ev.type === 'training';
    return true;
  };

  const formatMonth = (m) => ['','ЯНВ','ФЕВ','МАР','АПР','МАЙ','ИЮН','ИЮЛ','АВГ','СЕН','ОКТ','НОЯ','ДЕК'][m];

  return (
    <div style={{ paddingTop: 72, minHeight:'100vh', background:'#fff' }}>
      {/* Hero */}
      <div style={{ background: KP_COLORS.blue, padding:'80px 40px 64px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0 }}><TableGrid color="rgba(255,255,255,0.07)" cellSize={60}/></div>
        <DashedArc color="rgba(255,255,255,0.2)" style={{ width:500, height:250, top:0, right:0 }}/>
        <div style={{ maxWidth:1440, margin:'0 auto', position:'relative', zIndex:2 }}>
          <MonoLabel color="rgba(255,255,255,0.5)">// РАСПИСАНИЕ</MonoLabel>
          <h1 style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:'clamp(40px,6vw,80px)', color:'#fff', letterSpacing:'-0.03em', marginBottom:16 }}>Расписание клуба</h1>
          <p style={{ fontFamily:"'Manrope',sans-serif", fontSize:18, color:'rgba(255,255,255,0.75)' }}>Выбирай тренировку, лесенку или турнир — и записывайся в один клик.</p>
        </div>
      </div>

      <div style={{ maxWidth:1440, margin:'0 auto', padding:'48px 40px' }}>
        {/* Tabs + week nav */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16, marginBottom:40 }}>
          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            {tabs.map(t => (
              <button key={t} onClick={() => setActiveTab(t)} style={{
                border: activeTab===t ? 'none' : `1.5px solid #ddd`,
                background: activeTab===t ? KP_COLORS.blue : 'transparent',
                color: activeTab===t ? '#fff' : '#555',
                borderRadius:999, padding:'8px 18px',
                fontFamily:"'JetBrains Mono',monospace", fontSize:11,
                letterSpacing:'0.06em', cursor:'pointer',
                transition:'all 0.2s',
              }}>{t}</button>
            ))}
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <button onClick={() => setWeekOffset(w => w-1)} style={{ border:'1.5px solid #ddd', background:'transparent', borderRadius:999, padding:'8px 16px', cursor:'pointer', fontFamily:"'Manrope',sans-serif", fontSize:14 }}>← Пред.</button>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:'#888', whiteSpace:'nowrap' }}>
              {weekDates[0].date} {formatMonth(weekDates[0].month)} — {weekDates[6].date} {formatMonth(weekDates[6].month)}
            </span>
            <button onClick={() => setWeekOffset(w => w+1)} style={{ border:'1.5px solid #ddd', background:'transparent', borderRadius:999, padding:'8px 16px', cursor:'pointer', fontFamily:"'Manrope',sans-serif", fontSize:14 }}>След. →</button>
          </div>
        </div>

        {/* Week grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:12, position:'relative' }}>
          {weekDates.map((wd, di) => {
            const dayEvents = events.filter(ev => ev.day === di && tabFilter(ev));
            const isToday = weekOffset === 0 && di === new Date().getDay()-1;
            return (
              <div key={di} style={{ minWidth:0 }}>
                {/* Day header */}
                <div style={{
                  background: isToday ? KP_COLORS.blue : '#f5f5f5',
                  borderRadius:16, padding:'20px 8px', textAlign:'center', marginBottom:12,
                  border: isToday ? 'none' : '1.5px solid #eee',
                }}>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color: isToday ? 'rgba(255,255,255,0.7)' : '#999', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:4 }}>{wd.day}</div>
                  <div style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:36, color: isToday ? '#fff' : '#000', lineHeight:1 }}>{wd.date}</div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color: isToday ? 'rgba(255,255,255,0.6)' : '#bbb', marginTop:6, letterSpacing:'0.06em' }}>{formatMonth(wd.month)}</div>
                </div>

                {/* Events */}
                <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                  {dayEvents.map((ev, ei) => (
                    <EventCard key={ei} ev={ev} typeColor={typeColor} typeLabel={typeLabel}/>
                  ))}
                  {dayEvents.length === 0 && (
                    <div style={{ padding:'16px 8px', textAlign:'center', fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'#ccc', letterSpacing:'0.05em' }}>—</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function EventCard({ ev, typeColor, typeLabel }) {
  const [hov, setHov] = React.useState(false);
  const color = typeColor[ev.type];
  return (
    <div onClick={() => window.open(ev.url,'_blank')}
      style={{
        borderRadius:10, padding:'10px 10px 10px 14px', background:'#fff',
        borderLeft: `3px solid ${color}`,
        boxShadow: hov ? '0 6px 20px rgba(0,0,0,0.1)' : '0 2px 8px rgba(0,0,0,0.05)',
        transform: hov ? 'translateY(-2px)' : 'none',
        transition:'transform 0.2s, box-shadow 0.2s',
        cursor:'pointer', border: `1px solid rgba(0,0,0,0.06)`,
        borderLeftColor: color, borderLeftWidth: 3,
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:13, color: color, marginBottom:3 }}>{ev.time}</div>
      <div style={{ fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:12, color:'#000', marginBottom:3, lineHeight:1.3 }}>{ev.name}</div>
      <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'#999', letterSpacing:'0.04em', marginBottom:2 }}>{ev.level}</div>
      {ev.trainer && <div style={{ fontFamily:"'Manrope',sans-serif", fontSize:11, color:'#bbb' }}>{ev.trainer}</div>}
      <div style={{ marginTop:4 }}>
        <span style={{
          fontFamily:"'JetBrains Mono',monospace", fontSize:9,
          background: ev.spots === 0 ? '#fee' : '#f0fff4',
          color: ev.spots === 0 ? KP_COLORS.red : '#22c55e',
          borderRadius:4, padding:'2px 5px', letterSpacing:'0.04em',
        }}>
          {ev.spots === 0 ? 'МЕСТ НЕТ' : `${ev.spots} МЕСТ`}
        </span>
      </div>
    </div>
  );
}

Object.assign(window, { SchedulePage });
