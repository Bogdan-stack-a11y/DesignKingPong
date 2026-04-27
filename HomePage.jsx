// KING PONG — Home Page

function useScrollReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); });
    }, { threshold: 0.12 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function HeroBlock({ setPage }) {
  const [titleVisible, setTitleVisible] = React.useState(false);
  React.useEffect(() => { setTimeout(() => setTitleVisible(true), 100); }, []);

  const lines = ['СОВРЕМЕННЫЙ', 'КЛУБ', 'НАСТОЛЬНОГО', 'ТЕННИСА'];

  return (
    <section style={{ position:'relative', minHeight:'100vh', background: KP_COLORS.blue, display:'flex', alignItems:'center', overflow:'hidden' }}>
      <TableGrid color="rgba(255,255,255,0.07)" cellSize={72}/>
      <DashedArc color="rgba(255,255,255,0.25)" style={{ width:600, height:300, top:'10%', right:'-5%' }}/>
      <DashedArc color="rgba(255,255,255,0.15)" style={{ width:400, height:200, bottom:'15%', left:'5%', transform:'scaleX(-1)' }}/>

      {/* Floating ball */}
      <div style={{
        position:'absolute', top:'22%', right:'18%',
        width:32, height:32, borderRadius:'50%',
        background:'#fff', opacity:0.9,
        animation:'floatBall 3s ease-in-out infinite',
        boxShadow:'0 0 0 6px rgba(255,255,255,0.15)',
      }}/>

      {/* Watermark logo */}
      <div style={{ position:'absolute', right:'-40px', bottom:'-40px', opacity:0.04, pointerEvents:'none' }}>
        <KPLogo color="#fff" size={480}/>
      </div>

      <div style={{ position:'relative', zIndex:2, maxWidth:1440, margin:'0 auto', padding:'160px 40px 120px', width:'100%' }}>
        <MonoLabel color="rgba(255,255,255,0.5)">KING PONG / РОСТОВ-НА-ДОНУ / EST. 2025</MonoLabel>

        <h1 style={{
          fontFamily:"'Manrope',sans-serif", fontWeight:800, color:'#fff',
          fontSize:'clamp(52px, 8vw, 112px)', lineHeight:1.0, letterSpacing:'-0.03em',
          marginBottom:32, marginTop:16,
        }}>
          {lines.map((line, i) => (
            <div key={i} style={{
              overflow:'hidden', display:'block',
            }}>
              <span style={{
                display:'block',
                transform: titleVisible ? 'translateY(0)' : 'translateY(110%)',
                opacity: titleVisible ? 1 : 0,
                transition: `transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i*0.1}s, opacity 0.5s ease ${i*0.1}s`,
              }}>{line}</span>
            </div>
          ))}
        </h1>

        <p style={{
          fontFamily:"'Manrope',sans-serif", fontSize:'clamp(16px,2vw,22px)',
          color:'rgba(255,255,255,0.75)', marginBottom:48, maxWidth:560,
          opacity: titleVisible ? 1 : 0,
          transform: titleVisible ? 'none' : 'translateY(20px)',
          transition:'opacity 0.6s ease 0.5s, transform 0.6s ease 0.5s',
        }}>
          Для детей, взрослых, любителей и профи. Приходи за драйвом и новыми знакомствами.
        </p>

        <div style={{ display:'flex', gap:16, flexWrap:'wrap',
          opacity: titleVisible ? 1 : 0,
          transition:'opacity 0.6s ease 0.65s',
        }}>
          <a href="https://n1689687.yclients.com/?utm_source=site" target="_blank" rel="noreferrer">
            <button style={{
              background:'#fff', color: KP_COLORS.blue, border:'none',
              borderRadius:999, padding:'16px 36px',
              fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:15,
              cursor:'pointer', transition:'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e=>{e.currentTarget.style.transform='scale(1.03)';e.currentTarget.style.boxShadow='0 8px 32px rgba(0,0,0,0.2)';}}
            onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='';}}
            >Забронировать стол →</button>
          </a>
          <button onClick={() => setPage('schedule')} style={{
            background:'transparent', color:'#fff',
            border:'2px solid rgba(255,255,255,0.7)', borderRadius:999, padding:'16px 36px',
            fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:15,
            cursor:'pointer', transition:'border-color 0.2s, background 0.2s',
          }}
          onMouseEnter={e=>{e.currentTarget.style.borderColor='#fff';e.currentTarget.style.background='rgba(255,255,255,0.1)';}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.7)';e.currentTarget.style.background='transparent';}}
          >Посмотреть расписание</button>
        </div>
      </div>

      <style>{`
        @keyframes floatBall {
          0%,100% { transform:translateY(0) rotate(0deg); }
          50% { transform:translateY(-18px) rotate(15deg); }
        }
      `}</style>
    </section>
  );
}

function AdvantagesBlock() {
  useScrollReveal();
  const cards = [
    { icon:'⊞', title:'Аренда столов и клуба', text:'Аренда профессиональных столов и клуба целиком для своих событий.' },
    { icon:'◎', title:'Тренировки для всех', text:'Для детей и взрослых любого уровня — от первых ударов до профи.' },
    { icon:'◈', title:'Турниры каждую неделю', text:'Еженедельные турниры и мероприятия. Драйв, азарт, новые знакомства.' },
    { icon:'⊡', title:'Комфортная инфраструктура', text:'Раздевалки с душевыми, фудкорт и зона co-working.' },
    { icon:'◉', title:'Видеозапись и статистика', text:'Система видеозаписи и статистики матчей. Анализируй и расти.' },
    { icon:'◌', title:'Активное комьюнити', text:'Сильное теннисное сообщество. Сюда приходят за «своими».' },
  ];

  return (
    <section style={{ background: KP_COLORS.cream, padding:'140px 40px' }}>
      <div style={{ maxWidth:1440, margin:'0 auto' }}>
        <MonoLabel color={KP_COLORS.red}>// 01 — ПРЕИМУЩЕСТВА</MonoLabel>
        <h2 className="reveal" style={{
          fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:'clamp(36px,5vw,64px)',
          color: KP_COLORS.black, letterSpacing:'-0.03em', marginBottom:72, maxWidth:700, lineHeight:1.1,
        }}>Всё, что нужно для игры и роста</h2>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:24 }}>
          {cards.map((card, i) => (
            <AdvCard key={i} card={card} num={String(i+1).padStart(2,'0')} delay={i*0.08}/>
          ))}
        </div>

        <a href="https://t.me/kingpongru?utm_source=site" target="_blank" rel="noreferrer" style={{ display:'block', marginTop:40 }}>
          <button style={{
            width:'100%', padding:'22px', borderRadius:16,
            background: KP_COLORS.blue, color:'#fff', border:'none',
            fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:18,
            cursor:'pointer', transition:'background 0.2s, transform 0.2s',
          }}
          onMouseEnter={e=>{e.currentTarget.style.background=KP_COLORS.red;e.currentTarget.style.transform='scale(1.01)';}}
          onMouseLeave={e=>{e.currentTarget.style.background=KP_COLORS.blue;e.currentTarget.style.transform='';}}
          >Вступить в комьюнити KING PONG →</button>
        </a>
      </div>
    </section>
  );
}

