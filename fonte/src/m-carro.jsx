// HiTech HUD — MODELO "PAINEL DE CARRO"
// Conta-giros = CPU · Velocímetro = download · Combustível = bateria · Temperatura do motor = CPU °C
const ME = "carro";
export const command = dataCmd(ME);
export const refreshFrequency = 2000;
export const className = "top:40px; left:24px;";
export const initialState = modelInitial;
export const updateState = modelUpdate;

const RED = "#ff2a1f", WH = "#f4f4f4", AMB = "#ffb02e", GRN = "#3dff6e", BLU = "#3db4ff", DIM = "#8a8f98";
const A0 = -130, A1 = 130;

const Dial = ({ size = 290, value, max, majors, label, unit, big, redFrom, disp }) => {
  const c = size / 2, r = c - 14;
  const ang = A0 + ((A1 - A0) * clamp(value, 0, max)) / max;
  const ticks = [];
  const steps = majors * 5;
  for (let i = 0; i <= steps; i++) {
    const a = A0 + ((A1 - A0) * i) / steps, major = i % 5 === 0;
    const [x0, y0] = polar(c, c, r, a), [x1, y1] = polar(c, c, r - (major ? 16 : 8), a);
    const red = redFrom != null && (i / steps) * max >= redFrom;
    ticks.push(<line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={red ? RED : WH} strokeWidth={major ? 3 : 1.2} />);
    if (major) {
      const [tx, ty] = polar(c, c, r - 32, a);
      ticks.push(<text key={`t${i}`} x={tx} y={ty + 5} fill={red ? RED : WH} fontSize="15" textAnchor="middle" fontWeight="600">{Math.round(((i / steps) * max) / (big ? big : 1))}</text>);
    }
  }
  const [nx, ny] = polar(c, c, r - 8, ang), [bx, by] = polar(c, c, 22, ang + 180);
  return (
    <svg width={size} height={size}>
      <defs><radialGradient id={`dial-${label}`}><stop offset="0%" stopColor="#1c2028" /><stop offset="100%" stopColor="#07080b" /></radialGradient></defs>
      <circle cx={c} cy={c} r={c - 2} fill={`url(#dial-${label})`} stroke="#3a3f48" strokeWidth="3" />
      <circle cx={c} cy={c} r={c - 7} fill="none" stroke="#c8ccd4" strokeOpacity=".25" strokeWidth="1" />
      <path d={arcPath(c, c, r + 4, A0, ang)} stroke={BLU} strokeWidth="3" fill="none" style={{ filter: `drop-shadow(0 0 6px ${BLU})` }} />
      {ticks}
      <text x={c} y={c + 52} fill={DIM} fontSize="12" textAnchor="middle" letterSpacing="2">{label}</text>
      <text x={c} y={c + 86} fill={WH} fontSize="30" textAnchor="middle" fontWeight="300">{disp != null ? disp : value.toFixed(value < 10 ? 1 : 0)}</text>
      <text x={c} y={c + 102} fill={DIM} fontSize="11" textAnchor="middle">{unit}</text>
      <line x1={bx} y1={by} x2={nx} y2={ny} stroke={RED} strokeWidth="4" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 6px ${RED})`, transition: "all .8s cubic-bezier(.4,1.6,.6,1)" }} />
      <circle cx={c} cy={c} r="13" fill="#22262e" stroke="#555" strokeWidth="2" />
    </svg>
  );
};

const Mini = ({ v, lo, hi, warnAt, label }) => {
  const w = 120, h = 70, c = w / 2, cy = 62, r = 48;
  const a = -70 + (140 * clamp(v)) / 100;
  const [nx, ny] = polar(c, cy, r - 6, a);
  return (
    <svg width={w} height={h}>
      <path d={arcPath(c, cy, r, -70, 70)} stroke="#3a3f48" strokeWidth="6" fill="none" />
      <path d={arcPath(c, cy, r, -70 + 140 * (warnAt / 100), 70)} stroke={RED} strokeWidth="6" fill="none" opacity=".8" />
      <text x="10" y="66" fill={WH} fontSize="11" fontWeight="700">{lo}</text>
      <text x={w - 10} y="66" fill={WH} fontSize="11" fontWeight="700" textAnchor="end">{hi}</text>
      <text x={c} y="40" fill={DIM} fontSize="9" textAnchor="middle" letterSpacing="1">{label}</text>
      <line x1={c} y1={cy} x2={nx} y2={ny} stroke={AMB} strokeWidth="3" strokeLinecap="round" />
      <circle cx={c} cy={cy} r="5" fill="#22262e" stroke={AMB} />
    </svg>
  );
};

const Lamp = ({ on, color, icon, title }) => (
  <div title={title} style={{ width: 34, height: 26, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15,
    color: on ? color : "#2b2f36", textShadow: on ? `0 0 10px ${color}` : "none" }}>{icon}</div>
);

export const render = ({ d, totalDn }) => {
  if (typeof localStorage !== "undefined" && (localStorage.getItem("hitech-hud-model") || "hitech") !== ME) return null;
  const font = { fontFamily: '-apple-system, "SF Pro Display", "Helvetica Neue", sans-serif', color: WH };
  const shell = { ...font, width: 880, boxSizing: "border-box", padding: "18px 22px", borderRadius: "120px 120px 40px 40px",
    background: "repeating-linear-gradient(45deg, #111317 0 3px, #16191e 3px 6px)", border: "2px solid #2a2e36",
    boxShadow: "inset 0 0 40px #000, 0 10px 40px rgba(0,0,0,.6)" };
  if (!d) return <div style={shell}>DANDO A PARTIDA…</div>;
  const mbps = (d.dn * 8) / 1e6;
  const vmax = d.sdl ? Math.max(20, Math.ceil(d.sdl / 1e6 / 50) * 50) : 100;
  const n = new Date();
  return (
    <div style={shell}>
      <style>{"@keyframes car-blink{50%{opacity:.2}}"}</style>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Dial value={d.cpu / 10} max={10} majors={10} label="RPM ×1000" unit="% de CPU" disp={d.cpu.toFixed(0)} redFrom={8.5} />
        <div style={{ width: 230, textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 2 }}>
            <Lamp on={d.temp > 85} color={RED} icon="🌡" title="Superaquecimento" />
            <Lamp on={d.bat < 20 && !d.ac} color={AMB} icon="⛽" title="Bateria baixa" />
            <Lamp on={!d.online} color={RED} icon="⚠" title="Sem internet" />
            <Lamp on={d.ram > 90} color={AMB} icon="⚙" title="Memória alta" />
            <Lamp on={d.ac} color={GRN} icon="⚡" title="Na tomada" />
            <Lamp on={d.online} color={BLU} icon="◉" title="Online" />
          </div>
          <div style={{ margin: "10px auto", width: 200, padding: "12px 10px", borderRadius: 14, background: "linear-gradient(180deg, #0b1a24, #050a0f)", border: "1px solid #1f3442", boxShadow: `inset 0 0 18px ${BLU}33` }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: DIM }}>
              <span>{n.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</span><span>{d.temp ? `${d.temp.toFixed(0)}°C` : "--"}</span>
            </div>
            <div style={{ fontSize: 46, fontWeight: 700, color: BLU, textShadow: `0 0 12px ${BLU}` }}>D</div>
            <div style={{ fontSize: 10, color: DIM, letterSpacing: 1 }}>ODÔMETRO</div>
            <div style={{ fontFamily: '"SF Mono", Menlo, monospace', fontSize: 15, letterSpacing: 2 }}>{upStr(d.up_s)}</div>
            <div style={{ fontSize: 10, color: DIM, marginTop: 6 }}>TRIP · baixado</div>
            <div style={{ fontFamily: '"SF Mono", Menlo, monospace', fontSize: 13 }}>{(totalDn / 1048576).toFixed(1)} MB</div>
            <div style={{ fontSize: 10, color: DIM, marginTop: 6 }}>CONSUMO · {Math.abs(d.watts).toFixed(1)} W</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Mini v={(d.temp / 105) * 100} lo="C" hi="H" warnAt={80} label="TEMP" />
            <Mini v={d.bat} lo="E" hi="F" warnAt={100} label={`⛽ ${d.bat}%`} />
          </div>
        </div>
        <Dial value={mbps} max={vmax} majors={vmax >= 500 ? 10 : 5} label="DOWNLOAD" unit="Mbps" />
      </div>
      <div style={{ display: "flex", justifyContent: "space-around", marginTop: 6, fontSize: 11, color: DIM, letterSpacing: 1 }}>
        <span>RAM <b style={{ color: WH }}>{d.usedGB.toFixed(1)}/{d.totalGB.toFixed(0)} GB</b></span>
        <span>DISCO <b style={{ color: WH }}>{d.disk.toFixed(0)}%</b></span>
        <span>FAN <b style={{ color: WH }}>{d.fan ? `${d.fan} rpm` : "--"}</b></span>
        <span>PING <b style={{ color: WH }}>{isNaN(d.ping) ? "--" : `${d.ping.toFixed(0)} ms`}</b></span>
        <span>SPEEDTEST <b style={{ color: WH }}>{d.sdl ? `${(d.sdl / 1e6).toFixed(0)}↓ ${(d.sul / 1e6).toFixed(0)}↑` : d.srun ? "medindo" : "--"}</b></span>
        <span>UPLOAD <b style={{ color: WH }}>{rate(d.up).join(" ")}</b></span>
      </div>
    </div>
  );
};
