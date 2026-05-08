import { useState, useRef } from 'react';

// ── Palette ───────────────────────────────────────────────
const C = {
  bg:    '#edeae2',  // warm beige base
  surf:  '#f4f0e7',  // cream surface (cards, nav)
  card:  '#e8e2d5',  // slightly deeper card
  bdr:   '#d8d2c2',  // warm border
  pri:   '#6b4030',  // espresso brown (accent)
  txt:   '#2a2018',  // dark espresso text
  mut:   '#7a6e5e',  // warm taupe
  dim:   '#9a8e7e',  // lighter taupe
  dimr:  '#b0a494',  // even lighter
  ph:    '#c0b4a4',  // placeholder
  font:  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif',
};

// ── Emotion data ──────────────────────────────────────────
const EMOTIONS = [
  { key:'overwhelmed', name:'Overwhelmed',
    bg:'#f5ece0', bdr:'#e0ceb0', dot:'#d4b890', ico:'#7a5830', rc:'#c8a060',
    Icon:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M4,10Q7,7 10,10Q13,13 16,10Q19,7 22,10"/><path d="M4,15Q7,12 10,15Q13,18 16,15Q19,12 22,15"/></svg> },
  { key:'anxious', name:'Anxious',
    bg:'#e8edf5', bdr:'#bcc8dc', dot:'#b0b8d8', ico:'#303878', rc:'#8090c0',
    Icon:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/></svg> },
  { key:'numb', name:'Numb',
    bg:'#f4f0e7', bdr:'#d8d2c2', dot:'#c0b8a8', ico:'#6a6258', rc:'#a89880',
    Icon:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><line x1="7" y1="12" x2="17" y2="12"/></svg> },
  { key:'lonely', name:'Lonely',
    bg:'#f0e8e4', bdr:'#dcd0c8', dot:'#c0a898', ico:'#6a3828', rc:'#c09080',
    Icon:()=><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="3.5"/></svg> },
  { key:'sad', name:'Sad',
    bg:'#e8edf5', bdr:'#bcc8dc', dot:'#a8b0c8', ico:'#303070', rc:'#8890b8',
    Icon:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M7,10Q12,16 17,10"/></svg> },
  { key:'heavy', name:'Heavy',
    bg:'#f0e8e4', bdr:'#dcd0c8', dot:'#c0b0a0', ico:'#6a5840', rc:'#a89078',
    Icon:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="17"/><polyline points="7,12 12,17 17,12"/></svg> },
  { key:'okay', name:'Okay',
    bg:'#e6f2ec', bdr:'#c0dcd0', dot:'#a8c8b0', ico:'#285838', rc:'#70b890',
    Icon:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="8"/></svg> },
  { key:'hopeful', name:'Hopeful',
    bg:'#f5ece0', bdr:'#e0ceb0', dot:'#d4c090', ico:'#7a5818', rc:'#c8a050',
    Icon:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M5,16Q12,6 19,16"/><line x1="5" y1="19" x2="19" y2="19"/></svg> },
  { key:'exhausted', name:'Exhausted',
    bg:'#f5ece0', bdr:'#e0ceb0', dot:'#c8a888', ico:'#7a4828', rc:'#c09068',
    Icon:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M5,9Q12,18 19,9"/></svg> },
  { key:'grateful', name:'Grateful',
    bg:'#f0e8e4', bdr:'#dcd0c8', dot:'#c8a8b0', ico:'#6a2838', rc:'#c098a8',
    Icon:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/><line x1="7.5" y1="7.5" x2="16.5" y2="16.5"/><line x1="16.5" y1="7.5" x2="7.5" y2="16.5"/></svg> },
];

const RIVER_INIT = [
  { day:'Mon', key:'okay' }, { day:'Tue', key:'sad' },
  { day:'Wed', key:'anxious' }, { day:'Thu', key:'overwhelmed' },
  { day:'Fri', key:'heavy' }, { day:'Sat', key:'numb' },
  { day:'Today', key:null },
];

const SENTENCES = [
  "Today felt heavy in a way I can't explain.",
  "I'm carrying something I didn't choose.",
  "I showed up today. That counts.",
  "I don't have to be okay right now.",
  "The hardest part is just getting through it.",
];

// ── Style helpers ─────────────────────────────────────────
const pad = (extra={}) => ({ padding:'0 18px', ...extra });
const card = (extra={}) => ({ background:C.surf, border:`0.5px solid ${C.bdr}`, borderRadius:'12px', padding:'13px 15px', marginBottom:'8px', ...extra });
const lbl  = { fontSize:'9.5px', textTransform:'uppercase', letterSpacing:'1.6px', color:C.dimr, marginBottom:'10px' };

// ── Nav icons ─────────────────────────────────────────────
const NavIcons = {
  home:    ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{width:21,height:21}}><path d="M4,11L12,4l8,7"/><path d="M9,20v-9h6v9"/><line x1="4" y1="20" x2="20" y2="20"/></svg>,
  week:    ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{width:21,height:21}}><rect x="3" y="5" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/></svg>,
  journal: ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{width:21,height:21}}><path d="M12,20h9"/><path d="M16.5,3.5a2.121,2.121,0,0,1,3,3L7,19l-4,1,1-4Z"/></svg>,
  breathe: ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" style={{width:21,height:21}}><path d="M5,12Q8,8 12,12Q16,16 20,12"/><path d="M5,16Q7,14 9,16"/><path d="M15,8Q17,6 20,8"/></svg>,
  wins:    ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{width:21,height:21}}><polygon points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9"/></svg>,
};