function AdvCard({ card, num, delay }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div className="reveal" style={{
      background:'#fff',
      border: hovered ? `2px solid ${KP_COLORS.blue}` : '2px solid #000',
      borderRadius:24, padding:'32px 28px',
      transition:'transform 0.25s, border-color 0.2s, box-shadow 0.25s',
      transform: hovered ? 'translateY(-4px) rotate(-0.5deg)' : 'none',
      boxShadow: hovered ? '0 12px 40px rgba(0,75,255,0.12)' : 'none',
      position:'relative', cursor:'default',
      animationDelay: delay+'s',
    }}
    onMouseEnter={() => setHovered(true)}
    onMouseLeave={() => setHovered(false)}
    >
      {hovered && <span style={{ position:'absolute', top:20, right:20, fontFamily:"'Manrope',sans-serif", fontSize:20, color: KP_COLORS.blue }}>↗</span>}
      <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:32, fontWeight:700, color: KP_COLORS.red, marginBottom:12 }}>{num}</div>
      <div style={{ fontSize:28, marginBottom:12, color: KP_COLORS.blue }}>{card.icon}</div>
      <h3 style={{ fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:20, color:'#000', marginBottom:8 }}>{card.title}</h3>
      <p style={{ fontFamily:"'Manrope',sans-serif", fontSize:15, color:'#555', lineHeight:1.6 }}>{card.text}</p>
    </div>
  );
}

function GalleryBlock() {
  const items = [
    { size:'large', label:'MATCH 01', sub:'SATURDAY 5:59 PM' },
    { size:'small', label:'TRAINING', sub:'RTTF 1450' },
    { size:'small', label:'MATCH 02', sub:'TUESDAY 7:30 PM' },
    { size:'medium', label:'COMMUNITY', sub:'SUNDAY 12:00 PM' },
    { size:'small', label:'MATCH 03', sub:'FRIDAY 8:00 PM' },
    { size:'medium', label:'TRAINING', sub:'WEDNESDAY 6:00 PM' },
  ];

  const getStyle = (size) => {
    if (size==='large') return { gridColumn:'span 2', gridRow:'span 2', minHeight:400 };
    if (size==='medium') return { gridColumn:'span 1', gridRow:'span 2', minHeight:300 };
    return { minHeight:200 };
  };

  const colors = [KP_COLORS.blue, KP_COLORS.red, '#333', KP_COLORS.blue, KP_COLORS.red, '#222'];

  return (
    <section style={{ background:'#fff', padding:'140px 40px' }}>
      <div style={{ maxWidth:1440, margin:'0 auto' }}>
        <MonoLabel color={KP_COLORS.blue}>// 02 — АТМОСФЕРА</MonoLabel>
        <h2 className="reveal" style={{
          fontFamily:"'Manrope',sans-serif", fontWeight:800,
          fontSize:'clamp(36px,5vw,64px)', color:'#000',
          letterSpacing:'-0.03em', marginBottom:56,
        }}>Так выглядит наш клуб</h2>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:16, position:'relative' }}>
          {items.map((item, i) => (
            <div key={i} className="reveal" style={{
              ...getStyle(item.size),
              background: colors[i],
              borderRadius:20, overflow:'hidden', position:'relative',
              display:'flex', flexDirection:'column', justifyContent:'flex-end',
              padding:24,
              transition:'transform 0.3s',
              cursor:'pointer',
            }}
            onMouseEnter={e=>e.currentTarget.style.transform='scale(1.01)'}
            onMouseLeave={e=>e.currentTarget.style.transform=''}
            >
              {/* Striped placeholder */}
              <div style={{
                position:'absolute', inset:0,
                backgroundImage:`repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 12px)`,
              }}/>
              {/* Table grid subtle */}
              <div style={{ position:'absolute', inset:0, opacity:0.15 }}>
                <TableGrid color="rgba(255,255,255,0.4)" cellSize={40}/>
              </div>
              {/* Placeholder label */}
              <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-60%)', textAlign:'center', opacity:0.3 }}>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'#fff', letterSpacing:'0.1em' }}>
                  [ фото клуба ]
                </div>
              </div>
              <div style={{ position:'relative', zIndex:2 }}>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:13, fontWeight:700, color:'#fff', letterSpacing:'0.06em' }}>{item.label}</div>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,0.6)', letterSpacing:'0.06em' }}>{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingBlock() {
  const [modal, setModal] = React.useState(false);
  const prices = [
    { name:'Аренда стола', detail:'1 час · до 4 человек', price:'от 500 ₽', url:'https://n1689687.yclients.com/?utm_source=site', bg: KP_COLORS.blue },
    { name:'Тренировка детская', detail:'Групповая · 1,5 часа', price:'от 1 100 ₽', url:'https://n1836711.yclients.com/?utm_source=site', bg:'#fff', dark:true },
    { name:'Тренировка взрослая', detail:'Групповая · 1,5 часа', price:'от 1 200 ₽', url:'https://n1836711.yclients.com/?utm_source=site', bg: KP_COLORS.red },
    { name:'Индивидуальная', detail:'1 час · с тренером', price:'от 1 500 ₽', url:null, bg:'#fff', dark:true },
    { name:'Лесенка', detail:'1,5 часа · рейтинговый формат', price:'600 ₽', url:'https://n1824933.yclients.com/?utm_source=site', bg: KP_COLORS.red },
    { name:'Турнир', detail:'3 часа · соревновательный', price:'700 ₽', url:'https://n1824933.yclients.com/?utm_source=site', bg: KP_COLORS.blue },
  ];

  return (
    <section style={{ background:'#000', padding:'140px 40px', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:0, opacity:0.04 }}><TableGrid color="#fff" cellSize={80}/></div>

      <div style={{ maxWidth:1440, margin:'0 auto', position:'relative', zIndex:2 }}>
        <MonoLabel color="rgba(255,255,255,0.4)">// 03 — ТАРИФЫ</MonoLabel>
        <h2 className="reveal" style={{
          fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:'clamp(36px,5vw,64px)',
          color:'#fff', letterSpacing:'-0.03em', marginBottom:72,
        }}>Выбирай свой формат</h2>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:20 }}>
          {prices.map((p, i) => <PriceCard key={i} p={p} onIndividual={() => setModal(true)}/>)}
        </div>
      </div>

      {modal && (
        <div style={{
          position:'fixed', inset:0, background:'rgba(0,0,0,0.7)',
          display:'flex', alignItems:'center', justifyContent:'center', zIndex:999, padding:24,
        }} onClick={() => setModal(false)}>
          <div style={{ background:'#fff', borderRadius:24, padding:40, maxWidth:440, width:'100%' }} onClick={e=>e.stopPropagation()}>
            <h3 style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:24, marginBottom:12 }}>Индивидуальные тренировки</h3>
            <p style={{ fontFamily:"'Manrope',sans-serif", fontSize:15, color:'#555', lineHeight:1.7, marginBottom:24 }}>
              Запись на индивидуальные тренировки осуществляется через менеджера клуба
            </p>
            <p style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:18, color: KP_COLORS.blue, marginBottom:32 }}>
              +7 (929) 820-02-20
            </p>
            <div style={{ display:'flex', gap:12 }}>
              <a href="https://wa.me/79298200220" target="_blank" rel="noreferrer" style={{ flex:1 }}>
                <button style={{ width:'100%', background: KP_COLORS.blue, color:'#fff', border:'none', borderRadius:999, padding:'14px', fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:14, cursor:'pointer' }}>Написать в мессенджер</button>
              </a>
              <button onClick={() => setModal(false)} style={{ background:'none', border:'2px solid #ddd', borderRadius:999, padding:'14px 20px', cursor:'pointer', fontFamily:"'Manrope',sans-serif", fontSize:14 }}>Закрыть</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function PriceCard({ p, onIndividual }) {
  const [hov, setHov] = React.useState(false);
  const dark = !p.dark;
  const textColor = dark ? '#fff' : '#000';
  const subColor = dark ? 'rgba(255,255,255,0.65)' : '#666';

  return (
    <div className="reveal" style={{
      background: p.bg,
      border: p.dark ? '2px solid #e0e0e0' : 'none',
      borderRadius:24, padding:'36px 28px',
      display:'flex', flexDirection:'column',
      transition:'transform 0.25s, box-shadow 0.25s',
      transform: hov ? 'translateY(-4px)' : 'none',
      boxShadow: hov ? '0 16px 48px rgba(0,0,0,0.25)' : 'none',
      cursor:'pointer', position:'relative', overflow:'hidden',
    }}
    onMouseEnter={() => setHov(true)}
    onMouseLeave={() => setHov(false)}
    >
      <h3 style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:22, color:textColor, marginBottom:6 }}>{p.name}</h3>
      <p style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:subColor, letterSpacing:'0.04em', marginBottom:'auto', paddingBottom:28 }}>{p.detail}</p>
      <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:36, color:textColor, marginBottom:20 }}>{p.price}</div>
      <div onClick={p.url ? () => window.open(p.url,'_blank') : onIndividual}
        style={{ display:'flex', alignItems:'center', gap:8,
          fontFamily:"'Manrope',sans-serif", fontSize:14, fontWeight:700, color:textColor,
          transition:'gap 0.2s',
        }}>
        Записаться
        <span style={{ transform: hov ? 'translateX(6px)' : 'none', transition:'transform 0.2s', display:'inline-block' }}>→</span>
      </div>
    </div>
  );
}