const Check = ({sz=8,col=C.pri})=>(
  <svg viewBox="0 0 12 12" fill="none" stroke={col} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{width:sz,height:sz}}>
    <polyline points="2,6 5,9 10,3"/>
  </svg>
);

const Plus = ()=>(
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{width:14,height:14}}>
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

// ── Components ────────────────────────────────────────────

function Toggle({ on, onToggle }) {
  return (
    <div style={{ background:C.card, border:`0.5px solid ${C.bdr}`, borderRadius:'10px', padding:'9px 13px', display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'16px' }}>
      <span style={{ fontSize:'11px', color:C.dim }}>Low energy mode</span>
      <div onClick={onToggle} style={{ width:'34px', height:'18px', background:on?C.pri:'#d8d2c2', border:`0.5px solid ${on?'#8b6050':'#c0b8a8'}`, borderRadius:'9px', position:'relative', cursor:'pointer', transition:'background .2s', flexShrink:0 }}>
        <div style={{ width:'12px', height:'12px', borderRadius:'50%', background:on?C.surf:'#9a8e7e', position:'absolute', top:'2px', left:on?'18px':'2px', transition:'all .2s' }}/>
      </div>
    </div>
  );
}

function EmotionBtn({ em, selected, onSelect }) {
  return (
    <button onClick={()=>onSelect(em)} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'5px', background:selected?em.bg:C.surf, border:`0.5px solid ${selected?C.pri:C.bdr}`, borderRadius:'12px', padding:'10px 4px', cursor:'pointer', WebkitTapHighlightColor:'transparent', transition:'all .15s' }}>
      <div style={{ width:'26px', height:'26px', borderRadius:'50%', background:em.dot, display:'flex', alignItems:'center', justifyContent:'center', color:em.ico }}>
        <em.Icon/>
      </div>
      <div style={{ fontSize:'8.5px', color:selected?C.pri:C.dim, textAlign:'center', lineHeight:1.2 }}>{em.name}</div>
    </button>
  );
}

// ── Screens ───────────────────────────────────────────────

function HomeScreen({ selEm, onSelect, lowEnergy, onToggleLE, onCrisis }) {
  const visible = lowEnergy ? EMOTIONS.slice(0,5) : EMOTIONS;
  return (
    <div style={{ flex:1, overflowY:'auto', paddingBottom:'80px' }}>
      <div style={pad({ paddingTop:16 })}>
        <Toggle on={lowEnergy} onToggle={onToggleLE}/>
        <div style={{ fontSize:'22px', fontWeight:500, color:C.txt, lineHeight:1.35, marginBottom:'4px' }}>
          {lowEnergy ? 'How are you?' : 'Hi. How are you holding up?'}
        </div>
        <div style={{ fontSize:'13px', color:C.dim, marginBottom:'20px' }}>Tap what feels closest.</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:'6px', marginBottom:'14px' }}>
          {visible.map(em=><EmotionBtn key={em.key} em={em} selected={selEm?.key===em.key} onSelect={onSelect}/>)}
        </div>
        {selEm && (
          <div style={card({ marginBottom:'16px' })}>
            <div style={{ fontSize:'13px', color:C.pri, lineHeight:1.5 }}>Logged · {selEm.name}.</div>
            <div style={{ fontSize:'11px', color:C.dimr, marginTop:'3px' }}>You don't have to explain.</div>
          </div>
        )}
        <div style={lbl}>A quiet thought</div>
        <div style={{ background:C.surf, border:`0.5px solid ${C.bdr}`, borderRadius:'12px', padding:'16px 17px', marginBottom:'18px' }}>
          <div style={{ fontSize:'24px', color:'#c8b89a', fontFamily:'Georgia,serif', lineHeight:1, marginBottom:'2px' }}>"</div>
          <div style={{ fontSize:'13px', color:C.mut, lineHeight:1.8, fontStyle:'italic' }}>You have survived every hard day so far. That is not nothing. That is everything.</div>
        </div>
        <div style={{ textAlign:'center', paddingBottom:'8px' }}>
          <button onClick={onCrisis} style={{ background:'none', border:'none', fontSize:'11px', color:C.dimr, cursor:'pointer', fontFamily:C.font, textDecoration:'underline', textDecorationColor:C.bdr }}>
            I need support right now
          </button>
        </div>
      </div>
    </div>
  );
}