function ReviewsBlock() {
  const reviews = [
    { name:'Алексей М.', rating:5, date:'2025-03-14', text:'Отличный клуб! Столы топовые, тренер профессиональный. Хожу уже 3 месяца — прогресс заметен. Атмосфера дружелюбная, приходишь как домой.' },
    { name:'Мария К.', rating:5, date:'2025-02-28', text:'Записалась на групповые тренировки, хотя раньше вообще не играла. Тренер нашёл подход, объяснил базу. Теперь хожу на лесенки — это такой кайф!' },
    { name:'Дмитрий П.', rating:5, date:'2025-04-01', text:'Классное место для всей семьи. Привожу сына на детские тренировки, сам арендую стол с коллегами. Всё чисто, удобно, видеозапись — отдельный плюс.' },
    { name:'Анна С.', rating:5, date:'2025-04-10', text:'Участвовала в турнире — организация на уровне! Приятная компания, честные правила, призы. Обязательно приду снова.' },
  ];

  const [idx, setIdx] = React.useState(0);

  return (
    <section style={{ background: KP_COLORS.cream, padding:'140px 40px', overflow:'hidden' }}>
      <div style={{ maxWidth:1440, margin:'0 auto' }}>
        <MonoLabel color={KP_COLORS.red}>// 04 — ОТЗЫВЫ</MonoLabel>
        <h2 className="reveal" style={{ fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:'clamp(36px,5vw,64px)', color:'#000', letterSpacing:'-0.03em', marginBottom:56 }}>Отзывы наших гостей</h2>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:24 }}>
          {reviews.map((r, i) => (
            <div key={i} className="reveal" style={{ background:'#fff', borderRadius:24, padding:32, border:'1px solid rgba(0,0,0,0.06)' }}>
              <div style={{ display:'flex', gap:4, marginBottom:16 }}>
                {[...Array(r.rating)].map((_,j) => <span key={j} style={{ color: KP_COLORS.red, fontSize:18 }}>★</span>)}
              </div>
              <p style={{ fontFamily:"'Manrope',sans-serif", fontSize:15, color:'#333', lineHeight:1.7, marginBottom:20 }}>"{r.text}"</p>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontFamily:"'Manrope',sans-serif", fontWeight:700, fontSize:14, color:'#000' }}>{r.name}</span>
                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'#aaa' }}>{r.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MapBlock() {
  const yandexUrl = 'https://yandex.ru/map-widget/v1/?ll=39.7508%2C47.2094&z=16&pt=39.7508%2C47.2094%2Cpm2rdm&l=map';
  const mapsLink = 'https://yandex.ru/maps/?text=г.+Ростов-на-Дону%2C+ул.+50-летия+Ростсельмаша+1%2F52';

  return (
    <section style={{ background: '#fff', paddingTop: 120, overflow: 'hidden' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 40px 64px' }}>
        <MonoLabel color={KP_COLORS.red}>// 05 — АДРЕС</MonoLabel>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24, marginBottom: 48 }}>
          <h2 className="reveal" style={{
            fontFamily: "'Manrope',sans-serif", fontWeight: 800,
            fontSize: 'clamp(36px,5vw,72px)', color: KP_COLORS.red,
            letterSpacing: '-0.03em', lineHeight: 1,
          }}>КАК НАС НАЙТИ</h2>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontFamily: "'Manrope',sans-serif", fontSize: 16, color: '#555', lineHeight: 1.7 }}>
              г. Ростов-на-Дону<br/>
              ул. 50-летия Ростсельмаша, 1/52
            </p>
            <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: KP_COLORS.red, marginTop: 6, letterSpacing: '0.06em' }}>
              Ежедневно · 10:00 — 22:00
            </p>
          </div>
        </div>
      </div>

      {/* Full-width map with red tint */}
      <div style={{ position: 'relative', width: '100%', height: 480 }}>
        {/* Yandex map iframe */}
        <iframe
          src={yandexUrl}
          title="KING PONG на карте"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none', display: 'block' }}
          allowFullScreen
        />
        {/* Red tint overlay — mix-blend-mode: multiply makes map look like reference */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'rgba(216,18,51,0.25)',
          mixBlendMode: 'multiply',
          zIndex: 2,
        }}/>

        {/* Markers */}
        <div style={{
          position: 'absolute', top: '38%', left: '56%', zIndex: 3, transform: 'translate(-50%,-100%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none',
        }}>
          <div style={{
            background: '#fff', border: `2px solid ${KP_COLORS.red}`, borderRadius: 999,
            padding: '6px 14px', whiteSpace: 'nowrap',
            fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: KP_COLORS.red,
            fontWeight: 700, letterSpacing: '0.04em', boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
          }}>⊙ Вход пешком или такси</div>
          <div style={{ width: 2, height: 12, background: KP_COLORS.red }}/>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: KP_COLORS.red }}/>
        </div>

        <div style={{
          position: 'absolute', top: '60%', left: '52%', zIndex: 3, transform: 'translate(-50%,-100%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none',
        }}>
          <div style={{
            background: '#fff', border: `2px solid ${KP_COLORS.black}`, borderRadius: 999,
            padding: '6px 14px', whiteSpace: 'nowrap',
            fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: KP_COLORS.black,
            fontWeight: 700, letterSpacing: '0.04em', boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
          }}>⊙ Въезд на личном авто</div>
          <div style={{ width: 2, height: 12, background: '#000' }}/>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#000' }}/>
        </div>

        {/* Open in Maps button */}
        <a href={mapsLink} target="_blank" rel="noreferrer" style={{
          position: 'absolute', bottom: 20, left: 24, zIndex: 4,
        }}>
          <button style={{
            background: '#fff', color: '#000', border: 'none', borderRadius: 999,
            padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 8,
            fontFamily: "'Manrope',sans-serif", fontWeight: 700, fontSize: 13,
            boxShadow: '0 4px 20px rgba(0,0,0,0.18)', cursor: 'pointer',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
          onMouseLeave={e => e.currentTarget.style.transform = ''}
          >
            <span style={{ fontSize: 16 }}>📍</span>
            Открыть в Яндекс Картах
          </button>
        </a>
      </div>
    </section>
  );
}

function CtaBlock({ setPage }) {
  return (
    <section style={{ position:'relative', background: KP_COLORS.red, padding:'160px 40px', overflow:'hidden', textAlign:'center' }}>
      <div style={{ position:'absolute', inset:0 }}><TableGrid color="rgba(255,255,255,0.08)" cellSize={64}/></div>
      <div style={{ position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)', opacity:0.06, pointerEvents:'none' }}>
        <KPLogo color="#fff" size={600}/>
      </div>
      <div style={{ position:'relative', zIndex:2 }}>
        <h2 className="reveal" style={{
          fontFamily:"'Manrope',sans-serif", fontWeight:800,
          fontSize:'clamp(48px,8vw,120px)', color:'#fff',
          letterSpacing:'-0.04em', lineHeight:0.95, marginBottom:32,
        }}>Твой стол<br/>ждёт тебя</h2>
        <p style={{ fontFamily:"'Manrope',sans-serif", fontSize:20, color:'rgba(255,255,255,0.8)', marginBottom:48 }}>
          Бронируй слот онлайн, приходи и заряжайся энергией.
        </p>
        <a href="https://n1689687.yclients.com/?utm_source=site" target="_blank" rel="noreferrer">
          <button style={{
            background:'#fff', color: KP_COLORS.red, border:'none',
            borderRadius:999, padding:'20px 56px',
            fontFamily:"'Manrope',sans-serif", fontWeight:800, fontSize:18,
            cursor:'pointer', transition:'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={e=>{e.currentTarget.style.transform='scale(1.05)';e.currentTarget.style.boxShadow='0 16px 48px rgba(0,0,0,0.2)';}}
          onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='';}}
          >Забронировать</button>
        </a>
      </div>
    </section>
  );
}

function HomePage({ setPage }) {
  React.useEffect(() => { window.scrollTo(0,0); }, []);
  return (
    <div>
      <HeroBlock setPage={setPage}/>
      <AdvantagesBlock/>
      <GalleryBlock/>
      <PricingBlock/>
      <ReviewsBlock/>
      <MapBlock/>
      <CtaBlock setPage={setPage}/>
    </div>
  );
}

Object.assign(window, { HomePage });