function WeekScreen({ river }) {
  const usedKeys = [...new Set(river.filter(d=>d.key).map(d=>d.key))];
  return (
    <div style={{ flex:1, overflowY:'auto', paddingBottom:'80px' }}>
      <div style={pad({ paddingTop:16 })}>
        <div style={{ fontSize:'22px', fontWeight:500, color:C.txt, marginBottom:'4px' }}>Your week</div>
        <div style={{ fontSize:'13px', color:C.dim, marginBottom:'22px' }}>A quiet picture of how you've been.</div>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'22px' }}>
          {river.map((d,i)=>{
            const em = d.key ? EMOTIONS.find(e=>e.key===d.key) : null;
            const today = d.day==='Today';
            return (
              <div key={i} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'5px', flex:1 }}>
                <div style={{ width:today?'40px':'34px', height:today?'40px':'34px', borderRadius:'50%', background:em?em.rc:C.card, border:`${today?'1.5px':'0.5px'} solid ${em?em.bdr:C.bdr}`, transition:'all .3s' }}/>
                <div style={{ fontSize:'8.5px', color:C.dimr, letterSpacing:'.4px' }}>{d.day}</div>
                <div style={{ fontSize:'7.5px', color:C.dim, textAlign:'center', lineHeight:1.2, minHeight:'14px' }}>{em?em.name:''}</div>
              </div>
            );
          })}
        </div>
        <div style={lbl}>Key</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'5px' }}>
          {usedKeys.map(k=>{
            const em = EMOTIONS.find(e=>e.key===k);
            return (
              <div key={k} style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                <div style={{ width:'7px', height:'7px', borderRadius:'50%', background:em.rc, flexShrink:0 }}/>
                <div style={{ fontSize:'10px', color:C.dim }}>{em.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function JournalScreen({ selSents, onToggle, entries, customJ, setCustomJ, onSave, showSaved }) {
  return (
    <div style={{ flex:1, overflowY:'auto', paddingBottom:'80px' }}>
      <div style={pad({ paddingTop:16 })}>
        <div style={{ fontSize:'22px', fontWeight:500, color:C.txt, marginBottom:'4px' }}>Journal</div>
        <div style={{ fontSize:'13px', color:C.dim, marginBottom:'20px' }}>A place to land. Nothing required.</div>
        <div style={{ display:'flex', flexDirection:'column', gap:'7px', marginBottom:'16px' }}>
          {SENTENCES.map((s,i)=>{
            const sel = selSents.has(i);
            return (
              <div key={i} onClick={()=>onToggle(i)} style={{ background:sel?'#f5ece0':C.surf, border:`0.5px solid ${sel?C.pri:C.bdr}`, borderRadius:'11px', padding:'13px 14px', cursor:'pointer', display:'flex', alignItems:'flex-start', gap:'9px', WebkitTapHighlightColor:'transparent', transition:'all .15s' }}>
                <div style={{ width:'15px', height:'15px', borderRadius:'50%', border:`0.5px solid ${sel?C.pri:C.bdr}`, background:sel?C.pri:'transparent', flexShrink:0, marginTop:'1px', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  {sel && <Check col={C.surf}/>}
                </div>
                <div style={{ fontSize:'13px', color:sel?C.pri:C.mut, lineHeight:1.6 }}>{s}</div>
              </div>
            );
          })}
        </div>
        <div style={{ background:C.surf, border:`0.5px solid ${C.bdr}`, borderRadius:'11px', padding:'10px 12px', display:'flex', gap:'8px', alignItems:'center', marginBottom:'12px' }}>
          <input value={customJ} onChange={e=>setCustomJ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&onSave()} placeholder="Or add your own — even one word." style={{ flex:1, background:'none', border:'none', color:C.txt, fontSize:'13px', outline:'none', fontFamily:C.font }}/>
          <button onClick={onSave} style={{ background:C.pri, border:'none', color:C.surf, fontSize:'11px', padding:'6px 11px', borderRadius:'100px', cursor:'pointer', fontFamily:C.font, whiteSpace:'nowrap' }}>Save</button>
        </div>
        {showSaved && <div style={{ fontSize:'11px', color:C.dim, textAlign:'center', padding:'4px 0 10px' }}>Saved. This is yours.</div>}
        {entries.length>0 && (
          <div style={{ marginTop:'16px' }}>
            <div style={lbl}>Saved</div>
            {entries.map((e,i)=>(
              <div key={i} style={{ borderLeft:`1.5px solid ${C.bdr}`, padding:'7px 11px', marginBottom:'9px' }}>
                <div style={{ fontSize:'12px', color:C.dim, lineHeight:1.55, fontStyle:'italic' }}>{e.text}</div>
                <div style={{ fontSize:'10px', color:C.dimr, marginTop:'3px' }}>{e.time}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function BreatheScreen({ active, label, sub, onToggle, circRef }) {
  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', paddingBottom:'80px' }}>
      <div style={{ width:'180px', height:'180px', borderRadius:'50%', border:`0.5px solid ${C.bdr}`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'30px', flexShrink:0 }}>
        <div ref={circRef} style={{ width:'110px', height:'110px', borderRadius:'50%', background:C.card, border:`0.5px solid ${C.bdr}` }}/>
      </div>
      <div style={{ fontSize:'20px', fontWeight:500, color:C.txt, marginBottom:'4px', textAlign:'center' }}>{label}</div>
      <div style={{ fontSize:'13px', color:C.dim, textAlign:'center', marginBottom:'24px' }}>{sub}</div>
      <button onClick={onToggle} style={{ background:active?C.pri:C.surf, border:`0.5px solid ${active?C.pri:C.bdr}`, color:active?C.surf:C.pri, fontSize:'13px', padding:'11px 28px', borderRadius:'100px', cursor:'pointer', fontFamily:C.font, WebkitTapHighlightColor:'transparent', transition:'all .2s' }}>
        {active ? 'Stop' : 'Start'}
      </button>
    </div>
  );
}

function WinsScreen({ wins, newWin, setNewWin, onAdd }) {
  return (
    <div style={{ flex:1, overflowY:'auto', paddingBottom:'80px' }}>
      <div style={pad({ paddingTop:16 })}>
        <div style={{ fontSize:'22px', fontWeight:500, color:C.txt, marginBottom:'4px' }}>Tiny wins</div>
        <div style={{ fontSize:'13px', color:C.dim, marginBottom:'20px' }}>Small things count. All of them.</div>
        <div style={{ background:C.surf, border:`0.5px solid ${C.bdr}`, borderRadius:'11px', padding:'10px 12px', display:'flex', gap:'8px', alignItems:'center', marginBottom:'13px' }}>
          <input value={newWin} onChange={e=>setNewWin(e.target.value)} onKeyDown={e=>e.key==='Enter'&&onAdd()} placeholder="Something you did today, however small..." style={{ flex:1, background:'none', border:'none', color:C.txt, fontSize:'13px', outline:'none', fontFamily:C.font }}/>
          <button onClick={onAdd} style={{ width:'28px', height:'28px', borderRadius:'50%', background:C.pri, border:'none', color:C.surf, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, WebkitTapHighlightColor:'transparent' }}>
            <Plus/>
          </button>
        </div>
        <div style={lbl}>Today</div>
        {wins.length===0
          ? <div style={{ fontSize:'12px', color:C.dimr, textAlign:'center', padding:'14px 0' }}>Nothing yet. Everything counts.</div>
          : wins.map((w,i)=>(
            <div key={i} style={{ background:C.surf, border:`0.5px solid ${C.bdr}`, borderRadius:'10px', padding:'10px 12px', marginBottom:'6px', display:'flex', gap:'8px', alignItems:'flex-start' }}>
              <div style={{ width:'16px', height:'16px', borderRadius:'50%', background:'#f5ece0', border:`0.5px solid ${C.bdr}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, marginTop:'1px' }}>
                <Check/>
              </div>
              <div style={{ fontSize:'13px', color:C.mut, lineHeight:1.4, flex:1 }}>{w}</div>
            </div>
          ))
        }
      </div>
    </div>
  );
}

function CrisisScreen({ onBack }) {
  const lines = [
    { name:'Estijaba — Mental Wellbeing', num:'800-4673',         desc:'24/7 · Free · Arabic and English' },
    { name:'Befrienders UAE',             num:'+971 4 391 0673',  desc:'Emotional support · Non-judgmental' },
    { name:'Dubai Police — Emergency',    num:'999',              desc:'Immediate emergency assistance' },
  ];
  return (
    <div style={{ flex:1, overflowY:'auto', paddingBottom:'40px' }}>
      <div style={pad({ paddingTop:20 })}>
        <div style={{ fontSize:'9.5px', color:C.dimr, letterSpacing:'1.6px', textTransform:'uppercase', marginBottom:'10px' }}>You are not alone</div>
        <div style={{ fontSize:'22px', fontWeight:500, color:C.txt, lineHeight:1.4, marginBottom:'8px' }}>Support is here, right now.</div>
        <div style={{ fontSize:'13px', color:C.dim, lineHeight:1.65, marginBottom:'4px' }}>These resources are always available and require no sign-in.</div>
        <div style={{ fontSize:'11px', color:C.dimr, marginBottom:'24px' }}>This screen is never behind a paywall.</div>
        <div style={lbl}>UAE Helplines</div>
        {lines.map((h,i)=>(
          <div key={i} style={card()}>
            <div style={{ fontSize:'11px', color:C.mut, marginBottom:'4px' }}>{h.name}</div>
            <div style={{ fontSize:'18px', fontWeight:500, color:C.pri, letterSpacing:'.4px' }}>{h.num}</div>
            <div style={{ fontSize:'10.5px', color:C.dimr, marginTop:'2px' }}>{h.desc}</div>
          </div>
        ))}
        <button onClick={onBack} style={{ marginTop:'18px', background:C.surf, border:`0.5px solid ${C.bdr}`, borderRadius:'100px', color:C.dim, fontSize:'13px', padding:'12px 22px', cursor:'pointer', fontFamily:C.font, width:'100%' }}>
          I am safe. Continue.
        </button>
      </div>
    </div>
  );
}

function BottomNav({ screen, onNav }) {
  const items = [
    { key:'home',    label:'Home',    Icon:NavIcons.home },
    { key:'week',    label:'Week',    Icon:NavIcons.week },
    { key:'journal', label:'Journal', Icon:NavIcons.journal },
    { key:'breathe', label:'Breathe', Icon:NavIcons.breathe },
    { key:'wins',    label:'Wins',    Icon:NavIcons.wins },
  ];
  return (
    <div style={{ position:'fixed', bottom:0, left:0, right:0, height:'70px', background:C.surf, borderTop:`0.5px solid ${C.bdr}`, display:'flex', justifyContent:'space-around', alignItems:'center', paddingBottom:'env(safe-area-inset-bottom, 4px)', zIndex:100 }}>
      {items.map(({key,label,Icon})=>(
        <button key={key} onClick={()=>onNav(key)} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'3px', background:'none', border:'none', cursor:'pointer', opacity:screen===key?1:.3, color:C.pri, padding:'6px 10px', fontFamily:C.font, WebkitTapHighlightColor:'transparent', transition:'opacity .2s' }}>
          <Icon/>
          <span style={{ fontSize:'8.5px', letterSpacing:'.5px' }}>{label}</span>
        </button>
      ))}
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────
export default function App() {
  const [screen,     setScreen]     = useState('home');
  const [prevScreen, setPrevScreen] = useState('home');
  const [selEm,      setSelEm]      = useState(null);
  const [lowEnergy,  setLowEnergy]  = useState(false);
  const [river,      setRiver]      = useState(RIVER_INIT);
  const [selSents,   setSelSents]   = useState(new Set());
  const [jEntries,   setJEntries]   = useState([]);
  const [customJ,    setCustomJ]    = useState('');
  const [showSaved,  setShowSaved]  = useState(false);
  const [wins,       setWins]       = useState(['Got out of bed','Drank some water']);
  const [newWin,     setNewWin]     = useState('');
  const [breathing,  setBreathing]  = useState(false);
  const [bLabel,     setBLabel]     = useState('Just breathe');
  const [bSub,       setBSub]       = useState("When you're ready, press start.");

  const circRef       = useRef(null);
  const breatheTimer  = useRef(null);
  const breatheActive = useRef(false);

  const stopBreath = () => {
    breatheActive.current = false;
    setBreathing(false);
    clearTimeout(breatheTimer.current);
    setBLabel('Just breathe');
    setBSub("When you're ready, press start.");
    if (circRef.current) {
      circRef.current.style.transition = 'transform 1s ease-in-out, background 1s';
      circRef.current.style.transform  = 'scale(1)';
      circRef.current.style.background = C.card;
    }
  };

  const runCycle = () => {
    if (!breatheActive.current || !circRef.current) return;
    const c = circRef.current;
    setBLabel('Breathe in'); setBSub('4 seconds');
    c.style.transition = 'transform 4s ease-in-out, background 4s';
    c.style.transform  = 'scale(1.6)';
    c.style.background = '#d4b890';
    breatheTimer.current = setTimeout(()=>{
      if (!breatheActive.current) return;
      setBLabel('Hold'); setBSub('4 seconds');
      breatheTimer.current = setTimeout(()=>{
        if (!breatheActive.current) return;
        setBLabel('Breathe out'); setBSub('6 seconds');
        c.style.transition = 'transform 6s ease-in-out, background 6s';
        c.style.transform  = 'scale(1)';
        c.style.background = C.card;
        breatheTimer.current = setTimeout(runCycle, 6000);
      }, 4000);
    }, 4000);
  };

  const toggleBreath = () => {
    if (breatheActive.current) { stopBreath(); }
    else { breatheActive.current = true; setBreathing(true); setTimeout(runCycle, 50); }
  };

  const pickEmotion = (em) => {
    setSelEm(em);
    setRiver(prev => prev.map((d,i) => i===6 ? {...d, key:em.key} : d));
  };

  const toggleSentence = (i) => {
    const next = new Set(selSents);
    next.has(i) ? next.delete(i) : next.add(i);
    setSelSents(next);
    if (!selSents.has(i) && !jEntries.find(e=>e.text===SENTENCES[i])) {
      setJEntries(prev=>[{ text:SENTENCES[i], time:'Just now' }, ...prev]);
    }
  };

  const saveCustom = () => {
    if (!customJ.trim()) return;
    setJEntries(prev=>[{ text:customJ.trim(), time:'Just now' }, ...prev]);
    setCustomJ('');
    setShowSaved(true);
    setTimeout(()=>setShowSaved(false), 2400);
  };

  const goNav = (s) => {
    if (breathing && s!=='breathe') stopBreath();
    setPrevScreen(screen);
    setScreen(s);
  };

  const goCrisis = () => { setPrevScreen(screen); setScreen('crisis'); };
  const goBack   = () => setScreen(prevScreen);

  return (
    <div style={{ minHeight:'100vh', background:C.bg, fontFamily:C.font, color:C.txt, display:'flex', flexDirection:'column', maxWidth:'430px', margin:'0 auto', position:'relative' }}>
      {screen==='home'    && <HomeScreen    selEm={selEm} onSelect={pickEmotion} lowEnergy={lowEnergy} onToggleLE={()=>setLowEnergy(v=>!v)} onCrisis={goCrisis}/>}
      {screen==='week'    && <WeekScreen    river={river}/>}
      {screen==='journal' && <JournalScreen selSents={selSents} onToggle={toggleSentence} entries={jEntries} customJ={customJ} setCustomJ={setCustomJ} onSave={saveCustom} showSaved={showSaved}/>}
      {screen==='breathe' && <BreatheScreen active={breathing} label={bLabel} sub={bSub} onToggle={toggleBreath} circRef={circRef}/>}
      {screen==='wins'    && <WinsScreen    wins={wins} newWin={newWin} setNewWin={setNewWin} onAdd={()=>{ if(newWin.trim()){ setWins(p=>[newWin.trim(),...p]); setNewWin(''); }}}/>}
      {screen==='crisis'  && <CrisisScreen  onBack={goBack}/>}
      {screen!=='crisis'  && <BottomNav screen={screen} onNav={goNav}/>}
    </div>
  );
}
